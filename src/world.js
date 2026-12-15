import * as T from 'three'
import {skyCycle} from './sky.js'
import {landmarks} from './landmarks.js'

// Metres. The playable Frontier is the square [-135,135]². Beyond it a skirt
// of mountainous terrain hides the world edge. Negative Z points north.
export const places = [
  ['start','Wanderpfad',0,0],['village','Grenzwacht',28,-48],
  ['forest','Düsterhain',-55,-25],['camp','Krähenlager',65,20],
  ['ruins','Tor der Alten',-35,-90],['cave','Erzkluft',-90,40],
  ['lake','Spiegelsee',35,45],['meadow','Sonnenwiese',-20,20],
].map(([id,name,x,z])=>({id,name,x,z}))

const {sin,cos,hypot,abs,max,min,floor}=Math, tau=2*Math.PI
const clamp=x=>max(0,min(1,x))
const smooth=x=>x*x*(3-2*x)
const mix=(a,b,t)=>a+(b-a)*t
function hash(i,j){
 let n=Math.imul(i,1234567)^Math.imul(j,87654321)
 n=Math.imul(n^(n>>>9),0x7feb352d)
 return ((n^(n>>>16))>>>0)/4294967296
}
function noise(x,z,period=0) {
 const i=floor(x),j=floor(z),u=smooth(x-i),v=smooth(z-j)
 const i1=period?(i+1)%period:i+1, j1=period?(j+1)%period:j+1
 return mix(mix(hash(i,j),hash(i1,j),u),mix(hash(i,j1),hash(i1,j1),u),v)
}
export function lakeDistance(x,z) {
 return hypot(x-35,(z-45)*1.32)-22+2.2*sin(x*.31)*cos(z*.24)
}
export function height(x,z) {
 const d=lakeDistance(x,z)
 if(d < -4) return -.72
 const rim=max(abs(x),abs(z))
 const mountains=smooth(clamp((rim-112)/102))
 const ridge=5.8*smooth(clamp(1-hypot(x,z)/27))
 const slope=2.2+ridge+noise(x/43,z/43)*7+noise(x/18,z/18)*1.6+noise(x/5,z/5)*.28
 const flat=max(
  clamp((23-hypot(x-28,z+48))/6),clamp((21-hypot(x+20,z-20))/6),
  clamp((19-hypot(x+35,z+90))/5),clamp((15-hypot(x-65,z-20))/5),
  clamp((17-hypot(x+90,z-40))/5))
 const level=mix(slope,z<-70?7:x>10?5.4:5,smooth(flat))
 const peaks=mountains*(6+55*noise(x/42+37,z/42)+15*noise(x/13,z/13)+7*noise(x/4,z/4))
 return mix(-.72,level,smooth(clamp((d+4)/17)))+peaks
}
const routes = [
 [0,0,3,-14],[3,-14,22,-33],[22,-33,28,-48],
 [3,-14,-13,-22],[-13,-22,-55,-25],[-13,-22,-31,-54],[-31,-54,-35,-90],
 [-55,-25,-73,28],[-73,28,-90,40],[28,-48,42,-12],[42,-12,65,20],
 [0,0,-20,20],[0,0,18,31],[18,31,-20,20],
]
// Wild animals also use these clearings as their home points after respawn.
const clearings=[[5,-11],[-27,-9],[-46,-28],[-52,-13],[16,29],[-81,0],[53,-76],
 [-42,-32],[-73,32],[-29,52],[72,-66],[0,78],[-88,72],[56,12],[94,-31],[-59,-24]]
export function trail(x,z) {
 let nearest=1e5
 x+=sin(.37*z)*.55; z+=sin(.4*x)*.45
 for(const [a,b,c,d] of routes){
  const u=c-a,v=d-b,p=x-a,q=z-b,t=clamp((u*p+v*q)/(u*u+v*v))
  nearest=min(nearest,(p-u*t)**2+(q-v*t)**2)
 }
 return Math.sqrt(nearest)
}

