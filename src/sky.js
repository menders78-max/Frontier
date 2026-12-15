import * as T from 'three'

// The dome is infinitely distant. Reconstruct the colour of the horizon in
// linear space so fog, weather transitions and the water share one palette.
const domeVertex=`
 varying vec3 direction;
 void main(){
  direction=position;
  gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*direction,1.)).xyww;
 }
`
const noise=`
 float hash(vec2 p){
  vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
 }
 float value(vec2 p){
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
   mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
 }
`
const domeFragment=`
 uniform vec3 lightDir, horizon, zenith;
 uniform float day, storm, elapsed;
 varying vec3 direction;
 ${noise}
 void main(){
  vec3 ray=normalize(direction);
  float glare=max(dot(ray,lightDir),0.);
  float elevation=clamp(ray.y,0.,1.);
  vec3 c=mix(horizon,zenith,pow(elevation,.48));
  vec3 warm=vec3(1.,.72,.4);
  c+=(1.-storm)*day*warm*(.22*pow(glare,4.)+pow(glare,64.)*.9+9.*pow(glare,2900.));
  vec2 sky=ray.xz/(elevation+.15);
  c+=vec3(.86,.95,1.)*step(.998,hash(floor(sky*220.)))*(1.-day)*elevation;
  vec2 uv=sky*1.35+vec2(elapsed*.008,elapsed*.002);
  float clouds=0.,amp=.54;
  for(int i=0;i<5;i++){
   clouds+=amp*value(uv);
   uv=mat2(1.7,-1.15,1.15,1.7)*uv+.71;
   amp*=.49;
  }
  float cover=smoothstep(.35,.68,clouds+.35*storm)*smoothstep(.0,.25,elevation);
  vec3 fluffy=mix(vec3(.023,.037,.061),mix(vec3(1.,.92,.81),vec3(.38,.41,.45),smoothstep(.55,.8,clouds)),day);
  c=mix(c,fluffy*(1.-storm*.64),cover*.87);
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }
`
function lake(scene,uniforms){
 const water=new T.Mesh(new T.PlaneGeometry(61,49).rotateX(-Math.PI*.5),
  new T.ShaderMaterial({
   transparent:true,uniforms,
   vertexShader:`
    varying vec3 point;
    void main(){
     point=(modelMatrix*vec4(position,1.)).xyz;
     gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
    }`,
   fragmentShader:`
    varying vec3 point;
    uniform vec3 lightDir,horizon;
    uniform float day, elapsed;
    ${noise}
    void main(){
     vec2 uv=point.xz*vec2(.8,2.);
     float ripple=value(uv+elapsed*.45)+.39*value(uv*3.1-elapsed*.31);
     vec3 normal=normalize(vec3(dFdx(ripple)*.48,1.,ripple*.16-.11));
     vec3 view=normalize(cameraPosition-point);
     float fresnel=pow(1.-clamp(dot(view,normal),0.,1.),3.);
     float sparkle=pow(max(0.,dot(reflect(-view,normal),lightDir)),180.);
     vec3 c=mix(vec3(.023,.107,.116)*(.26+day),horizon,.03+fresnel*.87);
     c+=vec3(1.,.93,.74)*sparkle*day*1.7+ripple*.017;
     gl_FragColor=vec4(c,.74+fresnel*.26);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`
  }))
 water.position.set(35,0,45)
 scene.add(water)
}
export function skyCycle(scene,random){
 const sun=new T.DirectionalLight(0xffe6bf,3.8)
 sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-32,right:32,top:32,bottom:-32,near:1,far:170})
 sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.mapSize.set(2048,2048)
 sun.shadow.bias=-.00015;sun.shadow.normalBias=.035
 const ambient=new T.HemisphereLight(0xffeddb,0x92755a,1.8)
 scene.add(sun,sun.target,ambient)
 scene.fog=new T.FogExp2(0xe5dac5,.005)
 const uniforms={
  lightDir:{value:new T.Vector3()},day:{value:1},storm:{value:0},elapsed:{value:0},
  horizon:{value:scene.fog.color},zenith:{value:new T.Color()}
 }
 const sky=new T.Mesh(new T.SphereGeometry(1,36,24),new T.ShaderMaterial({
  uniforms,vertexShader:domeVertex,fragmentShader:domeFragment,
  side:T.BackSide,depthWrite:false
 }))
 sky.frustumCulled=false;sky.renderOrder=10;scene.add(sky)
 lake(scene,uniforms)
 const rainGeo=new T.BufferGeometry(),lines=new Float32Array(850*6)
 for(let i=0;i<lines.length;i+=6){
  lines[i]=random()*30-15;lines[i+1]=random()*19-4;lines[i+2]=random()*30-15
  lines[i+3]=lines[i]+.07;lines[i+4]=lines[i+1]+.58;lines[i+5]=lines[i+2]
 }
 const buffer=new T.BufferAttribute(lines,3)
 rainGeo.setAttribute('position',buffer)
 const rain=new T.LineSegments(rainGeo,new T.LineBasicMaterial({color:0xbacaca,opacity:.35,transparent:true,depthWrite:false}))
 scene.add(rain)
 const C=hex=>new T.Color(hex), horizon=C(0xf0dfc8), noon=C(0xc8d7e3),grey=C(0x89999f)
 const blue=C(0x325c84),night=C(0x091328),dusk=C(0x263855),stormy=C(0x415767)
 const moon=C(0x94bae6),daylight=C(0xffedcf),gold=C(0xffbd78),skyLight=C(0xfff6ea)
 const clamp=n=>Math.min(1,Math.max(0,n))
 return function update(dt,player,hour,weather,elapsed){
  const angle=(hour-6)*Math.PI/12, elev=Math.sin(angle)
  const day=clamp((elev+.18)*3.2),warm=clamp((.88-elev)*1.25)
  const storm=weather==='rain'?1:weather==='fog'?.67:0
  const sunDir=uniforms.lightDir.value
  sunDir.set(Math.cos(angle)*.76,Math.max(.16,elev),-.62).normalize()
  uniforms.elapsed.value=elapsed;uniforms.storm.value=storm;uniforms.day.value=day
  uniforms.zenith.value.copy(blue).lerp(stormy,storm).lerp(night,1-day)
  scene.fog.color.copy(noon).lerp(horizon,warm).lerp(grey,storm).lerp(dusk,1-day)
  scene.fog.density=weather==='fog'?.027:weather==='rain'?.013:.0047
  sun.position.copy(player).addScaledVector(sunDir,77)
  sun.target.position.copy(player)
  sun.color.copy(daylight).lerp(gold,warm).lerp(moon,1-day)
  sun.intensity=(.55+day*3.05)*(1-storm*.78)
  ambient.color.copy(skyLight).lerp(moon,1-day)
  ambient.intensity=.86+day*(.92+storm*.36)
  rain.visible=weather==='rain'
  if(rain.visible){
   rain.position.copy(player)
   for(let i=1;i<lines.length;i+=6){
    lines[i]-=dt*18
    if(lines[i]<-4)lines[i]+=19
    lines[i+3]=lines[i]+.58
   }
   buffer.needsUpdate=true
  }
 }
}
