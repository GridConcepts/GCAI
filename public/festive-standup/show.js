const $=s=>document.querySelector(s);
const main=$('#show'),topics=[...document.querySelectorAll('[data-topic]')];
const still=matchMedia('(prefers-reduced-motion: reduce)');
const compact=matchMedia('(max-aspect-ratio:11/10)');
const voice=new Audio(),laugh=new Audio();
const names=['Swing','Shuffle','Robot','Wave','Bounce'];
const takes=new Map();
let sound=true,touring=false,dancing=false,speaking=false,current=-1,finale=false;
let topic='wish',track=0,step=0,token=0,waitTimer,request=0,last=0;
const welcome={
 wish:'Tap a teammate for a wish. Yes, both Igors are real.',
 year:'Tap a teammate for the very unofficial review of 2026.',
 ai:'Tap a human for a completely unbiased take on AI.'
};
const jumpAt=Array(8).fill(-10000);
ensemble.defs();
const players=cast.map((p,i)=>{
 const b=document.createElement('button');
 b.className='performer';
 b.setAttribute('aria-label',p.name+', '+p.role);
 b.innerHTML=ensemble.puppet(p)+'<span class="identity"><span class="who"></span><span class="job"></span></span>';
 b.querySelector('.who').textContent=p.short;b.querySelector('.job').textContent=p.role;
 b.addEventListener('click',()=>{
   if(current===i&&speaking){cheer(i);return}
   if(touring)endTour();
   if(finale)reset();
   speak(i);
 });
 $('#cast').append(b);
 return {el:b,pose:ensemble.bind(b,p,i),face:ensemble.bindFace(b,p.id)};
});

// Decorative stage rigging and a sparse field of floating gold foil.
function decorate(){
 const w=main.clientWidth,h=main.clientHeight,small=compact.matches;
 $('#party span').textContent=small?(dancing?'Stop':'Dance'):(dancing?'Stop dancing':'Dance party');
 $('#tour span').textContent=small?(touring?'Stop show':'Play all'):(touring?'Stop the show':'Play the show');
 const garland=$('#festoon');
 const d=small?w*.23:w*.284,v=small?h*.067:h*.136;
 let html='';
 for(const right of [0,1]){
  html+='<g transform="translate('+(right?w:0)+' 0) scale('+(right?-1:1)+' 1)">';
  for(let j=0;j<2;j++){
    const x1=-.025*w,y1=j?v*.93:v*.28,x2=d*(j?1.1:.76),y2=-v*.15;
    const xMid=d*.56,yMid=v*(j?1.48:1.12);
    html+='<path fill="none" d="M'+x1+' '+y1+' Q'+xMid+' '+yMid+' '+x2+' '+y2+'" stroke="#2c1d17" stroke-width="2"/>';
    const count=small?6:j?13:10;
    for(let k=1;k<count;k++){
      const t=k/count,u=1-t,x=x1*u*u+2*t*u*xMid+t*t*x2,y=y1*u*u+2*t*u*yMid+t*t*y2;
      const size=small?.68:Math.min(1.35,w/1350);
      html+='<g transform="translate('+x+' '+y+') rotate('+(t*24-11)+') scale('+size+')"><path d="M0 0v7" stroke="#765129" stroke-width="5"/><ellipse class="bulb" cy="11" rx="4.5" ry="6.5"/></g>';
    }
  }
  html+='</g>';
 }
 garland.innerHTML=html;
 if(!$('#glints').firstChild){
  let seed=413;
  const r=()=> (seed=seed*16807%2147483647)/2147483647;
  for(let i=0;i<90;i++){
   const dot=document.createElement('i'),x=r()*100,y=r()*66;
   if(x>22&&x<78&&y<39)continue;
   if(i%5===1)dot.className='spark';
   dot.style.cssText='left:'+x+'%;top:'+y+'%;width:'+(dot.className?6+r()*12:1+r()*2.4)+'px;animation-delay:'+(-r()*4)+'s;animation-duration:'+(1.5+r()*3.5)+'s';
   $('#glints').append(dot);
  }
 }
 if(current>=0)spotlight(current);
}
function spotlight(i){
 players.forEach(({el},j)=>el.classList.toggle('active',i===j));
 const r=players[i].el.getBoundingClientRect();
 $('#spot').style.left=r.left+r.width/2+'px';
 $('#spot').style.setProperty('--spot-base',(compact.matches&&i<4?53.5:compact.matches?78:75)+'%');
}
function confetti(){
 if(still.matches)return;
 const holder=$('#confetti');holder.replaceChildren();
 const colors=['#f6c067','#ffe6a1','#cb5246','#72c7b1','#fff9db'];
 for(let i=0;i<65;i++){
   const flake=document.createElement('i');holder.append(flake);
   flake.style.cssText='left:'+Math.random()*100+'%;background:'+colors[i%5];
   const drift=Math.round(Math.random()*150-75);
   const a=flake.animate([{transform:'translateY(0) rotate(0)'},{opacity:.92,offset:.69},{transform:'translate('+drift+'px,105svh) rotate(480deg) rotateY(640deg)',opacity:0}],{duration:2600+Math.random()*1700,delay:Math.random()*650});
   a.onfinish=()=>flake.remove();
 }
}

