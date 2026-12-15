import * as T from 'three'

// One indexed, vertex-coloured mesh per moving part. Units are metres,
// the soles are at ground level, and the forward direction is -Z.
function weathering(){
  const N=256, data=new Uint8Array(N*N*4)
  let seed=5487
  function random(){seed=Math.imul(seed,16807)>>>0;return seed/4294967296}
  const layer=new Float32Array(N*N)
  for(let size=1;size<=32;size*=2){
    const n=N/size,grid=Float32Array.from({length:n*n},random)
    for(let i=0;i<layer.length;i++){
      const x=(i%N)/size,y=Math.floor(i/N)/size
      const u=x|0,v=y|0,a=x-u,b=y-v
      const p=grid[v*n+u]*(1-a)+grid[v*n+((u+1)%n)]*a
      const q=grid[((v+1)%n)*n+u]*(1-a)+grid[((v+1)%n)*n+((u+1)%n)]*a
      layer[i]+=(p*(1-b)+q*b-.5)*(size===1?116:42)
    }
  }
  for(let i=0;i<layer.length;i++){
    const v=Math.max(80,Math.min(255,215+layer[i]))
    data.set([v,v,v,255],i*4)
  }
  const tex=new T.DataTexture(data,N,N)
  tex.wrapS=tex.wrapT=T.RepeatWrapping
  tex.generateMipmaps=true
  tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter
  tex.needsUpdate=true
  return tex
}
const wear=weathering()
const surface = new T.MeshPhongMaterial({map:wear,vertexColors:true, specular:0x202124, shininess:18})
const glow = new T.MeshBasicMaterial({vertexColors:true})
const templates = new Map(), props = new Map()
const {sin,cos,PI,pow}=Math
const black=0x211d1a, leather=0x503428, trim=0x8e6949, brass=0xb59465, steel=0x939594, iron=0x454947
const group = (parent,name,x=0,y=0,z=0)=>{
  const g=new T.Group()
  g.name=name
  g.position.set(x,y,z)
  parent?.add(g)
  return g
}
function shade(c,v){return new T.Color(c).multiplyScalar(v)}
// Cross sections [y, radiusX, radiusZ, centreZ, centreX, brightness] bottom first.
// Splitting sections near hems and rims gives a smooth bevel and a defined edge.
function part(parent,material=surface){
  const pos=[],rgb=[],idx=[],uv=[]
  let seed=123
  function vertex(x,y,z,c,v){
    seed=Math.imul(seed,16807)>>>0
    const l=v*(.87+.28*seed/4294967296)
    uv.push(x*1.7+.64*z,y*1.75-.91*z)
    pos.push(x,y,z);rgb.push(c.r*l,c.g*l,c.b*l)
  }
  function loft(color,rings,n=10,square=1){
    const c=new T.Color(color), start=pos.length/3
    for(let i=0;i<rings.length;i++){
      const [y,rx,rz=rx,z=0,x=0,v=1]=rings[i]
      for(let j=0;j<n;j++){
        const a=2*PI*j/n, s=sin(a),t=cos(a)
        vertex(x+rx*Math.sign(s)*pow(Math.abs(s),square),y,
          z+rz*Math.sign(t)*pow(Math.abs(t),square),c,v)
        if(i){
          const k=start+i*n+j,h=start+i*n+(j+1)%n
          idx.push(k-n,h-n,k,k,h-n,h)
        }
      }
    }
    const last=start+(rings.length-1)*n
    for(let j=2;j<n;j++)idx.push(start,start+j,start+j-1,last,last+j-1,last+j)
  }
  function ball(c,x,y,z,w,h=w,d=w,n=8){
    loft(c,[[-1,.1],[-.65,.76],[0,1],[.65,.76],[1,.1]].map(([a,b])=>
      [y+a*h,b*w,b*d,z,x,.84+a*.26]),n)
  }
  function rod(color,a,b,r,t=r,n=6){
    const c=new T.Color(color), p=new T.Vector3(...a),q=new T.Vector3(...b)
    const axis=q.clone().sub(p).normalize()
    const u=new T.Vector3(0,0,1)
    if(Math.abs(axis.z)>.94)u.set(1,0,0)
    u.cross(axis).normalize()
    const v=axis.clone().cross(u),start=pos.length/3
    for(const [center,rad] of [[p,r],[q,t]]){
      for(let i=0;i<n;i++){
        const theta=2*PI*i/n
        const pt=center.clone().addScaledVector(u,rad*cos(theta)).addScaledVector(v,rad*sin(theta))
        vertex(pt.x,pt.y,pt.z,c,1)
      }
    }
    for(let i=0;i<n;i++){
      const k=start+i,h=start+(i+1)%n
      idx.push(k,h,k+n,k+n,h,h+n)
      if(i>=2)idx.push(start,k,k-1,start+n,k+n-1,k+n)
    }
  }
  function finish(){
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
    geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
    geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    geo.setIndex(idx)
    geo.computeVertexNormals()
    const mesh=new T.Mesh(geo,material)
    mesh.castShadow=material===surface
    mesh.receiveShadow=material===surface
    parent.add(mesh)
    return mesh
  }
  return {loft,ball,rod,finish}
}

