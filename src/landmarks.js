// Static silhouettes constructed in local coordinates and submitted to the
// world's instancing pass. The colliders remain separate for movement checks.
export function landmarks({add,solid,glow,box,log,rock,gem,rand,height,obstacles}){
 const {sin,cos,PI}=Math,tau=2*PI
 const timber=0x59402d, plank=0x96704b,stone=0x908b80, roof=0x49332a
 const block=(x,z,r,high=5)=>obstacles.push({x,z,r,high})
 function frame(x,z,rot=0,y=height(x,z)){
  const c=cos(rot),s=sin(rot)
  function part(u,h,v,w,b,d,color,rx=0,rz=0,geo=box,mat=solid){
   add(geo,mat,x+u*c+v*s,y+h,z-u*s+v*c,w,b,d,color,rot,rx,rz)
  }
  part.block=(u,v,r,high)=>block(x+u*c+v*s,z-u*s+v*c,r,high)
  return part
 }
 function banner(o,x,y,z,color){
  o(x,y,z,.09,4,.09,timber)
  o(x,y+1.85,z,1.42,.09,.09,timber)
  o(x,y+.9,z,1.18,1.8,.065,color)
  o(x,y+.93,z+.055,.52,.52,.04,0xd7b876,0,.785)
  o(x,y+.93,z+.085,.28,.28,.04,color,0,.785)
 }
 function house(x,z,rot,walls){
  const o=frame(x,z,rot)
  for(const a of [-1,1])for(const b of [-1,1])o.block(a*1.35,b*1.4,1.72)
  o(0,.15,0,5.75,.95,6.12,stone)
  o(0,1.82,0,5.52,2.52,5.94,walls)
  for(const k of [-1,1]){
   for(let j=0;j<9;j++){
    o(0,.7+j*.29,3*k,5.66,.25,.135,walls)
    o(2.76*k,.7+j*.29,0,.13,.25,6,walls)
   }
   for(const a of [-1,1]){
    o(2.69*a,1.83,2.97*k,.26,3.05,.26,timber)
    o(1.7*a,1.94,3.08*k,1.06,1.39,.14,timber)
    o(1.7*a,1.94,3.16*k,.76,1.08,.04,0xffbb60,0,0,box,glow)
    o(1.7*a,1.94,3.21*k,.08,1.09,.06,timber)
    o(1.7*a,1.94,3.21*k,.79,.08,.06,timber)
   }
   for(let i=0;i<9;i++){
    o(0,3.15+i*.3,3*k,5.54-i*.59,.31,.16,plank)
   }
   o(0,3.07,k*3.1,5.8,.25,.22,timber)
   o(0,4.35,k*3.15,.22,2.73,.19,timber)
   for(const s of [-1,1]){
    o(s*1.14,3.66,k*3.16,1.64,.15,.15,timber,0,-s*.7)
    o(s*.68,2.6,k*3.24,1.48,.21,.21,timber,0,-s*.3)
   }
   o(0,4.38,k*3.23,.85,.85,.14,timber,0,PI/4)
   o(0,4.38,k*3.31,.51,.51,.16,walls,0,PI/4)
   o(1.62*k,4.2,0,4.57,.29,7.36,roof,0,-k*.753)
   for(let i=0;i<14;i++){
    o(1.62*k,4.34,-3.45+i*.53,4.64,.18,.49,i%3?roof:0x5e4433,0,-k*.753)
   }
   for(const j of [-1,1])o(1.62*k,4.37,3.65*j,5,.31,.18,timber,0,-k*.753)
  }
  o(0,5.94,0,.33,.32,8.35,plank)
  o(0,1.25,3.1,1.39,2.39,.26,timber)
  o(0,1.2,3.24,1.06,2.24,.08,plank)
  o(0,.1,3.33,1.68,.22,.48,stone)
  o(.33,1.23,3.34,.08,.08,.08,0xb18a49,0,0,rock)
  for(const y of [.51,1.85])o(0,y,3.31,1.09,.12,.08,0x443938)
  for(let i=0;i<3;i++)o(-1.6,4.88+i*.51,-1.62,.92,.49,.82,stone)
  o(-1.6,6.17,-1.62,1.07,.27,.95,0x635c55)
 }
 house(16,-49,PI/2,0x976f48);house(40,-48,-PI/2,0x997857)
 house(22,-60,0,0xa27956);house(33,-60,0,0xb0926b)
 house(41,-37,-2.27,0x967153)
 // Stone paving is flush with the ground. Worn gaps show the original soil.
 const colors=[0x8c8170,0x8b8576,0x777368,0x9a8f7a,0x7d786d]
 function paving(x,z,radius,ruin){
  for(let i=0;i<radius;i++){
   const r=.42+i*.82, count=Math.round(tau*r/.84)
   for(let j=0;j<count;j++){
    const a=tau*(j+.5*(i%2))/count
    const seed=(i*41+j*97+i*j*79)%173
    if(seed>(ruin?164:107)&&i>2)continue
    const o=frame(x+sin(a)*r,z+cos(a)*r,a)
    o(0,-.074+(seed%5)*.005,0,tau*(r-.26)/count,.19,.775,colors[seed%5])
    if(ruin&&[2,5,9].includes(i)){
     o(0,.037,0,tau*r/count,.019,.095,0x9d8b63)
     if(!(j%4))o(0,.052,0,.235,.024,.235,0x80b9ae,0,.785,box,glow)
    }
   }
  }
 }
 paving(28,-48,8,false)
 paving(-35,-90,12,true)
 // Two stone gateposts along the village's southern approach.
 for(const side of [-1,1]){
  const gate=frame(28+side*7.5,-37)
  gate.block(0,0,1.13)
  for(let i=0;i<11;i++)gate(0,i*.45,0,2,.43,2,i%2?stone:0x7d786e)
  gate(0,4.85,0,2.3,.32,2.3,timber)
  for(let i=0;i<5;i++){
   gate(-1+i*.5,5.14,0,.48,.31,2,plank)
  }
  for(const i of [-1,1])gate(i*.76,5.92,0,2.06,.22,3,timber,0,-i*.7)
  banner(gate,0,2,1.06,0x35455d)
 }
 // Market stalls facing the square, accessible from the centre.
 for(const k of [-1,1]){
  const o=frame(28+9.35*k,-42.5,-k*PI/2)
  for(const a of [-1,1])for(const b of [-1,1])o(a*1.71,1.27,b*.96,.12,2.6,.12,timber)
  for(let j=0;j<8;j++)o(-1.77+j*.5,2.59,0,.5,.13,2.59,j%2?0xbba075:0x954730,.16)
  o(0,.99,.47,3.65,.21,1,plank)
  for(let i=-1;i<=1;i++){
   o.block(i*1.21,.43,.64,1.3)
   o(i*1.21,.41,.42,1.05,.91,.93,timber)
   o(i*1.21,1.19,.47,.86,.27,.74,plank)
   for(let j=0;j<8;j++)o(i*1.21+rand(-.34,.34),1.37,rand(.24,.74),.13,.14,.12,
    k===1?0x99a3b0:i?0xa73c24:0xbca34f,.13,.32,rock)
  }
 }
 // Outlaw tents and pennants, leaving space for the bandits' patrol.
 for(const [x,z,r] of [[58,22,1.91],[69,27,-2.82],[72,16,-1.15],[61,12,.46]]){
  const o=frame(x,z,r)
  for(const s of [-1,1]){
   o(s*.82,1.11,0,3.02,.09,4.32,0x81634b,0,-s*.95)
   o(0,1.24,s*2,.17,2.72,.17,timber)
   o.block(0,s*.97,1.52,2.7)
  }
  o(0,2.35,0,.15,.15,4.85,timber)
  o(0,1,-1.9,1.84,1.63,.18,0x674534)
  banner(o,2,1.85,1.6,0x842f21)
 }
 // Ring of inscribed, weathered pillars and the broken lintels between them.
 for(let i=0;i<18;i++){
  const a=i*tau/18, x=-35+11.5*sin(a),z=-90+11.5*cos(a)
  const o=frame(x,z,a)
  const n=i%5===0?2:i%3===0?5:7
  o.block(0,0,1.16,9)
  o(0,.3,0,2.42,.7,2.42,stone)
  for(let j=0;j<n;j++){
   const h=1+j*.83
   o(0,h,0,1.65,.834,1.65,j%2?0x716f64:0x8c8674)
   if(j===2||j===5)o(0,h,0,1.83,.24,1.83,0x5e5b50)
   if(j===3){
    o(0,h,-.84,.87,.87,.12,0x4c4945,0,PI/4)
    o(0,h,-.91,.73,.73,.1,0xc0ad76,0,PI/4)
    o(0,h,-.98,.52,.52,.1,0x4c4945,0,PI/4)
    o(0,h,-1.05,.29,.45,.17,0x91cece,0,0,gem,glow)
    for(let k of [-1,1])o(k*.62,h-.42,-.83,.097,3.75,.15,0x524f49)
   }
  }
  if(n===7){
   o(0,6.65,0,2.15,.54,2.15,stone)
   if((i+1)%5&&(i+1)%3)o(1.9,7.31,-.32,4.32,.81,1.88,stone)
  }
 }
 function arch(x,z,size){
  const o=frame(x,z)
  for(const k of [-1,1]){
   o.block(k*size,0,.78*size/3,10)
   for(let i=0;i<5;i++)o(k*size,(i+.47)*size*.3,0,size*.38,size*.302,size*.51,i%2?stone:0x7d8074)
   for(let j of [-1,1])o(k*size+j*size*.14,size*.75,size*.26,.13,size*1.4,.15,0x655f56)
   o(k*size,size*.73,size*.26,.59,.59,.16,0x4b4842,0,PI/4)
   o(k*size,size*.73,size*.275,.39,.39,.17,0x98855e,0,PI/4)
   o(k*size,size*.73,size*.3,.19,.31,.16,0x84b9b9,0,0,gem,glow)
   o(k*size,.25,0,size*.53,.82,size*.66,stone)
   o(k*size,1.5*size,0,size*.58,.55,size*.65,stone)
  }
  for(let i=0;i<15;i++){
   const a=(i+.5)*PI/15
   o(size*cos(a),size*(1.5+sin(a)),0,size*.41,size*.206,size*.48,i%2?stone:0x736e60,0,a)
   o(size*cos(a),size*(1.5+sin(a)),size*.25,.24,.24,.13,0x87bbb5,0,a+.8,box,glow)
  }
  o(0,size*2.52,0,size*.26,size*.38,size*.37,0x81d0d2,0,0,gem,glow)
 }
 arch(-35,-99,7)
 arch(-.7,-23,3.4)
 // A traversable cavern with a high ceiling, open toward the south.
 const cavern=frame(-90,40)
 for(let i=0;i<24;i++){
  const a=.87+i*(tau-1.74)/23,u=8*sin(a),v=9*cos(a)
  cavern.block(u,v,2.18,7)
  cavern(u,1.7,v,rand(2.7,3.23),rand(4.6,6),2.71,0x5d5a51,rand(0,1),.3,rock)
 }
 cavern(0,8,-.4,11.3,3.45,11.63,0x55534d,0,0,rock)
 for(let i=0;i<19;i++){
  cavern(rand(-6,6),rand(8.9,10.5),rand(-6,3),rand(3,5),rand(2.1,6.3),rand(3,5),
    0x726f61,rand(0,1),rand(-.4,.4),rock)
 }
 for(const s of [-1,1])for(let i=0;i<9;i++){
  cavern(s*5.7,rand(.15,.55),rand(-4.3,2.8),.24,rand(.45,1.11),.26,0x629f9e,.4,s*.4,gem,glow)
 }
}