// Drive expressions from playback time, independently of music, volume and frame rate.
let narration='',cheering='',cheeringIndex=-1;
function sample(track,key){
 if(!key||still.matches||track.paused||track.ended||track.readyState<2)return null;
 const frames=speechFrames[key],time=(track.currentTime+.033)*40;
 if(!frames||time>=frames.length-1)return null;
 const i=Math.floor(time),mix=time-i,a=frames.charCodeAt(i),b=frames.charCodeAt(i+1);
 const height=((a>>3)*(1-mix)+(b>>3)*mix)/31;
 const spread=((a&7)*(1-mix)+(b&7)*mix)/7;
 return {height,spread};
}
// Keep the shoes planted while the knees, hips and arms move to the score.
function draw(now){
 request=0;
 let moving=false;
 const time=now*.004;
 if(now-last>32||still.matches){
  last=now;
  const clock=dancing?band.phase():time;
  const speech=speaking&&sample(voice,narration);
  const ho=sample(laugh,cheering);
  players.forEach(({pose,face},i)=>{
   const t=(now-jumpAt[i])/540;
   const jump=t>=0&&t<=1?Math.sin(Math.PI*t):0;
   if(t<1)moving=true;
   const solo=speaking&&current===i;
   const narrator=solo||(finale&&speaking&&cast[i].id===7);
   // One brief blink every few seconds, staggered between performers.
   const phase=narrator&&speech?(voice.currentTime+1.12+i*.19)%3.55:0;
   const lid=Math.max(0,1-Math.abs(phase-3.05)/.106);
   const greeting=ho&&(cheeringIndex===-1||cheeringIndex===i);
   if(greeting){
    const pulse=.70+.30*Math.sin(laugh.currentTime*15-i*.48);
    face(ho.height*pulse,ho.spread*.56,lid);
   }else if(narrator&&speech)face(speech.height,speech.spread,lid);
   else face(0,0);
   if(dancing||solo||t<1.2||players[i].animated){
     pose(still.matches?i:clock,step,dancing&&!still.matches,solo&&!still.matches,still.matches?0:jump);
     players[i].animated=dancing||solo||t<1;
   }
  });
 }else moving=true;
 if(!still.matches&&(moving||speaking||dancing||(!laugh.paused&&!laugh.ended)))request=requestAnimationFrame(draw);
}
function motion(){
 if(!request)request=requestAnimationFrame(draw);
}
still.onchange=()=>{
 if(still.matches){$('#confetti').replaceChildren();clearGag()}
 motion();
};
// A visual punchline follows the matching recording. Cancel it on navigation.
let cues=[];
function clearGag(){
 cues.forEach(clearTimeout);cues=[];
 document.querySelectorAll('.gag').forEach(el=>el.remove());
 players.forEach(p=>p.el.classList.remove('cameo'));
}
function later(fn,ms){cues.push(setTimeout(fn,ms))}
function cueGag(i,take){
 if(still.matches)return;
 const id=cast[i].id;
 if(id===3&&(topic==='wish'||topic==='ai'&&take===0||topic==='year'&&take===1)){
   const other=cast.findIndex(m=>m.id===5);
   later(()=>{
     const a=players[i].el.querySelector('.tool').getBoundingClientRect();
     const b=players[other].el.querySelector('.tool').getBoundingClientRect();
     const scene=main.getBoundingClientRect();
     const letter=document.createElement('div');
     letter.className='gag flying-mail';letter.setAttribute('aria-hidden','true');
     letter.innerHTML='<svg viewBox="0 0 60 42"><rect width="60" height="42" fill="#fff1c6" rx="4"/><path d="M0 40L30 13 60 40" fill="#e3ac5b"/><path d="M1 3L30 26 59 3" fill="#ffe1a0" stroke="#c78a3a"/><circle cx="30" cy="23" r="6" fill="#ca452e"/></svg>';
     main.append(letter);
     letter.style.left=(a.x+a.width/2-scene.x)+'px';letter.style.top=(a.y-scene.y)+'px';
     const x=b.x+b.width/2-a.x-a.width/2,y=b.y-a.y,arc=Math.min(.165*scene.height,x*.55);
     const anim=letter.animate([
       {opacity:0,transform:'rotate(-10deg) scale(.28)'},
       {opacity:1,offset:.12},
       {transform:'translate('+x*.5+'px,'+(y*.5-arc)+'px) rotate(14deg)',offset:.5},
       {opacity:1,offset:.88},
       {opacity:0,transform:'translate('+x+'px,'+y+'px) rotate(-12deg) scale(.55)'}
     ],{duration:1280,easing:'ease-in-out'});
     anim.onfinish=()=>letter.remove();
   },720);
   later(()=>{players[other].el.classList.add('cameo');jumpAt[other]=performance.now();motion()},1790);
   later(()=>players[other].el.classList.remove('cameo'),3100);
 }
 if(id===6&&topic==='wish'&&take===0){
   later(()=>{
     const meter=document.createElement('div');
     meter.className='gag render';meter.setAttribute('aria-hidden','true');
     meter.innerHTML='<i></i><span>99%</span>';
     players[i].el.append(meter);
   },740);
 }
}
function cheer(i){
 const all=i===undefined;
 const now=performance.now();
 players.forEach((p,j)=>{if(all||j===i)jumpAt[j]=now+(all?j*77:0)});
 cheeringIndex=all?-1:i;
 cheering=all?'hoho':cast[i].id+'-ho';
 laugh.pause();laugh.src='voices/'+cheering+'.mp3';laugh.muted=!sound;
 laugh.volume=(speaking?.5:.9)*(voiceLevels[cheering]??1);
 laugh.play().then(motion).catch(()=>{});
 if(all)confetti();
 motion();
}