const outfits={
  player:   ['m',0x355254,0x3c271c,0xbd8660,'knot'],
  trader:   ['f',0x873f39,0x442619,0xae7554,'long'],
  hunter:   ['f',0x49543a,0xb28152,0xc58a6a,'knot'],
  smith:    ['m',0x74513b,0x372920,0x93644b,'bald'],
  guard:    ['m',0x28455d,0x31271d,0xb78463,'short'],
  traveler: ['m',0x856539,0x897d6d,0xab7956,'short'],
  bandit:   ['m',0x6f2a23,0x39271f,0x90614b,'short']
}
function face(head,{skin,hair,style,cloth,female,type}){
  const {loft,ball,rod,finish}=part(head)
  loft(skin,[
    [-.13,female?.033:.052,.049,-.041,0,.65],[-.105,female?.058:.074,.071,-.025],
    [-.041,.09,.093,-.012],[-.005,.094,.092,-.008],
    [.023,.093,.099,-.005],[.069,.093,.1,0],[.102,.08,.088],[.131,.04,.05]
  ],16,.89)
  for(const s of [-1,1]){
    ball(skin,.092*s,-.011,0,.018,.036,.019)
    ball(shade(skin,.62),.101*s,-.01,-.009,.008,.024,.009)
    ball(shade(skin,.4),s*.039,.001,-.095,.025,.01,.006)
    ball(0xc3ac8f,s*.039,.001,-.098,.018,.005,.005)
    ball(black,s*.038,.001,-.102,.006,.006,.003)
    rod(shade(hair,.58),[s*.013,female?.018:.013,-.106],[s*.066,.021,-.088],female?.005:.008,.005)
    rod(hair,[s*.066,.021,-.088],[s*.076,.014,-.079],.005,.002)
    if(female)ball(brass,.099*s,-.048,-.011,.008,.016,.009)
  }
  loft(skin,[[-.055,.019,.01,-.106,0,.45],[-.043,.017,.017,-.114],[-.017,.01,.012,-.103],[.017,.011,.007,-.098]],8)
  ball(shade(skin,.56),0,-.078,-.098,.032,.006,.005)
  ball(shade(0xb56348,.76),0,-.085,-.097,.028,.005,.004)
  if(!female){
    for(const s of [-1,1]){
      rod(hair,[s*.006,-.06,-.104],[s*.051,-.079,-.09],.009,.008)
      rod(hair,[s*.082,-.034,-.042],[s*.057,-.103,-.063],.01,.028)
      rod(hair,[s*.044,-.08,-.088],[s*.05,-.109,-.067],.01,.018)
      rod(hair,[s*.057,-.103,-.063],[s*.02,-.125,-.084],.028,.03)
    }
    ball(hair,0,-.125,-.078,.046,type==='smith'?.09:.037,.036)
  }
  if(type==='guard'){
    loft(iron,[[-.054,.116,.103,.03],[.033,.12,.124],[.1,.105,.115],[.15,.048,.053],[.179,.009,.009]],12)
    loft(steel,[[.025,.123,.127],[.047,.123,.129],[.053,.116,.12]],12)
    rod(steel,[0,-.05,-.136],[0,.049,-.12],.013,.018)
    rod(brass,[0,.05,-.123],[0,.16,-.04],.012,.01)
    for(const s of [-1,1])rod(iron,[s*.095,.02,-.045],[s*.08,-.09,-.077],.033,.026)
  }else if(type==='bandit'){
    loft(shade(cloth,.44),[[-.15,.129,.107,.04],[.043,.122,.125,.01],[.125,.103,.113,.024],[.16,.045,.054,.03]])
    loft(cloth,[[-.165,.08,.106],[-.064,.105,.12],[-.026,.108,.122]],12)
  }else if(style!=='bald'){
    loft(hair,[[-.072,.081,.068,.054],[.023,.102,.09,.026],[.08,.105,.115,.008],[.13,.077,.089,.009],[.151,.024,.028,.019]],14)
    for(let i=0;i<26;i++){
      const a=i/26*PI*2, x=.094*sin(a), z=.105*cos(a)
      const hairline=z<-.058?.067 : z<-.015?.026:-.052
      const color=shade(hair,.8+.48*sin(45*i)**2)
      const p=[x+.009*sin(i),hairline-.015*sin(i*.93),z-.006*cos(i*3)]
      const crown=[x*.79,.106+.007*cos(i),z*.87+.013]
      rod(color,p,crown,.006,.029)
      rod(color,crown,[.017,.142+.008*sin(i),.031],.029,.014)
      if(z>=-.042&&style==='long'){
        const mid=[x*1.09,-.106,z+.046]
        rod(color,crown,[x,.03,z+.022],.027,.03)
        rod(color,[x,.041,z+.022],mid,.028,.032)
        rod(color,mid,[x*1.15+.021*cos(i),-.308+.064*cos(i*3),z+.126],.032,.007)
      }
    }
    if(style==='knot'){
      ball(hair,0,.079,.13,.066,.059,.064)
      rod(trim,[0,.069,.113],[0,.085,.118],.059,.061,10)
      if(female)for(let i=0;i<6;i++)ball(hair,.009*cos(i*3),.038-i*.041,.153+.005*i,.036-i*.003,.043,.039-i*.003)
    }
  }
  finish()
}