// A tileable detail layer for rock, wood and soil.
function grain(){
 const n=512,data=new Uint8Array(n*n*4)
 for(let j=0;j<n;j++)for(let i=0;i<n;i++) {
  let a=0
  for(let f=4;f<=256;f*=2)a+=noise(i*f/n,j*f/n,f)-.5
  const v=max(60,min(255,200+a*40+(hash(i,j)-.5)*75))
  const k=(j*n+i)*4
  data[k]=data[k+1]=data[k+2]=v;data[k+3]=255
 }
 const tex=new T.DataTexture(data,n,n)
 tex.wrapS=tex.wrapT=T.RepeatWrapping
 tex.generateMipmaps=true;tex.minFilter=T.LinearMipMapLinearFilter;tex.magFilter=T.LinearFilter
 tex.needsUpdate=true
 return tex
}

function buildTerrain(scene,texture){
 const grass=new T.Color(0x687245), dry=new T.Color(0xc4a665), path=new T.Color(0xbca282)
 const rock=new T.Color(0x625e55), snow=new T.Color(0xfafaff), col=new T.Color()
 // Denser samples near settlements, coarser rock faces in the distance.
 const g=new T.PlaneGeometry(1,1,428,428).rotateX(-Math.PI/2)
 const p=g.attributes.position,uv=g.attributes.uv,colors=new Float32Array(p.count*3)
 const stretch=a=>a+Math.sign(a)*max(0,abs(a)-142)*2.1
 for(let i=0;i<p.count;i++){
  const x=stretch(p.getX(i)*428),z=stretch(p.getZ(i)*428),y=height(x,z)
  p.setXYZ(i,x,y,z);uv.setXY(i,x/6,z/6)
  const l=lakeDistance(x,z)
  const rough=hash(x*11,z*11)
  const yellow=clamp(noise(x/9,z/9)*.74+noise(x/2,z/2)*.28+rough*.25-.22)
  col.copy(grass).lerp(dry,yellow*yellow)
  const town=hypot(x-28,z+48), camp=hypot(x-65,z-20)
  if(y<16){
   const dirt=max(clamp(2.4-trail(x,z)*1.35+rough*.9-.6),clamp(2.6-l),clamp(11-town),clamp(7-camp))
   col.lerp(path,dirt).lerp(rock,clamp((y-9)/7+rough*.24))
   const cave=clamp((10-hypot(x+90,z-40))*.32)
   col.lerp(rock,cave).multiplyScalar(1-.76*cave)
  } else col.copy(rock).lerp(snow,clamp((y-40+noise(x/14,z/14)*13+rough*7)/17))
  col.multiplyScalar((.76+rough*.42)*(.6+noise(x/29,z/29)*.65))
  col.toArray(colors,3*i)
 }
 g.setAttribute('color',new T.BufferAttribute(colors,3));g.computeVertexNormals()
 const mesh=new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true,map:texture}))
 mesh.receiveShadow=true;scene.add(mesh)
 return (x,z,r,strength)=>{
  for(let j=floor(z-r);j<=z+r;j++)for(let i=floor(x-r);i<=x+r;i++) {
   const idx=((j+214)*429+(i+214))*3
   const f=1-strength*clamp(1-hypot(i-x,j-z)/r)**1.45
   for(let c=idx;c<idx+3;c++)colors[c]*=f
  }
 }
}

