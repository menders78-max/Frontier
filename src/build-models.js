// A single mesh for each kind of kit. Geometry and wood grain are shared by all copies.
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

function grain(){
 const n=256, pixels=new Uint8Array(n*n*4)
 let seed=480
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(let y=0;y<n;y++){
  const streak=rand()*32
  for(let x=0;x<n;x++){
   const k=4*(y*n+x), u=x*Math.PI/128, v=y*Math.PI/128
   const warp=v+.041*Math.sin(u*2+Math.sin(v*4))+.012*Math.sin(u*5+v*5)
   const light=213+Math.sin(warp*36)*12+Math.sin(warp*13)*11+rand()*53-streak
   pixels[k]=pixels[k+1]=pixels[k+2]=Math.min(255,light)
   pixels[k+3]=255
  }
 }
 const map=new T.DataTexture(pixels,n,n)
 map.wrapS=map.wrapT=T.RepeatWrapping
 map.generateMipmaps=true
 map.magFilter=T.LinearFilter
 map.minFilter=T.LinearMipmapLinearFilter
 map.needsUpdate=true
 return map
}

const timber=0x5c3926, oak=0xa7744b, ash=0x764b30, stone=0x766e60, iron=0x353639, brass=0xb2874d

function model(type){
 const batch=[]
 let seed=1987
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function piece(g,x,y,z,c,rz=0,rx=0,ry=0){
  if(g.index)g=g.toNonIndexed()
  const tone=new T.Color(c).multiplyScalar(.78+rand()*.45)
  const {position:p,uv}=g.attributes
  const rgb=new Float32Array(p.count*3)
  const offset=rand()
  g.computeBoundingBox()
  const size=g.boundingBox.getSize(new T.Vector3())
  for(let i=0;i<p.count;i++){
   const s=p.getX(i),t=p.getY(i),w=p.getZ(i)
   const u=size.y>size.x&&size.y>size.z?t:size.z>size.x?w:s
   uv.setXY(i,u*.43,offset+(s+t+w-u)*.7)
   const shade=1+.12*t/size.y+rand()*.08
   rgb[i*3]=tone.r*shade
   rgb[i*3+1]=tone.g*shade
   rgb[i*3+2]=tone.b*shade
  }
  g.setAttribute('color',new T.BufferAttribute(rgb,3))
  g.rotateZ(rz).rotateX(rx).rotateY(ry).translate(x,y,z)
  batch.push(g)
 }
 const box=(x,y,z,a,b,d,c,...r)=>piece(new T.BoxGeometry(a,b,d),x,y,z,c,...r)
 const round=(x,y,z,r,h,c,top=r,rx=0,rz=0)=>piece(new T.CylinderGeometry(top,r,h,10),x,y,z,c,rz,rx)
 const gem=(x,y,z,a,b,d,c)=>piece(new T.DodecahedronGeometry(1).scale(a,b,d),x,y,z,c,rand(),rand()*.2)
 const ends=[-1,1]
 if(type==='foundation'){
  box(0,-.8,0,3.8,1.35,3.8,stone)
  for(const s of ends){
   for(let j=0;j<4;j++)for(let i=0;i<6;i++){
    const a=1.6-i*.64
    box(a,-.315-j*.355,s*1.82,.629,.34,.33,stone,rand()*.025)
    box(s*1.82,-.315-j*.355,a*.86,.33,.34,.54,stone,rand()*.025)
   }
   box(0,-.13,s*1.92,4,.21,.16,timber)
   box(1.92*s,-.13,0,.16,.21,3.84,timber)
  }
  for(let i=0;i<16;i++){
   const z=i*.25-1.875
   box(0,-.065,z,3.99,.13,.245,i%2?oak:0x93623c)
   for(const s of ends)round(s*1.82,.002,z,.017,.007,iron)
  }
 }
 if(['wall','window','frame'].includes(type)){
  const door=type==='frame', win=type==='window'
  for(const s of ends){
   const x=s*1.89
   box(x,1.4,0,.22,2.8,.26,timber)
   for(const y of [.23,2.5])box(x,y,0,.235,.12,.28,iron)
   if(door||win)box(s*.82,1.35,0,.16,2.7,.22,timber)
   for(const face of ends){
    box(s*1.32,1.98,face*.107,1.46,.13,.074,timber,s*.89)
    for(const y of [.23,2.5])round(x,y,face*.15,.029,.03,brass,.029,Math.PI/2)
   }
  }
  for(let i=0;i<13;i++){
   const y=.1+i*.2
   if((door&&i<11)||(win&&i>=5&&i<10)){
    for(const s of ends)box(s*1.325,y,0,.93,.191,.15,i%2?ash:oak)
   }else box(0,y,0,3.62,.191,.15,i%2?ash:oak)
  }
  box(0,2.685,0,4,.21,.29,timber)
  if(door)box(0,2.24,0,1.7,.16,.245,timber)
  if(win){
   for(const y of [.99,2.03])box(0,y,0,1.96,.122,.29,timber)
   for(let i=-1;i<=1;i++)round(i*.37,1.48,0,.024,1,iron)
  }
 }
 if(type==='door'){
  // Origin at left hinge.
  for(let i=0;i<7;i++)box(.104+i*.208,1.07,0,.2,2.11,.12,oak)
  for(const s of ends){
   for(const y of [.3,1.83]){
    box(.73,y,s*.075,1.45,.115,.04,iron)
    for(let i=0;i<5;i++)round(.1+i*.31,y,s*.101,.023,.02,brass,.023,Math.PI/2)
   }
   box(.73,1.065,s*.075,1.94,.124,.038,timber,-.84)
   box(1.27,1.1,s*.075,.14,.29,.042,iron)
   piece(new T.TorusGeometry(.079,.014,5,13),1.27,1.07,s*.123,brass)
  }
 }
 if(type==='roof'){
  for(const s of ends){
   box(0,3.38,s*1.08,4.27,.14,2.55,timber,0,s*.532)
   for(let i=0;i<10;i++)for(let j=0;j<10;j++){
    box(j*.435-1.957,4.077-i*.129+rand()*.008,s*(.17+i*.22+rand()*.036),.43,.094,.36,i%2?0x5d4938:0x6a4c34,0,s*.46)
   }
   for(let i=0;i<8;i++){
    const l=2-i*.245
    box(1.926*s,2.76+i*.15,0,.13,.14,l*2,ash)
   }
   box(s*1.96,3.375,0,.18,1.3,.19,timber)
   for(const o of ends){
    box(2.127*s,3.403,o*1.105,.18,.19,2.82,timber,0,o*.532)
    box(1.861*s,1.415,o*1.861,.177,2.83,.177,timber)
    box(2.056*s,3.336,o*.289,.139,.109,.811,timber,0,o*.783)
    round(2.156*s,3.334,o*.289,.031,.072,brass,.031,0,Math.PI/2)
   }
  }
  round(0,4.09,0,.156,4.65,timber,.156,0,Math.PI/2)
  for(const s of ends)round(2.195*s,4.09,0,.166,.13,iron,.166,0,Math.PI/2)
 }
 if(type==='stairs'){
  for(let i=0;i<6;i++){
   const z=.14+i*.28, y=-.119-i*.165
   box(0,y,z,1.82,.126,.31,oak)
   for(const s of ends)box(s*.742,(y-1.46)/2,z,.17,1.46+y,.246,timber)
  }
  for(const s of ends)box(s*.835,-.535,.84,.105,.17,1.94,ash,0,.531)
 }
 if(type==='bench'){
  for(const s of ends)for(const o of ends)box(.704*s,.419,o*.297,.115,.99,.117,timber)
  for(let i=-1;i<=1;i++)box(0,.957,i*.307,1.88,.113,.295,oak)
  box(0,.303,0,1.5,.072,.75,ash)
  for(let i=0;i<4;i++)round(.132*i-.555,.419,-.097,.071,.51,oak,.071,Math.PI/2)
  for(const s of ends){
   box(.705*s,1.21,-.347,.09,.63,.1,timber)
   box(.705*s,.94,0,.096,.217,.974,iron)
  }
  box(0,1.44,-.347,1.705,.16,.097,ash)
  for(let i=-1;i<=1;i++){
   box(i*.19,1.32,-.25,.04,.32,.053,oak,i*.094)
   box(i*.19,1.481,-.25,.15,.071,.06,iron)
  }
  box(.26,1.038,.108,.54,.04,.419,0xc3ac78,0,0,-.139)
  box(-.413,1.098,.113,.21,.17,.276,iron)
  round(-.421,1.23,.113,.064,.272,iron,.064,Math.PI/2)
 }
 if(type==='chest'){
  box(0,.357,0,1.245,.72,.76,timber)
  for(let i=0;i<4;i++)box(0,.132+i*.177,0,1.268,.163,.801,oak)
  box(0,.79,0,1.28,.157,.82,ash)
  for(const s of ends){
   box(s*.46,.427,0,.096,.905,.846,iron)
   box(0,.697,s*.417,1.29,.076,.025,iron)
   for(const face of ends){
    box(0,.678,face*.441,.157,.26,.034,brass)
    round(0,.654,face*.459,.027,.039,iron,.025,Math.PI/2)
    for(let i=0;i<4;i++)round(.46*s,.118+i*.21,face*.437,.019,.035,brass,.019,Math.PI/2)
   }
  }
 }
 if(type==='bed'){
  box(0,.19,0,1.09,.228,2.126,ash)
  for(const s of ends){
   box(s*.492,.25,0,.12,.329,2.18,timber)
   for(const o of ends)box(.47*s,.214,o*1.046,.155,.535,.129,timber)
  }
  box(0,.387,0,.926,.211,2.02,0xc5ac83)
  box(0,.509,.351,1.02,.105,1.34,0x793731)
  for(const z of [-.26,-.193,.855])box(0,.566,z,1.031,.02,.036,0xe3b87c)
  gem(0,.55,-.713,.485,.127,.266,0xe4c999)
 }
 if(type==='fire'){
  round(0,.002,0,.579,.117,0x392d25)
  for(let i=0;i<11;i++){
   const a=i/11*Math.PI*2
   gem(Math.sin(a)*.568,.105,Math.cos(a)*.568,.209,.191,.191,stone)
  }
  for(let i=0;i<7;i++){
   const a=i/7*Math.PI*2
   piece(new T.CylinderGeometry(.062,.072,.795,8),Math.sin(a)*.207,.342,Math.cos(a)*.207,timber,0,-.539,a)
  }
 }
 if(type==='forge'){
  round(0,.33,0,.811,.784,stone,.779)
  round(0,.187,0,.835,.112,iron,.835)
  round(0,.72,0,.821,.095,iron,.821)
  round(0,.79,0,.616,.059,0x292321)
  for(let j=0;j<4;j++)for(let i=0;i<10;i++){
   const a=1.333+i*.406
   box(Math.sin(a)*.626,.853+.216*j,Math.cos(a)*.626,.253,.205,.251,stone,0,0,a)
  }
  round(0,1.775,0,.81,.439,stone,.37)
  round(0,2.119,0,.377,.383,stone,.323)
  round(0,2.32,0,.416,.106,iron)
  round(0,2.374,0,.313,.006,0x151414)
  for(let i=0;i<8;i++){
   const a=i/8*Math.PI*2
   gem(Math.sin(a)*.37,.81,Math.cos(a)*.37,.125,.095,.123,0x39211c)
  }
  box(.25,.866,.713,.62,.129,.215,iron)
 }
 return mergeGeometries(batch,false)
}