function human(root,type,look){
  const [b,c,h,s,st]=outfits[type]
  const female=(look.body??b)==='f',cloth=look.cloth??c,hair=look.hair??h,skin=look.skin??s,style=look.style??st
  const hips=group(root,'hips',0,.94), body=group(hips,'body')
  if(female){root.scale.set(.89,.96,.94);body.scale.x=.92}
  if(type==='smith')root.scale.set(1.13,1.04,1.04)
  const {loft,rod,ball,finish}=part(body)
  loft(skin,[[.53,.08,.079],[.672,.071,.068,-.013]])
  loft(cloth,[[-.12,.256,.175,0,0,.55],[-.098,.256,.176],[-.027,.239,.159],[.056,.186,.139]],14,.71)
  loft(cloth,[[.048,.166,.113],[.15,female?.143:.159,.112],[.262,.172,.13],
    [.355,.2,.144],[.449,.208,.142],[.512,.212,.118],[.554,.107,.094]],14)
  loft(trim,[[-.115,.257,.177],[-.105,.257,.178]],14,.71)
  loft(leather,[[.042,.186,.142],[.063,.192,.145],[.124,.176,.139]],14)
  for(const v of [.053,.115])loft(trim,[[v,.193-(v-.053)*.21,.146],[v+.006,.192-(v-.053)*.21,.145]],14)
  // Leather jerkin and diagonal baldric
  loft(type==='smith'?0x653d27:0x503428,[[.13,.173,.129],[.208,.179,.141],[.35,.217,female?.172:.154,-.011],[.457,.216,.147],[.511,.2,.125]],14)
  for(const d of [-1,1]){
    const span=female?.19:.174
    for(const dir of [-1,1]){
      const color=dir>0?leather:trim
      const mid=[dir*.008,.295,d*span]
      const upper=[-dir*.068,.398,d*(span-.008)]
      rod(color,[dir*.14,.12,.099*d],mid,.023)
      rod(color,mid,upper,.023)
      rod(color,upper,[-dir*.155,.495,d*.113],.023)
      for(let j=0;j<3;j++)
        ball(brass,.14*dir*(1-j*.25),.127+j*.046,d*(.122+.019*j),.006)
    }
    ball(brass,0,.296,(span+.022)*d,.03,.038,.009)
    ball(iron,0,.296,(span+.03)*d,.019,.025,.006)
    ball(brass,0,.086,.146*d,.049,.036,.01)
    ball(leather,0,.086,.154*d,.033,.021,.006)
    const x=.159*d
    loft(leather,[[-.018,.041,.045,-.09,x],[.011,.052,.052,-.09,x],[.091,.05,.052,-.09,x]],8,.54)
    loft(0x86583b,[[.041,.053,.054,-.095,x],[.086,.053,.054,-.095,x],[.103,.046,.048,-.095,x]],8,.6)
    ball(brass,x,.055,-.15,.009)
  }
  if(type==='smith')loft(leather,[[-.29,.223,.088,-.109],[.02,.196,.059,-.107],[.391,.158,.057,-.12]],10,.63)
  if(type==='trader')loft(cloth,[[-.52,.252,.212],[-.48,.26,.215],[-.01,.209,.159]],14)
  // Folded cowl. Fur tufts follow the shoulder line.
  loft(cloth,[[.406,.199,.161],[.478,.264,.17],[.57,.196,.137],[.607,.129,.107]],14)
  loft(shade(cloth,.72),[[.504,.233,.158],[.542,.226,.155],[.594,.149,.124]],14)
  for(let i=0;i<60;i++){
    const a=2*PI*i/60,x=.224*sin(a),z=.149*cos(a)
    const color=shade(type==='bandit'?0x423629:0x806e57,.36+.64*cos(i*72)**2)
    rod(color,[x*.79,.568+.019*sin(i*7),z*.87],[x*1.21,.479+.025*sin(i*2),z*1.29],.037,.003)
  }
  ball(brass,.142,.456,-.148,.04,.041,.016)
  ball(0x385453,.142,.457,-.161,.025,.025,.012)
  finish()
  // The travelling mantle has a separate pivot and two embroidered borders.
  const cloak=group(body,'cloak',0,.5,.122)
  const cape=part(cloak)
  const hem=type==='guard'?-.92:-.745
  const folds=[[hem,.266,.032,.115],[hem+.021,.263,.032,.114],[-.489,.221,.038,.076],[-.211,.205,.048,.069],[-.05,.224,.051,.024],[.049,.174,.038,.003]]
  cape.loft(shade(cloth,.85),folds,14,.67)
  for(const d of [-1,1]){
    for(let i=1;i<folds.length;i++){
      const binding=([y,w,r,z])=>[d*w*.91,y,z+r*.61]
      cape.rod(trim,binding(folds[i-1]),binding(folds[i]),.006)
    }
    for(const x of [.058,.158]){
      const edge=shade(cloth,.72)
      cape.rod(edge,[d*x,hem,.131],[d*x*.77,-.489,.105],.017,.012)
      cape.rod(edge,[d*x*.77,-.489,.105],[d*x*.7,-.332,.083],.012,.002)
    }
    cape.rod(trim,[0,hem+.037,.15],[d*.231,hem+.037,.133],.005)
    cape.rod(brass,[0,-.148,.111],[d*.068,-.235,.12],.008)
    cape.rod(brass,[0,-.339,.119],[d*.068,-.235,.12],.008)
    cape.rod(trim,[d*.092,-.24,.119],[d*.143,-.18,.103],.006)
    cape.rod(trim,[d*.092,-.24,.119],[d*.081,-.285,.117],.006)
  }
  cape.rod(brass,[0,-.196,.125],[0,-.259,.125],.002,.015)
  cape.rod(brass,[0,-.289,.125],[0,-.259,.125],.002,.015)
  if(type==='traveler'||type==='hunter'){
    cape.loft(leather,[[-.364,.135,.091,.149],[-.326,.148,.094,.148],[-.086,.138,.093,.142],[-.065,.128,.088,.137]],12,.55)
    cape.rod(0x918269,[-.194,-.042,.164],[.194,-.042,.164],.08)
    for(const x of [-.102,.102])cape.rod(leather,[x,-.029,.164],[x,-.054,.164],.086)
  }
  cape.finish()
  const armor=part(group(body,'plate'))
  armor.loft(iron,[[.136,.18,.142],[.208,.19,.153],[.35,.23,.209,-.011],[.45,.213,.196],[.5,.205,.16]],12,.89)
  for(let i=0;i<3;i++)armor.loft(steel,[[.156+.046*i,.199+.009*i,.176+.013*i],[.19+.046*i,.191+.008*i,.17+.013*i]],12)
  for(const d of [-1,1])armor.rod(brass,[0,.288,-.221],[d*.153,.422,-.165],.013)
  armor.finish()
  face(group(body,'head',0,.715,-.028),{skin,hair,cloth,style,female,type})
  for(const d of [-1,1]){
    const thigh=group(hips,'leg'+d,.11*d)
    const high=part(thigh)
    high.loft(0x382e28,[[-.47,.077,.073],[-.39,.087,.089],[-.274,.099,.094],[-.108,.103,.112],[.014,.084,.085]])
    high.loft(leather,[[-.331,.097,.097],[-.301,.102,.1]])
    high.finish()
    const shin=part(group(thigh,'shin'+d,0,-.446))
    shin.loft(leather,[[-.441,.067,.079],[-.347,.065,.071],[-.177,.083,.086],[-.088,.089,.09],[-.052,.085,.081]])
    shin.loft(black,[[-.494,.084,.144,-.055],[-.458,.089,.151,-.055]],10,.73)
    shin.loft(0x493227,[[-.461,.089,.151,-.055],[-.419,.083,.149,-.056],[-.39,.076,.129,-.043],[-.351,.065,.073]],10,.79)
    for(const [y,r] of [[-.36,.076],[-.327,.074],[-.129,.09],[-.087,.098]])shin.loft(trim,[[y,r,r+.001],[y+.021,r+.002,r+.004]])
    shin.ball(0x664a35,0,-.012,-.063,.081,.083,.052)
    shin.rod(leather,[0,-.054,-.088],[0,-.334,-.069],.032,.018)
    shin.finish()
    const shoulder=group(body,'arm'+d,.238*d,.46)
    const sleeve=part(shoulder)
    sleeve.loft(cloth,[[-.326,.075,.078],[-.191,.08,.084],[-.077,.091,.097],[.01,.084,.099],[.069,.039,.062]])
    sleeve.loft(shade(cloth,.84),[[-.322,.08,.086],[-.283,.078,.084]])
    sleeve.loft(leather,[[-.122,.096,.112],[-.013,.103,.115],[.062,.081,.099],[.081,.029,.066]])
    sleeve.loft(trim,[[-.127,.099,.114],[-.111,.1,.116]])
    sleeve.ball(brass,d*.102,-.059,0,.01,.021,.022)
    sleeve.finish()
    const mail=part(group(shoulder,'mail'+d))
    for(let j=0;j<3;j++){
      const v=-.174+j*.059,w=.108+j*.006
      mail.loft(j===2?steel:iron,[[v,w,.132],[v+.013,w+.004,.132],[v+.069,w-.008,.119],[v+.126,w*.47,.071]],10,.8)
      mail.loft(brass,[[v,w+.001,.134],[v+.012,w+.005,.136]],10,.8)
    }
    mail.finish()
    const elbow=group(shoulder,'fore'+d,0,-.314)
    const bracer=part(elbow)
    bracer.loft(skin,[[-.265,.042,.044],[-.101,.064,.067],[-.037,.067,.07],[.021,.065,.066]])
    bracer.loft(leather,[[-.261,.05,.052],[-.196,.057,.061],[-.068,.073,.077]])
    for(const [y,w] of [[-.257,.056],[-.139,.07],[-.09,.076]])bracer.loft(trim,[[y,w,w+.003],[y+.019,w+.002,w+.005]])
    bracer.ball(leather,0,-.302,0,.049,.069,.055)
    bracer.ball(leather,-d*.032,-.288,-.044,.023,.043,.027)
    bracer.finish()
    group(elbow,d===1?'grip':'pull',0,-.31,-.031)
  }
}