// Instanced draw calls retain a small harvest handle per resource. Visibility
// only touches the affected matrices when a node is gathered or replenished.
function batches(scene){
 const all=new Map(), dummy=new T.Object3D(), hidden=new T.Matrix4().makeScale(0,0,0)
 const add=(geo,mat,x,y,z,w,h,d,color,ry=0,rx=0,rz=0,node)=>{
  let types=all.get(geo)
  if(!types)all.set(geo,types=new Map())
  let batch=types.get(mat)
  if(!batch)types.set(mat,batch={mat,geo,entries:[]})
  dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.rotation.set(rx,ry,rz,'YXZ')
  dummy.updateMatrix()
  let entry={matrix:dummy.matrix.clone(),color:new T.Color(color)}
  if(node)node.instances.push([batch,batch.entries.length,entry])
  batch.entries.push(entry)
 }
 const bake=()=>{
  for(const types of all.values())for(const batch of types.values()) {
   const {geo,mat,entries}=batch
   const mesh=new T.InstancedMesh(geo,mat,entries.length)
   entries.forEach(({matrix,color},i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color)})
   mesh.receiveShadow=true;mesh.castShadow=!mat.userData.noShadow
   batch.mesh=mesh
   scene.add(mesh)
   batch.entries=null
  }
 }
 const handle=(x,y,z)=>({
  position:new T.Vector3(x,y,z),instances:[],shown:true,
  get visible(){return this.shown},
  set visible(v){
   if(this.shown===v)return
   this.shown=v
   for(const [{mesh},i,entry] of this.instances) {
    mesh.setMatrixAt(i,v?entry.matrix:hidden);mesh.instanceMatrix.needsUpdate=true
   }
  }
 })
 return {add,bake,handle}
}

// Procedurally draw silver fir silhouettes and wild grass clumps once. Their
// intersecting planes share a trunk axis and are alpha tested for shadows.
function foliageMap(pine,rand){
 const canvas=document.createElement('canvas')
 const w=canvas.width=512, h=canvas.height=pine?1024:192
 const ctx=canvas.getContext('2d')
 function stroke(x,y,u,v,size,value){
  ctx.strokeStyle='rgb('+value+','+value+','+value+')';ctx.lineWidth=size
  ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.stroke()
 }
 if (pine){
  for(let i=0;i<148;i++){
   const t=i/148,y=(1-t)*790+16
   const side=i%2?1:-1, span=(1-t)**.74*205*(.32+rand()*.78)+4
   const sl=(rand()-.25)*.46,shade=floor(100+rand()*97+46*t)
   for(let j=0;j<=span;j+=2){
    const u=j/span,x=w*.5+side*j,v=y+j*sl+17*sin(u*3)*span/170
    const l=(2+rand()*31)*(1.25-u*.75)*(.55+span/340)
    stroke(x-side*3,v,x+side*5,v,3+6*(1-u),shade)
    stroke(x,v,x+side*(l*.6),v+l*(rand()*2.2-.84),2+rand()*4,shade+floor(rand()*26))
   }
  }
 } else {
  for(let i=0;i<128;i++){
   const x=w*(.09+rand()*.82),len=(52+rand()*128)*(1-abs(x/w-.5)),b=(rand()-.5)*135
   const s=floor(153+rand()*100)
   stroke(x,h,x+b*.36,h-len*.6,2+rand()*2,s*.9)
   stroke(x+b*.36,h-len*.6,x+b,h-len,1.8,s)
   if(i%11===0)stroke(x+b,h-len,x+b+2,h-len-10,3.8,253)
  }
 }
 const tex=new T.CanvasTexture(canvas)
 tex.colorSpace=T.SRGBColorSpace
 return tex
}
function seedRandom(seed){
 return ()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
}

