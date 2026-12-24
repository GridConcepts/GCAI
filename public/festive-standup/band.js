// Original 8-bar instrumental arrangements. The transport also drives the dancers.
const band=(()=>{
 const songs=[
  {title:'Gold Ribbon Swing',tempo:112,swing:.16,
    chords:[[48,55,64,69],[45,55,60,64],[50,57,60,65],[43,53,59,64],[40,55,59,62],[45,55,61,65],[50,53,60,64],[43,53,59,62]],
    lead:['76 . 79 81 . 79 76 .','72 . 69 . . 72 74 76','77 . . 81 79 77 76 74','71 . 74 . 79 . . .','79 76 . 74 71 . 67 71','73 76 . 79 81 . 85 .','84 . 81 77 . 74 76 77','79 . 74 71 72 . . .']},
  {title:'Sunset Serenade',tempo:96,swing:.01,
    chords:[[41,57,60,64],[43,55,58,62],[48,55,58,64],[41,57,60,62],[45,55,60,64],[50,57,60,66],[43,53,58,65],[48,55,58,64]],
    lead:['72 . 76 77 . . 81 .','79 . 77 . 74 . . 70','72 . . 74 76 79 . .','77 . 72 69 . . . 72','76 . 79 83 . . 81 .','78 . 74 69 72 . . .','70 69 67 . 74 77 . 79','76 . 74 . 72 . . .']},
  {title:'Disco Debug',tempo:124,swing:0,
    chords:[[45,55,60,64],[45,55,60,64],[50,57,60,66],[50,57,60,66],[41,53,57,64],[43,55,59,62],[40,56,59,64],[40,56,62,65]],
    lead:['69 72 . 76 79 . 81 .','84 . 81 79 . 76 . 72','74 . 78 81 . 84 81 .','78 . 76 74 . . 69 .','72 . 77 81 84 . 88 .','86 . 83 79 . . 74 71','76 80 . 83 86 . 88 .','83 . . 80 76 . . .']}
 ];
 let ctx,master,backing,lookahead,origin=0,transport=0,step=0,track=0,enabled=true,playing=false,duck=false;
 const hz=n=>440*2**((n-69)/12);
 const beat=()=>60/songs[track].tempo;
 function level(){
   if(master)master.gain.setTargetAtTime(enabled?(duck?.12:.59):0,ctx.currentTime,.06);
 }
 function unlock(){
   if(!enabled)return;
   try{
     if(!ctx){
       ctx=new (window.AudioContext||window.webkitAudioContext)();
       master=ctx.createGain();master.connect(ctx.destination);
       master.gain.value=duck?.12:.59;
     }
     if(ctx.state!=='running')ctx.resume().catch(()=>{});
   }catch{ctx=null}
 }
 function note(f,t,len,vol,type='sine',end=f,attack=.009){
   const source=ctx.createOscillator(),g=ctx.createGain();
   source.type=type;source.frequency.setValueAtTime(f,t);
   if(f!==end)source.frequency.exponentialRampToValueAtTime(end,t+len*.73);
   g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+attack);
   g.gain.exponentialRampToValueAtTime(.00002,t+len);
   source.connect(g);g.connect(backing);source.start(t);source.stop(t+len+.008);
 }
 function bar(i,t){
   const song=songs[track],k=i%8,b=Math.floor(i/8)%8,c=song.chords[b],unit=beat();
   const pitch=Number(song.lead[b].split(' ')[k]);
   if(pitch){
     const f=hz(pitch);
     note(f,t,unit*1.43,.112,track===2?'triangle':'sine');
     note(f*2,t,unit*.67,.028);
     note(f*3.004,t,.27,.012);
     if(track===0)note(f*4.014,t,.27,.006);
     if(track===1)note(f,t+.24,.5,.021);
   }
   if([[0,3,5],[0,3,6],[1,3,6]][track].includes(k)){
     c.slice(1).forEach((n,j)=>note(hz(n),t+.014*j,unit*(track===1?2.1:1.16),.047,'triangle'));
   }
   if([[0,2,4,6],[0,3,4,7],[0,1,3,4,5,7]][track].includes(k)){
     const bass=c[0]-12+(track===2?k%2*12:k===4?7:k===6?5:0);
     note(hz(bass),t,.39,.165,'sine',hz(bass)*.994);
     note(hz(bass+12),t,.24,.04,'triangle');
   }
   if(k%4===0||track===2&&k%2===0)note(138,t,.19,.14,'sine',44,.003);
   if(k===2||k===6){note(398,t,.105,.031,'triangle',160);note(870,t,.06,.024,'triangle',534)}
   if(k%2||track===2)for(const f of [3370,4217,5342,6220])note(f,t,.053,.006);
 }
 function schedule(){
   if(!ctx||!playing||!enabled)return;
   const d=beat()/2;
   step=Math.max(step,Math.floor((ctx.currentTime-origin)/d));
   while(origin+step*d<ctx.currentTime+.155){
     const t=origin+(step+(step%2?songs[track].swing:0))*d;
     if(t>=ctx.currentTime-.016)bar(step,Math.max(t,ctx.currentTime+.003));
     step++;
   }
 }
 function stop(){
   clearInterval(lookahead);playing=false;
   if(backing){
     const old=backing;old.gain.setTargetAtTime(0,ctx.currentTime,.065);
     setTimeout(()=>old.disconnect(),400);backing=null;
   }
 }
 function start(id=track){
   stop();track=id;playing=true;step=0;transport=performance.now()/1000;
   unlock();if(!ctx||!enabled)return;
   origin=ctx.currentTime+.025;
   backing=ctx.createGain();backing.connect(master);level();schedule();
   lookahead=setInterval(schedule,60);
 }
 return {songs,start,stop,unlock,
   phase:()=>((enabled&&ctx&&playing?ctx.currentTime-origin:performance.now()/1000-transport)/beat())*Math.PI,
   mute:off=>{enabled=!off;level();if(enabled&&playing)start()},
   soften:value=>{duck=value;level()}
 };
})();