function prop(id){
  if(props.has(id))return props.get(id).clone()
  const root=group(null,id)
  const {rod,ball,loft,finish}=part(root)
  if(id==='bow'){
    for(const d of [-1,1]){
      rod(trim,[0,0,0],[0,d*.31,.039],.022,.02)
      rod(trim,[0,d*.31,.039],[0,d*.599,.181],.02,.011)
      rod(brass,[0,d*.599,.181],[0,d*.66,.17],.013,.005)
    }
    for(const d of [-1,1]){
      const cord=part(group(root,'cord'+d,0,d*.619,.18))
      cord.rod(0xe4caa2,[0,0,0],[0,1,0],.003)
      cord.finish()
    }
  }else if(id==='sword'){
    ball(brass,0,-.165,0,.033,.048,.033)
    rod(leather,[0,-.16,0],[0,.142,0],.022)
    for(const d of [-1,1])rod(brass,[0,.124,0],[0,.093,d*.133],.028,.013)
    loft(steel,[[.139,.014,.042],[.202,.013,.046],[.9,.009,.03],[1.023,.001,.001]],4)
    rod(iron,[0,.155,0],[0,.867,0],.017,.009)
  }else if(id==='spear'){
    rod(trim,[0,-.74,0],[0,1.19,0],.023,.018)
    loft(steel,[[1.11,.021,.022],[1.22,.018,.062],[1.48,.002,.001]],4)
    rod(brass,[0,1.09,0],[0,1.14,0],.026)
  }else if(id==='torch'){
    rod(trim,[0,-.14,0],[0,.48,0],.019,.038)
    loft(iron,[[.38,.038],[.48,.069],[.516,.064]],8)
    const flame=part(group(root,'flame',0,.493),glow)
    flame.loft(0xff9a35,[[0,.039],[.055,.061],[.21,.002,.004,.046]],7)
    flame.ball(0xffed96,0,.066,0,.049,.067,.053)
    flame.finish()
  }else{
    rod(trim,[0,-.24,0],[0,.552,0],.025,.023)
    if(id==='pick'){
      for(const d of [-1,1]){
        rod(iron,[0,.48,0],[0,.451,d*.136],.043,.031)
        rod(steel,[0,.451,d*.136],[0,.389,d*.237],.032,.003)
      }
    }else{
      rod(iron,[0,.466,.084],[0,.469,-.11],.042,.059)
      loft(steel,[[.337,.009,.026,-.175],[.398,.036,.068,-.112],[.52,.038,.073,-.114],[.558,.008,.024,-.168]],8,.61)
    }
    rod(leather,[0,-.129,0],[0,.135,0],.029)
  }
  finish()
  props.set(id,root)
  return root.clone()
}