// One narrator at a time. An interrupted clip can never advance an old show.
function silence(){
 clearGag();token++;clearTimeout(waitTimer);
 voice.onended=voice.onerror=null;voice.pause();speaking=false;band.soften(false);
}
function say(key,done){
 silence();
 const id=token;
 let settled=false;
 const finish=()=>{
   if(settled||id!==token)return;
   settled=true;speaking=false;band.soften(false);
   waitTimer=setTimeout(()=>{if(id===token)done()},540);
   motion();
 };
 const fallback=()=>{
   if(id===token&&!settled)waitTimer=setTimeout(finish,4700);
 };
 narration=key;speaking=true;motion();band.soften(true);
 voice.volume=voiceLevels[key]??1;
 voice.muted=!sound;voice.src='voices/'+key+'.mp3';
 voice.onended=finish;voice.onerror=fallback;
 voice.play().catch(e=>{if(e.name!=='AbortError')fallback()});
}
function speak(i){
 const p=cast[i],key=topic+i,variant=takes.get(key)||0;
 takes.set(key,1-variant);current=i;
 main.classList.add('speaking');spotlight(i);
 $('#speaker').hidden=false;
 $('#speaker').textContent=p.name+' · '+p.role;
 $('#line').textContent=p[topic][variant];
 if(!still.matches)$('#caption').animate([{opacity:.1,transform:'translate(-50%,6px)'},{opacity:1,transform:'translate(-50%,0)'}],{duration:290,easing:'ease-out'});
 $('#position').textContent=(i+1)+' / '+cast.length;
 say(p.id+'-'+topic+variant,()=>{
   if(!touring)return;
   if(i+1<cast.length)speak(i+1);else closing();
 });
 cueGag(i,variant);
}
function clearLine(){
 silence();current=-1;main.classList.remove('speaking');
 players.forEach(({el})=>el.classList.remove('active'));
 $('#speaker').hidden=true;$('#line').textContent=welcome[topic];motion();
}
function music(){
 if(touring||dancing)band.start(track);else band.stop();
}
function setDance(value){
 dancing=value;main.classList.toggle('party',value);
 $('#party').setAttribute('aria-pressed',String(value));
 $('#party span').textContent=compact.matches?(value?'Stop':'Dance'):(value?'Stop dancing':'Dance party');
 music();motion();
}
function tourButton(value){
 touring=value;main.classList.toggle('touring',value);$('#strip').hidden=!value;
 $('#tour span').textContent=compact.matches?(value?'Stop show':'Play all'):(value?'Stop the show':'Play the show');
 $('#tour use').setAttribute('href',value?'#stopIcon':'#playIcon');
}
function endTour(){
 tourButton(false);clearLine();music();
}
function showFinale(value){
 finale=value;
 main.classList.toggle('finale',value);
 $('#encore').hidden=!value;
 $('#tour').hidden=value;
 const group=$('.topics');
 if(value)group.setAttribute('aria-labelledby','next-show');
 else group.removeAttribute('aria-labelledby');
 for(const b of topics){
   const selected=b.dataset.topic===topic;
   b.hidden=value&&selected;
   if(value)b.removeAttribute('aria-pressed');
   else b.setAttribute('aria-pressed',String(selected));
 }
}
function closing(){
 const moveFocus=document.activeElement.closest('#strip,#tour')!==null;
 tourButton(false);clearLine();showFinale(true);
 if(!still.matches)$('#encore').animate([{opacity:0},{opacity:1}],{duration:500});
 if(moveFocus)topics.find(b=>!b.hidden).focus({preventScroll:true});
 confetti();setDance(true);say('end',()=>{});
}
function reset(){
 showFinale(false);$('#confetti').replaceChildren();
 clearLine();setDance(false);
}
function startTour(){
 tourButton(true);music();speak(0);
}
$('#tour').onclick=()=>touring?endTour():startTour();
$('#previous').onclick=()=>{if(touring)speak(Math.max(0,current-1))};
$('#forward').onclick=()=>{if(touring)current===cast.length-1?closing():speak(current+1)};
$('#party').onclick=()=>setDance(!dancing);
$('#cheer').onclick=()=>cheer();
$('#sound').onclick=()=>{
 sound=!sound;voice.muted=laugh.muted=!sound;band.mute(!sound);
 const b=$('#sound');b.setAttribute('aria-pressed',String(sound));
 b.title=sound?'Mute sound':'Unmute sound';b.setAttribute('aria-label',b.title);
};
for(const b of topics)b.onclick=()=>{
 const i=current;
 if(touring)endTour();
 topic=b.dataset.topic;
 if(finale){
   reset();startTour();
   $('#tour').focus({preventScroll:true});
   return;
 }
 topics.forEach(a=>a.setAttribute('aria-pressed',String(b===a)));
 if(i>=0)speak(i);else $('#line').textContent=welcome[topic];
};
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!$('dialog[open]')){
   if(touring)endTour();else if(finale)reset();else clearLine();
 }
});
let pendingSong=0,pendingMove=0;
function syncChoices(){
 for(const [id,n] of [['tracks',pendingSong],['steps',pendingMove]]){
   [...document.querySelectorAll('#'+id+' button')].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
 }
}
for(const [id,options] of [['tracks',band.songs.map(song=>song.title)],['steps',names]]){
 options.forEach((name,i)=>{
   const btn=document.createElement('button');btn.textContent=name;
   btn.onclick=()=>{if(id==='tracks')pendingSong=i;else pendingMove=i;syncChoices()};
   $('#'+id).append(btn);
 });
}
$('#mix').onclick=()=>{
 pendingSong=track;pendingMove=step;syncChoices();
 $('#startDance').textContent=dancing?'Apply & dance':'Start dancing';
 $('#mixer').showModal();
};
$('#startDance').onclick=()=>{
 track=pendingSong;step=pendingMove;$('#mixer').close();setDance(true);
};
$('#info').onclick=()=>$('#credits').showModal();
document.querySelectorAll('dialog').forEach(d=>{
 d.querySelector('.close').onclick=()=>d.close();
 d.onclick=e=>{
   if(e.target!==d)return;
   const r=d.getBoundingClientRect();
   if(e.clientX<r.left||e.clientY<r.top||e.clientX>r.right||e.clientY>r.bottom)d.close();
 };
});
let frame;
window.addEventListener('resize',()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(decorate)});
decorate();