export function createWorld(scene){
 const rng=seedRandom(7715), rand=(a,b)=>a+(b-a)*rng()
 const nodes=[],obstacles=[]
 const texture=grain()
 const shadow=buildTerrain(scene,texture)
 const {add,bake,handle}=batches(scene)
 const solid=new T.MeshLambertMaterial({map:texture})
 const glow=new T.MeshBasicMaterial()
 const box=new T.BoxGeometry(), log=new T.CylinderGeometry(.28,.5,1,8)
 const rock=new T.DodecahedronGeometry(1,0), gem=new T.OctahedronGeometry(1)
 const blade=new T.PlaneGeometry(1,1)
 const fir=new T.MeshLambertMaterial({map:foliageMap(true,rng),side:T.DoubleSide,alphaTest:.32})
 const field=new T.MeshLambertMaterial({map:foliageMap(false,rng),side:T.DoubleSide,alphaTest:.16})
 const wind={value:0}
 field.onBeforeCompile=shader=>{
  shader.uniforms.wind=wind
  shader.vertexShader='uniform float wind;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    transformed.x += .048 * uv.y * sin(wind+instanceMatrix[3].x*.98 + instanceMatrix[3].z*.56);
  `).replace('#include <normal_vertex>',`
    transformedNormal=mat3(viewMatrix)*vec3(0.,1.,0.);
    #include <normal_vertex>
  `)
  shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_begin>',`
   #include <normal_fragment_begin>
   if (!gl_FrontFacing) normal*=-1.;
  `)
 }
 field.userData.noShadow=true
 const props={add,solid,glow,box,log,rock,gem,rand,height,obstacles}
 landmarks(props)
 function resource(type,x,z,quality=floor(rand(32,99))) {
  const mesh=handle(x,height(x,z),z)
  nodes.push({x,z,type,quality,mesh})
  return mesh
 }
 function pine(x,z,h,harvest){
  const y=height(x,z), node=harvest?resource('wood',x,z):null
  const radius=.12+h*.012, angle=rand(0,tau), color=rng()<.5?0x4a653e:0x43583c
  if(node)node.tree=true
  if(max(abs(x),abs(z))<139)obstacles.push({x,z,r:radius,mesh:node,high:h})
  add(log,solid,x,y+h*.455-.2,z,radius*2,h*.95+.5,radius*2,0x5c402d,angle,0,0,node)
  const slices=harvest?4:3
  for(let i=0;i<slices;i++){
   add(blade,fir,x,y+h*.53,z,h*rand(.39,.55),h*.965,1,color,angle+i*Math.PI/slices,0,0,node)
  }
 }
 function ore(type,x,z,quality){
  const y=height(x,z)
  const n=resource(type,x,z,quality)
  const r=type==='stone'?rand(.43,.69):rand(.67,.92)
  obstacles.push({x,z,r:r*.77,mesh:n})
  add(rock,solid,x,y+r*.24,z,r,r*.79,r*.91,type==='stone'?0x99948a:0x4e5053,rand(0,tau),.2,.3,n)
  for(let i=0;i<7;i++){
   const a=rand(0,tau), d=rand(.2,.8)*r, l=rand(.28,.54)*r
   add(type==='stone'?rock:gem,solid,x+d*sin(a),y+r*(type==='stone'?.17:.78),z+d*cos(a),
    l*.7,l,l*.67,type==='stone'?0xb9b4a1:type==='copper'?0xe08b44:0x9ca9b4,a,.5,.5,n)
  }
 }
 function plant(type,x,z){
  const n=resource(type,x,z),y=height(x,z)
  for(let i=0;i<9;i++){
   const a=i*tau/9,u=x+.25*sin(a),v=z+.25*cos(a),b=type==='berries',f=type==='fiber'
   const l=rand(.69,1.05)
   add(b?rock:gem,solid,u,y+.33*l,v,b?.29:.09,.39*l,b?.33:.12,f?0xb7aa59:0x4a712f,a,.58,.2,n)
   add(b?rock:gem,solid,u+.12*sin(a),y+(b?.61:.73)*l,v+.12*cos(a),.067,f?.19:.075,.07,b?0xe0412c:f?0xf9d182:0xcfaadc,a,.2,.17,n)
  }
 }
 // A deliberate progression of materials on the paths out of camp.
 pine(-2.1,-3.3,9,true);pine(6.6,-7.3,11,true);pine(-5,-9,12,true)
 pine(-3.3,4.7,8,true);pine(5,1.5,9.3,true)
 ore('stone',1.8,-1.7,66);ore('stone',-1.6,-6.9,54);ore('stone',4.4,-5.7,81)
 plant('fiber',-1.5,-1.5);plant('fiber',2.4,-4.3);plant('berries',-2,-4.8)
 plant('herb',4.9,-8.5);plant('berries',-4.3,2.1)
 ore('copper',-8,-10,76);ore('iron',-8,-12,81)
 for(let i=0;i<5;i++)ore(i%2?'iron':'copper',-87-i*1.6,36+abs(i-2)*.38,91+i*2)
 for(let i=0;i<38;i++){
  const a=i*tau/38
  resource('water',35+20*cos(a),45+15*sin(a))
 }
 resource('water',35,45)
 function wild(x,z){
  return lakeDistance(x,z)>4&&trail(x,z)>2.4&&hypot(x,z)>13&&hypot(x+20,z-20)>14&&
    hypot(x-28,z+48)>18&&hypot(x+35,z+90)>16&&hypot(x+90,z-40)>14&&
    hypot(x-65,z-20)>11&&hypot(x+55,z+25)>5.5
 }
 function occupied(x,z,r=1.6){
  return obstacles.some(o=>(o.x-x)**2+(o.z-z)**2<(o.r+r)**2)||
    clearings.some(([u,v])=>(x-u)**2+(z-v)**2<(r+.6)**2)
 }
 for(let i=0;i<2450;i++){
  const x=rand(-173,173),z=rand(-173,173)
  const forest=hypot(x+55,z+25)<36
  const vista=z < -12 && z > -105 && x>z*.18 && x<-z*.86
  if(!vista&&wild(x,z)&&!occupied(x,z)&&(forest||noise(x/27,z/27)>.46||rng()<.1)){
   pine(x,z,rand(5,15),max(abs(x),abs(z))<134)
  }
 }
 for(let i=0;i<115;i++){
  const x=rand(-84,-29),z=rand(-51,0)
  if(wild(x,z)&&!occupied(x,z))pine(x,z,rand(8,19),true)
 }
 for(let i=0;i<370;i++){
  const x=rand(-125,125),z=rand(-125,125)
  if(!wild(x,z)||occupied(x,z))continue
  if(i%2===0)ore(i%4?'stone':i%8?'iron':'copper',x,z)
  else plant(['berries','fiber','herb'][i%3],x,z)
 }
 for(let i=0;i<145;i++){
  const x=rand(-140,140),z=rand(-140,140),r=rand(1,3.8)
  if(!wild(x,z)||occupied(x,z,r))continue
  add(rock,solid,x,height(x,z)-.35,z,r,r*.84,r,0x79776d,rand(0,tau),.37,.22)
  obstacles.push({x,z,r:r*.88,high:r})
 }
 for(const {x,z,r,high} of obstacles) {
  shadow(x,z,1.2+r*1.35,.8)
  if(high>6)shadow(x,z,5,.36)
 }
 for(const n of nodes)if(n.type!=='water')shadow(n.x,n.z,.98,.46)
 for(let i=0;i<440;i++){
  const a=rand(0,tau),r=rand(19,24),x=35+r*sin(a),z=45+r*.756*cos(a),y=height(x,z)
  const l=rand(.08,.38)
  if(i%2&&y>-.5&&y<.51){
   for(let k=0;k<6;k++){
    const h=rand(.52,1.2)
    add(gem,solid,x+rand(-.18,.18),y+h*.35,z+rand(-.18,.18),.042,h*.62,.035,0x939558,rand(0,tau),rand(0,.35))
   }
  }else add(rock,solid,x,y,z,l,l*.81,l*.79,0x8e816b,a)
 }
 // Wind-dried grasses and small stones, sparser on paths and in town.
 for(let i=0;i<83000;i++){
  const x=rand(-138,138),z=rand(-138,138),y=height(x,z)
  if(y<.3||hypot(x-28,z+48)<15||hypot(x+90,z-40)<9||hypot(x+35,z+90)<11)continue
  const t=trail(x,z)
  if(i%23===0){
   const r=rand(.035,.14)
   add(rock,solid,x,y,z,r,r*.52,r*.81,0xa69b85,rand(0,tau))
  }else if(t>rand(.8,2.4)&&rng()<.56+noise(x/4,z/4)*.64){
   const h=rand(.17,.61),a=rand(0,tau),c=rng()<.32?0xe5ca78:0x9ca151
   add(blade,field,x,y+h*.35,z,h*3.6,h,1,c,a)
   add(blade,field,x,y+h*.35,z,h*3.6,h,1,c,a+1.57)
  }
 }
 bake()
 const sky=skyCycle(scene,rng)
 return {nodes,obstacles,update(dt,player,hour,weather,elapsed){
  wind.value=elapsed*1.6
  sky(dt,player,hour,weather,elapsed)
 }}
}