function animal(root,type){
  const deer=type==='deer', alpha=type==='alpha'
  const fur=deer?0x9e5e37:alpha?0x494442:0x656359
  const mantle=deer?0x784226:alpha?0x272728:0x464645
  const light=deer?0xd4a87a:0xb0a38c
  const height=deer?.89:.648, pelvis=group(root,'hips',0,height)
  const {ball,rod,loft,finish}=part(pelvis)
  if(alpha)root.scale.setScalar(1.43)
  loft(fur,[[-.227,.079,.255,-.137,0,.52],[-.144,.159,.463,-.064,0,.7],[-.016,.186,.543],[.124,.171,.525],[.217,.108,.438],[.235,.051,.365]],14)
  loft(mantle,[[.113,.134,.459],[.179,.148,.479],[.241,.071,.395]],12)
  ball(light,0,-.094,-.364,.126,.151,.133)
  const y=deer?.426:.16,z=deer?-.633:-.704
  rod(fur,[0,.011,-.35],[0,y,z],.209,deer?.107:.148,10)
  rod(light,[0,-.087,-.421],[0,y-.046,z-.032],.136,.09,9)
  if(!deer)for(let i=0;i<5;i++){
    const u=i*.051
    rod(mantle,[0,.147,-.387-u],[0,.313,-.262-u],.103,.005)
    for(const d of [-1,1])rod(mantle,[d*.126,.12,-.374-u],[d*.231,-.087,-.184-u],.078,.005)
  }
  finish()
  const tail=part(group(pelvis,'tail',0,.127,.477))
  if(deer)tail.rod(light,[0,0,0],[0,-.142,.1],.051,.019)
  else{
    tail.rod(mantle,[0,0,0],[0,-.19,.291],.043,.082)
    tail.rod(mantle,[0,-.19,.291],[0,-.451,.47],.082,.038)
    tail.rod(black,[0,-.421,.453],[0,-.533,.558],.052,.008)
  }
  tail.finish()
  const head=part(group(pelvis,'head',0,y,z))
  head.ball(fur,0,.017,-.056,.128,.139,.166)
  head.rod(fur,[0,.009,-.114],[0,-.045,-.298],.103,.058,9)
  head.rod(light,[0,-.086,-.111],[0,-.119,-.265],.074,.039)
  head.ball(black,0,-.039,-.307,.056,.043,.039)
  for(const d of [-1,1]){
    head.ball(black,.086*d,.032,-.157,.034,.023,.023)
    head.ball(deer?0x79502e:0xf6b13f,.095*d,.035,-.171,.014,.014,.014)
    head.rod(mantle,[.048*d,.062,-.164],[.116*d,.066,-.117],.024,.018)
    head.rod(fur,[d*.088,.098,-.018],[d*(deer?.238:.126),deer?.19:.246,.016],.053,.008)
    head.rod(0x926b57,[d*.091,.113,-.043],[d*(deer?.211:.116),deer?.186:.215,.001],.032,.005)
    if(deer){
      const bone=0xb08a5b
      head.rod(bone,[d*.065,.123,-.047],[d*.143,.268,-.056],.031,.024)
      head.rod(bone,[d*.143,.268,-.056],[d*.26,.426,.11],.024,.018)
      head.rod(bone,[d*.26,.426,.11],[d*.215,.538,.193],.019,.002)
      for(let j=0;j<3;j++)
        head.rod(bone,[d*(.14+.052*j),.264+.07*j,-.056+.074*j],[d*(.12+.099*j),.401+.094*j,-.154+.084*j],.018,.002)
    }else{
      for(let i=0;i<3;i++)head.rod(light,[d*(.066-i*.011),-.076,-.182-i*.039],[d*(.061-i*.009),-.149,-.184-i*.039],.012,.002)
      head.rod(mantle,[d*.072,-.011,-.032],[d*.166,-.163,.086],.084,.008)
    }
  }
  head.finish()
  for(let i=0;i<4;i++){
    const back=i>=2,d=i%2?1:-1,z=back?.307:-.338,h=height*.5
    const leg=group(pelvis,'leg'+i,d*.113,0,z)
    const a=part(leg)
    a.ball(fur,0,-.038,0,.096,.219,back?.146:.123)
    const bend=back?-.059:.046
    a.rod(fur,[0,-.084,0],[0,-h,bend],.092,.041)
    a.finish()
    const foot=part(group(leg,'shin'+i,0,-h,bend))
    const knee=back?.132:-.019
    foot.rod(fur,[0,0,0],[0,-h*.395,knee],.05,.034)
    foot.rod(deer?leather:light,[0,-h*.395,knee],[0,-h+.048,-bend],.035,.029)
    foot.ball(deer?black:light,0,-h+.044,-bend-.026,deer?.04:.056,.047,deer?.069:.082)
    foot.finish()
  }
}