export function kits(){
 const material=new T.MeshStandardMaterial({map:grain(),roughness:.88,vertexColors:true})
 const faded=material.clone()
 Object.assign(faded,{transparent:true,opacity:.10,depthWrite:false})
 const ghost=[0xd9593e,0x93d2bd].map(color=>new T.MeshBasicMaterial({color,transparent:true,opacity:.45,depthWrite:false}))
 const geometries=new Map()
 const embers=new T.ConeGeometry(1,2,7)
 const flame=[0xf96823,0xffc235].map(color=>new T.MeshBasicMaterial({color,transparent:true,opacity:.59,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}))
 function make(type,preview=false){
  if(!geometries.has(type))geometries.set(type,model(type))
  const mesh=new T.Mesh(geometries.get(type),preview?ghost[1]:material)
  mesh.castShadow=mesh.receiveShadow=!preview
  if(!preview&&(type==='fire'||type==='forge')){
   for(let i=0;i<11;i++){
    const ember=new T.Mesh(embers,flame[i%2])
    const r=i===10?0:.18
    ember.position.set(Math.sin(2.513*i)*r,type==='fire'?.316:1.027,Math.cos(2.513*i)*r)
    ember.scale.set(.159,.3,.147)
    mesh.add(ember)
   }
  }
  return mesh
 }
 return {material,faded,ghost,make}
}
