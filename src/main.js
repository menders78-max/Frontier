import * as T from 'three'
import {Game,dispose,clock} from './game.js'
import {actor} from './models.js'
import {initial,add,items,factor,profiles,take,pay,craft} from './inventory.js'
import {people} from './inhabitants.js'
import {Sound} from './audio.js'
import {read,store,validate,download,key} from './save.js'
import {icon,btn,small,esc,$,title,help,tabs,inventory,equipment,skillView,crafting,mapView,paintMap,talk,storage,sellPrice,repairCost,hud} from './interface.js'

const screen=$('screen'),view=$('view'),file=$('file'),audio=new Sound()
const defaults={profile:'Ausgewogen',volume:.45,sensitivity:1,detail:'Hoch'}
const options={...defaults,...read(key+'-settings')}
audio.set(options.volume)
const look={body:'m',hair:'#39241d',style:'knot',skin:'#bd875f',cloth:'#425353'}
const colors={hair:['#201b18','#39241d','#8b4930','#c3a16a','#bbb7a9'],skin:['#f3c7a2','#db9d75','#bd875f','#87543a','#543324'],cloth:['#425353','#71423b','#555639','#524639','#333441']}
const select=(id,label,arr,val)=>'<label>'+label+'<select id="'+id+'">'+arr.map(([k,t])=>'<option value="'+k+'" '+(val===k?'selected':'')+'>'+t+'</option>').join('')+'</select></label>'
const profileSelect=()=>select('profile','Überleben',Object.keys(profiles).map(n=>[n,n]),active?g.s.profile:options.profile)
let recapture=false,releasing=false
let renderer,g,mode='title',active=false,first=false,preview,turn=0,last=0,acc=0,dirty=true,lockPending=false
const ui={audio,show,note,save,selection:0,float(p,t){
 const v=p.clone();v.y+=1.9;v.project(g.cam)
 if(v.z>1)return
 const el=document.createElement('span');el.textContent=t;el.style.left=(50+50*v.x)+'%';el.style.top=(50-50*v.y)+'%'
 $('floats').append(el);setTimeout(()=>el.remove(),850)
}}
if(__TEST__)window.test={ui,get g(){return g},get mode(){return mode},get renderer(){return renderer},start,act}
function note(t,seconds=3){
 const n=document.createElement('div')
 n.textContent=t;$('notes').append(n);if($('notes').children.length>4)$('notes').firstChild.remove()
 setTimeout(()=>n.remove(),seconds*1000)
}
function save(loud=true){
 if(!active)return
 const ok=store(g.snapshot())
 if(loud||!ok)note(ok?'Spiel lokal gespeichert':'Speicher nicht verfügbar · bitte exportieren')
}
function graphics(){
 if(!renderer){
  renderer=new T.WebGLRenderer({canvas:view,alpha:true,antialias:true,powerPreference:'high-performance'})
  renderer.shadowMap.type=T.PCFShadowMap
 }
 renderer.shadowMap.enabled=options.detail!=='Niedrig'
 renderer.setPixelRatio(options.detail==='Niedrig'?.7:Math.min(devicePixelRatio,options.detail==='Hoch'?1.5:1))
 renderer.setSize(innerWidth,innerHeight,false);dirty=true
}
function refreshPreview(){
 if(!preview){
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(33,1,.05,30)
  scene.add(new T.HemisphereLight(0xffefd6,0x948579,1.8))
  for(const [x,y,z,c] of [[3,5,4,0xffddb5],[-3,3,-2,0xfde5c3]]){
   const l=new T.DirectionalLight(c,3);l.position.set(x,y,z);scene.add(l)
  }
  preview={scene,camera}
 }
 if(preview.model){preview.scene.remove(preview.model);dispose(preview.model)}
 preview.model=actor('player',look);preview.scene.add(preview.model)
}
function createPage(){
 const swatches=(id,name)=>'<div class="swatch"><span>'+name+'</span>'+colors[id].map((c,j)=>'<button data-act="color:'+id+':'+c+'" aria-label="'+name+' '+(j+1)+'" style="background:'+c+'" class="'+(look[id]===c?'picked':'')+'"></button>').join('')+'</div>'
 return '<section class="panel creation"><h2>Deine Figur</h2><label>Name<input id="name" maxlength="24" autocomplete="off" value="Runa"></label>'+
 select('body','Körper',[['m','Kräftig'],['f','Schlank']],look.body)+select('style','Frisur',[['short','Kurz'],['long','Lang'],['knot','Haarknoten'],['bald','Kahl']],look.style)+swatches('hair','Haarfarbe')+swatches('skin','Hautton')+swatches('cloth','Tunika')+profileSelect()+
 (read()?'<small>Ein neuer Anfang ersetzt deinen lokalen Spielstand.</small>':'')+btn('begin','Reise beginnen','Compass','prime')+btn('back','Zurück','ArrowLeft')+'</section><div class="rotate">'+small('left','Links drehen','ChevronLeft')+small('right','Rechts drehen','ChevronRight')+'</div>'
}
function optionsPage(){
 const range=(k,t,min,max)=>'<label>'+t+'<input type="range" min="'+min+'" max="'+max+'" step=".05" id="'+k+'" value="'+options[k]+'"></label>'
 return profileSelect()+select('detail','Grafik',['Hoch','Mittel','Niedrig'].map(t=>[t,t]),options.detail)+range('sensitivity','Maus',.2,2.4)+range('volume','Lautstärke',0,1)+'<p>Das Profil verändert Hunger, Durst und erlittenen Schaden. Niedrige Grafik reduziert die Auflösung und deaktiviert Schatten.</p>'+btn('back','Zurück','ArrowLeft','prime')
}
function savesPage(){
 const s=read()
 return (s?'<article>'+icon('Save',26)+'<div><strong>'+esc(s.name)+'</strong><small>'+clock(s.hour)+' · '+Math.floor(s.time/60)+' Minuten</small></div>'+btn('load','Laden')+'</article>':'<p>Noch kein lokaler Spielstand. Wähle eine exportierte JSON-Datei oder beginne ein neues Spiel.</p>')+
 (active?btn('save','Lokal speichern','Save'):'')+btn('import','Spielstand importieren','Upload')+(s||active?btn('export',active?'Aktuelles Spiel exportieren':'Spielstand exportieren','Download'):'')+btn('back','Zurück','ArrowLeft')
}
function panel(t,body,wide=false){
 return '<section class="panel '+(wide?'wide':'')+'"><header><h2>'+t+'</h2>'+small('back','Schließen','X')+'</header><div class="inside">'+body+'</div></section>'
}
function page(){
 const s=g?.s
 if(tabs[mode]){
  let body
  switch(mode){
   case 'bag':body=inventory(ui);break
   case 'character':body=equipment(s);break
   case 'skills':body=skillView(s);break
   case 'craft':body=crafting(g,false);break
   case 'build':body=crafting(g,true);break
   case 'map':body=mapView(g);break
  }
  return panel('<nav>'+Object.entries(tabs).map(([m,[t,i,k]])=>btn(m,t+' <kbd>'+k+'</kbd>',i,m===mode?'active':'')).join('')+'</nav>',body,true)
 }
 switch(mode){
  case 'title':return title(read(),options.volume)
  case 'new':return createPage()
  case 'loading':return '<div class="loading">'+icon('Compass',44)+'<h2>Das Grenzland erwacht …</h2></div>'
  case 'settings':return panel('Einstellungen',optionsPage())
  case 'help':return panel('Steuerung',help(first),true)
  case 'saves':return panel('Spielstände',savesPage())
  case 'talk':return panel(people[ui.npc].name+' · '+people[ui.npc].role,talk(ui),true)
  case 'chest':return panel('Lagertruhe',storage(ui),true)
  case 'dead':return '<section class="panel"><h2>Gefallen</h2><p>Deine Ausrüstung bleibt erhalten.</p>'+btn('respawn',s.bed?'Am Schlafplatz erwachen':'Am Wanderpfad erwachen','Heart','prime')+'</section>'
  case 'pause':return panel('Pause',btn('resume','Weiterspielen','Play','prime')+btn('save','Spiel speichern','Save')+btn('saves','Spielstände','FolderOpen')+btn('help','Steuerung','BookOpen')+btn('settings','Einstellungen','Settings')+btn('quit','Speichern & Hauptmenü','Compass'))
 }
 return ''
}
function refresh(retain=true){
 const top=retain?screen.querySelector('.inside')?.scrollTop:0
 screen.innerHTML=page()
 if(top)screen.querySelector('.inside').scrollTop=top
 if(mode==='map')paintMap(g)
}
function show(next){
 const prev=mode;mode=next
 if(next==='new'){
  try{graphics();turn=.25;refreshPreview()}catch(e){console.error(e);mode=next='title';note('WebGL 2 erforderlich. Bitte Hardwarebeschleunigung aktivieren.',8)}
 }
 recapture=false
 if(next!=='play'){
  if(prev==='play'){g.resetInput();g.cancel()}
  releaseMouse()
 }else{
  first=false;last=performance.now();acc=1
  lock()
 }
 document.body.dataset.page=next
 document.body.classList.toggle('ingame',active)
 $('hud').hidden=next!=='play'
 if(next==='bag')ui.selection=0
 refresh(false);dirty=true
}
// A voluntary unlock may finish after a menu has already closed again.
function releaseMouse(){
 if(document.pointerLockElement&&!releasing){releasing=true;document.exitPointerLock()}
}
function lock(){
 if(document.pointerLockElement||lockPending||releasing)return
 lockPending=true
 try{
  view.requestPointerLock()?.catch(()=>{lockPending=false})
 }catch{lockPending=false}
 setTimeout(()=>lockPending=false,600)
}
async function start(s,isNew=false){
 show('loading')
 await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
 try{
  graphics()
  if(!g)g=ui.g=new Game(renderer,ui)
  g.load(s);active=true;g.render()
  first=isNew
  if(isNew)save(false)
  show(s.hp<=0?'dead':isNew?'help':'pause')
 }catch(e){console.error(e);active=false;show('title');note('Welt konnte nicht geladen werden · '+e.message,8)}
}
function back(){
 if(['loading','title','dead'].includes(mode))return
 if(mode==='play'&&g.buildType){g.cancel();return}
 if(!active)return show('title')
 if(mode==='play')return show('pause')
 show(!first&&['settings','help','saves'].includes(mode)?'pause':'play')
}
function act(command){
 const [id,k,c]=command.split(':'),s=g?.s,bag=s?.bag,i=bag?.[ui.selection]
 if(tabs[id]||['new','settings','help','saves'].includes(id))return show(id)
 switch(id){
  case 'back':return back()
  case 'sound':options.volume=options.volume?0:.45;audio.set(options.volume);store(options,key+'-settings');audio.play('event');break
  case 'full':(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>note('Vollbild ist hier nicht verfügbar.'));return
  case 'left':turn-=.52;return
  case 'right':turn+=.52;return
  case 'color':look[k]=c;screen.querySelectorAll('[data-act^="color:'+k+':"]').forEach(b=>b.classList.toggle('picked',b.dataset.act===command));refreshPreview();return
  case 'begin':return start(initial($('name').value.trim()||'Runa',{...look},options.profile),true)
  case 'resume':return show('play')
  case 'quit':save(false);active=false;show('title');return
  case 'respawn':g.respawn();return show('play')
  case 'save':save();break
  case 'load':try{return start(validate(read()))}catch(e){note('Spielstand ist nicht lesbar.');return}
  case 'import':file.value='';file.click();return
  case 'export':download(active?g.snapshot():read());return
  case 'select':ui.selection=+k;break
  case 'use':g.consume(i);ui.selection=Math.min(ui.selection,bag.length-1);break
  case 'repair':if(pay(bag,repairCost(i))){i.dur=i.max;g.xp(5,6);ui.selection=bag.indexOf(i)}break
  case 'upgrade':if(pay(bag,{relic:1})){i.q=Math.min(100,i.q+25);i.max=i.dur=Math.round(items[i.id].dur*factor(i.q));g.xp(5,20);ui.selection=bag.indexOf(i)}break
  case 'make':{
   const d=items[k]
   if(d.station&&!g.nearStation(d.station))return
   if(craft(s,k)){g.xp(5,15);note(d.name+' hergestellt');audio.play('gather')}
   break
  }
  case 'part':g.cancel();g.buildType=k;return show('play')
  case 'pin':{const {x,z}=g.place(k);s.pin={x,z};break}
  case 'unpin':s.pin=null;break
  case 'quest':{
   const npc=people[ui.npc]
   if(!s.quests[ui.npc])s.quests[ui.npc]=1
   else if(s.quests[ui.npc]===1&&pay(bag,{[npc.want]:npc.amount})){
    s.coins+=25;s.quests[ui.npc]=2;note('Auftrag erfüllt · +25 Silber');audio.play('event')
   }break
  }
  case 'buy':if(s.coins>=items[k].price){s.coins-=items[k].price;add(bag,k,1,65)}break
  case 'sell':{const a=bag[k];if(!a.equipped&&take(bag,a))s.coins+=sellPrice(a);break}
  case 'in':case 'out':{
   const [src,dest]=id==='in'?[bag,ui.chest.storage]:[ui.chest.storage,bag]
   const a=src[k];if(a.equipped)return
   add(dest,a.id,a.n,a.q,a.dur);src.splice(+k,1);break
  }
 }
 refresh()
}
screen.onclick=e=>{
 const b=e.target.closest('button')
 if(b){audio.start();audio.play('click');act(b.dataset.act)}
 else if(e.target.id==='ground'){
  const r=e.target.getBoundingClientRect()
  g.s.pin={x:270*(e.clientX-r.left)/r.width-135,z:270*(e.clientY-r.top)/r.height-135}
  refresh()
 }
}
screen.oninput=e=>{
 const {id,value}=e.target
 if(['body','style'].includes(id)){look[id]=value;refreshPreview()}
 if(id==='slot'&&value!==''){
  const a=g.s.slots,index=+value,t=g.s.bag[ui.selection].id,old=a.indexOf(t)
  if(old>=0)a[old]=a[index];a[index]=t;refresh()
 }
 if(Object.hasOwn(defaults,id)){
  options[id]=['volume','sensitivity'].includes(id)?+value:value
  if(id==='profile'&&active)g.s.profile=value
  if(id==='volume')audio.set(+value)
  if(id==='detail'&&renderer)graphics()
  store(options,key+'-settings')
 }
}
file.onchange=async()=>{
 const f=file.files[0];if(!f)return
 try{
  if(f.size>5000000)throw Error()
  const s=validate(JSON.parse(await f.text()))
  await start(s);if(active)save()
 }catch{note('Import fehlgeschlagen · Passende Frontier-Datei wählen.',5)}
}
document.onfullscreenchange=()=>{if(mode==='title')refresh()}
document.onpointerlockchange=()=>{
 lockPending=false
 if(document.pointerLockElement){
  if(mode!=='play')releaseMouse()
  return
 }
 if(releasing){
  releasing=false
  if(mode==='play')lock()
  return
 }
 if(mode==='play'&&!__TEST__){
  if(g.buildType){g.cancel();g.resetInput();recapture=true;note('Bauen beendet · Klicken zum Steuern',8);return}
  show('pause')
 }
}
document.onpointerlockerror=()=>lockPending=false
window.onresize=()=>{if(renderer)graphics()}
window.onblur=()=>{if(mode==='play'&&!__TEST__)show('pause')}
window.onpagehide=()=>save(false)
window.onkeydown=e=>{
 const key=e.code
 if(key==='Escape'&&!e.repeat){back();return}
 if(!active||first||['dead','loading'].includes(mode)||e.target.matches('input,select'))return
 const target={Tab:'craft',KeyB:'build',KeyM:'map',KeyC:'character',KeyK:'skills',KeyI:'bag'}[key]
 if(target&&(mode==='play'||tabs[mode])){
  e.preventDefault();if(!e.repeat){g.cancel();show(mode===target?'play':target)}return
 }
 if(mode!=='play')return
 if(e.ctrlKey||['Space','ControlLeft','ControlRight'].includes(key))e.preventDefault()
 g.keys.add(key)
 if(e.repeat)return
 if(key==='Space')g.leap()
 if(key.startsWith('Control'))g.dodge()
 if(key==='KeyE'&&!g.buildType)g.interact()
 if(key==='KeyX')g.dismantle()
 if(key==='KeyR'&&g.buildType)g.build.rotate()
 if(/^Digit[1-8]$/.test(key))g.quick(+key[5]-1)
}
window.onkeyup=e=>g?.keys.delete(e.code)
view.oncontextmenu=e=>e.preventDefault()
view.onmousedown=e=>{
 if(mode!=='play')return
 audio.start();lock()
 if(recapture){recapture=false;return}
 if(e.button===0){g.left=true;g.held=0}
 if(e.button===2)g.right=true
}
window.onmouseup=e=>{
 if(mode!=='play')return
 if(e.button===0&&g.left){g.left=false;g.strike(g.held>.4);g.held=0}
 if(e.button===2)g.right=false
}
document.onmousemove=e=>{
 if(mode!=='play'||recapture)return
 const k=.0024*options.sensitivity*(g.aim?.58:1)
 g.s.yaw+=e.movementX*k;g.s.pitch=T.MathUtils.clamp(g.s.pitch+e.movementY*k,-.6,1.15)
}
view.onwheel=e=>{if(mode==='play')g.distance=T.MathUtils.clamp(g.distance+Math.sign(e.deltaY)*.45,1.7,7)}
function frame(now){
 requestAnimationFrame(frame)
 const dt=Math.max(0,Math.min(.1,(now-last)/1000));last=now
 if(mode==='new'){
  const {scene,camera,model}=preview
  camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()
  camera.position.set(0,1.16,4.65);camera.lookAt(0,.94,0)
  model.position.x=innerWidth/innerHeight*.55
  model.rotation.y=Math.PI+turn;model.userData.pose(now*.001,0,0,false,0)
  renderer.render(scene,camera)
 }else if(active&&mode==='play'){
  let t=dt
  while(t>0){const step=Math.min(t,.03333);g.update(step);t-=step}
  audio.ambient(g.s);g.render()
  if((acc+=dt)>.1){$('hud').innerHTML=hud(g);acc=0}
  if(g.s.hp<=0)show('dead')
 }else if(active&&dirty){g.camera();g.render();dirty=false}
}
show('title')
requestAnimationFrame(frame)