function guardian(root){
  const stone=0x5c635f,rock=0x343a3b,gilt=0xb58a55,jade=0x8af1dd
  const hips=group(root,'hips',0,.94),body=group(hips,'body')
  root.scale.set(2.42,1.96,2.1)
  const chest=part(body)
  chest.loft(rock,[[-.128,.175,.132],[.007,.22,.166],[.26,.163,.132],[.43,.31,.173],[.58,.266,.165]],8,.75)
  for(let i=0;i<3;i++){
    const y=.025+i*.093,r=.205+i*.011
    chest.loft(stone,[[y,r,.156],[y+.062,r+.028,.179],[y+.076,r+.027,.176]],8,.64)
    chest.loft(gilt,[[y+.068,r+.03,.182],[y+.08,r+.026,.179]],8,.64)
  }
  chest.loft(stone,[[.27,.232,.181],[.426,.365,.249],[.548,.317,.196],[.609,.206,.149]],8,.73)
  chest.rod(gilt,[0,.41,-.184],[0,.41,-.259],.141,.106,8)
  chest.rod(rock,[0,.41,-.26],[0,.41,-.274],.091,.091,8)
  const halo=part(body,glow)
  halo.ball(jade,0,.41,-.279,.062,.074,.036)
  for(const d of [-1,1]){
    chest.rod(gilt,[d*.112,.39,-.236],[d*.291,.546,-.117],.022)
    halo.rod(jade,[d*.08,.413,-.247],[d*.262,.55,-.149],.009)
    const leg=part(group(hips,'leg'+d,.171*d))
    leg.loft(rock,[[-.49,.112,.104],[-.391,.109,.121],[-.183,.148,.153],[-.02,.128,.127]],8,.67)
    leg.loft(stone,[[-.336,.138,.141],[-.093,.165,.172],[-.047,.138,.155]],8,.75)
    leg.finish()
    const shin=part(group(hips.getObjectByName('leg'+d),'shin'+d,0,-.446))
    shin.loft(rock,[[-.492,.14,.212,-.056],[-.413,.141,.201,-.047],[-.34,.104,.11],[.01,.106,.111]],8,.64)
    shin.loft(stone,[[-.371,.114,.132],[-.108,.158,.172],[-.084,.142,.156]],8,.69)
    shin.loft(gilt,[[-.162,.151,.171],[-.139,.159,.175]],8,.69)
    shin.ball(rock,0,-.022,-.102,.122,.11,.103)
    shin.finish()
    const arm=group(body,'arm'+d,d*.371,.451)
    const plate=part(arm)
    plate.rod(rock,[0,.067,0],[0,-.343,0],.112,.105)
    plate.loft(stone,[[-.119,.163,.181],[.02,.211,.211],[.139,.179,.172],[.223,.101,.106]],8,.65)
    plate.loft(gilt,[[-.054,.191,.209],[-.031,.202,.216]],8,.65)
    plate.rod(rock,[d*.05,.15,0],[d*.169,.341,.011],.094,.019,5)
    plate.finish()
    const bracer=part(group(arm,'fore'+d,0,-.343))
    bracer.loft(rock,[[-.374,.116,.141],[-.178,.157,.186],[-.084,.171,.194],[.042,.091,.103]],8,.63)
    bracer.loft(stone,[[-.298,.15,.166],[-.092,.18,.209],[-.03,.153,.174]],8,.63)
    bracer.loft(gilt,[[-.328,.141,.162],[-.289,.155,.171]],8,.62)
    for(let i=-1;i<=1;i++)bracer.rod(stone,[d*.036,-.338,i*.094],[d*.008,-.511,i*.084],.068,.056,6)
    bracer.finish()
  }
  chest.finish()
  halo.finish()
  const head=group(body,'head',0,.689,-.114)
  const helm=part(head), eyes=part(head,glow)
  helm.loft(rock,[[-.164,.082,.118,-.031],[-.034,.147,.16],[.09,.138,.157],[.171,.048,.051]],8,.75)
  for(const d of [-1,1]){
    helm.rod(stone,[d*.119,.059,-.058],[d*.164,.245,.023],.066,.015)
    helm.rod(gilt,[d*.019,.012,-.168],[d*.134,.073,-.091],.016,.026)
    eyes.rod(jade,[d*.022,-.016,-.163],[d*.101,.011,-.136],.011,.016)
    helm.rod(stone,[d*.103,-.026,-.109],[d*.041,-.162,-.134],.042,.034)
  }
  helm.rod(gilt,[0,.166,-.065],[0,.026,-.161],.024,.034)
  helm.rod(stone,[0,.024,-.16],[0,-.128,-.178],.032,.01)
  helm.finish();eyes.finish()
}

function bind(root,type){
  const bones={}
  root.traverse(n=>{if(n.name)bones[n.name]=n})
  const {hips,head,tail,body,cloak,grip}=bones
  const giant=type==='guardian'
  const legs=[-1,1].map(d=>({d,leg:bones['leg'+d],shin:bones['shin'+d],arm:bones['arm'+d],fore:bones['fore'+d]}))
  const paws=tail&&[0,1,2,3].map(i=>({leg:bones['leg'+i],shin:bones['shin'+i],diagonal:i===0||i===3?1:-1}))
  const base=hips.position.y
  let held,flame,lastTime,cords,phase=0
  const up=new T.Vector3(0,1,0),pull=new T.Vector3(),v=new T.Vector3()
  root.userData.equip=(item,armor)=>{
    if(!grip)return
    for(const s of ['plate','mail-1','mail1'])bones[s].visible=!!armor
    if(item===held)return
    held=item
    grip.clear()
    if(item)grip.add(prop(item))
    flame=grip.getObjectByName('flame')
    if(item==='bow'){
      cords=[grip.getObjectByName('cord1'),grip.getObjectByName('cord-1')]
      for(const cord of cords)cord.scale.y=-cord.position.y
    }
  }
  root.userData.pose=(time,speed=0,attack=0,blocking=false,dodge=0)=>{
    const dt=Math.max(0,Math.min(.1,time-(lastTime??time)))
    lastTime=time
    phase+=dt*(giant?3.7:5.7+speed*7.4)
    const breath=sin(time*2.7), stride=sin(phase), bounce=cos(phase*2)
    const hit=type==='player'?.38:.63
    const action=attack>0?sin(PI*.5*(attack<hit?attack/hit:(1-attack)/(1-hit))):0
    if(tail){
      hips.position.y=base+.006*breath+speed*(.028*bounce+.02)+.117*action
      hips.rotation.x=.047*stride*speed-.235*action
      head.rotation.x=-.042+.067*breath+.055*speed*bounce+.22*action
      head.rotation.y=.182*sin(time*1.25)*(1-speed)
      tail.rotation.y=.265*sin(time*4)
      tail.rotation.x=-.173*speed+.09*breath
      for(const {leg,shin,diagonal} of paws){
        const lift=Math.max(0,cos(phase)*diagonal)
        leg.rotation.x=speed*(diagonal*.674*stride+.365*lift)
        shin.rotation.x=-speed*(lift*.915+.046)
      }
      return
    }
    const roll=sin(PI*dodge)
    const bow=held==='bow',torch=held==='torch',spear=held==='spear'
    const wind=!bow&&attack>0&&attack<hit?sin(PI*attack/hit):0
    const sweep=!bow&&attack>hit?sin(PI*(attack-hit)/(1-hit)):0
    const ready=blocking?1:0
    const guard=bow?0:ready, aim=bow?Math.max(ready,action):0
    const strideWeight=1-Math.max(action,aim,guard)
    const run=speed*(1-roll)
    const walk=run*stride
    hips.position.y=base+.005*breath+run*(.049*bounce-.045)-.31*roll-.026*wind
    hips.rotation.x=-2*PI*dodge
    hips.rotation.y=-.093*walk+.26*(sweep-wind)
    body.rotation.x=-.133*run-.033-.39*roll-(bow?0:.22)*action+.184*wind+.016*breath
    body.rotation.y=.242*walk+.59*(sweep-wind)+.43*aim
    body.rotation.z=.025*stride*run
    head.rotation.x=.066*run+.012*breath+.195*roll-.071*action
    head.rotation.y=-.13*walk+.074*sin(time*1.5)-.38*(sweep-wind)-.41*aim
    if(cloak)cloak.rotation.x=-.053-.03*breath-.313*run-.064*bounce*run-.088*action
    if(flame)flame.scale.y=1+.184*sin(time*17)+.105*cos(time*67)
    for(const {d,leg,shin,arm,fore} of legs){
      const lift=Math.max(0,cos(phase)*d)
      leg.rotation.x=.069+run*(.718*stride*d+.62*lift)+.97*roll+.24*wind*d
      shin.rotation.x=-.129-run*(.184+1.013*lift)-1.12*roll
      leg.rotation.z=d*(giant?.101:.062)
      const right=d===1
      const poised=right&&(torch||spear)
      const swing=right&&!bow&&!torch
      arm.rotation.x=(poised?.335:-.157)-walk*d*(poised?.095:.584)*strideWeight+.96*roll
      arm.rotation.z=d*((giant?.29:.153)+.018*breath+.112*run+.19*guard)
      fore.rotation.x=(poised?.816:.337)+.515*run*strideWeight+.025*breath+.37*roll
      arm.rotation.y=0
      if(swing){
        arm.rotation.x+=.717*guard+(spear?-.61:1.34)*wind+(spear?1.27:1.697)*action-.263*sweep
        arm.rotation.z+=(spear?.17:.577)*wind
        arm.rotation.y=.276*sweep
        fore.rotation.x+=.454*guard+.759*wind-(spear?.714:.16)*action
      }else if(!bow){
        arm.rotation.x+=.87*guard+.35*wind-.25*action
        fore.rotation.x+=.591*guard
      }
      if(aim){
        arm.rotation.x+=(right?1.831:.78)*aim
        fore.rotation.x+=(right?-.337:1.91)*aim
        arm.rotation.y=right?-.29*aim:-1.19*aim
      }
      if(right&&grip){
        const angle=arm.rotation.x+fore.rotation.x
        grip.rotation.x=bow?-angle:(torch?-.3:spear?-.77:guard?-.597:-1.64)-angle+(spear?-.486:.067)*action+.588*wind
        grip.rotation.z=guard?.911:bow?.079:-.059
      }
    }
    if(bow){
      pull.set(0,0,.18)
      if(aim){
        bones.pull.getWorldPosition(v)
        grip.worldToLocal(v)
        const release=attack>hit?Math.min(1,(attack-hit)*10):0
        pull.lerp(v,aim*(1-release))
      }
      for(const cord of cords){
        v.copy(pull).sub(cord.position)
        cord.scale.y=v.length()
        cord.quaternion.setFromUnitVectors(up,v.normalize())
      }
    }
  }
  root.userData.equip(({guard:'spear',hunter:'bow',bandit:'sword'})[type]??null,type==='guard')
  root.userData.pose(0)
  return root
}

export function actor(type,look={}){
  // Character creation can change colours frequently. Keep only the most
  // recently used player template, alongside the fixed set of NPC designs.
  const key=type==='player'?JSON.stringify(look):type
  let entry=templates.get(type)
  if(entry?.key!==key){
    const model=group(null,type)
    if(type==='guardian')guardian(model)
    else if(['deer','wolf','alpha'].includes(type))animal(model,type)
    else human(model,type,look)
    entry={key,model}
    templates.set(type,entry)
  }
  return bind(entry.model.clone(),type)
}
