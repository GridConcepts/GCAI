// The original portrait cutouts include bits of shirt. These individual
// clipping paths follow the jawlines and attach the heads to the costumes.
const ensemble=(()=>{
const faces={
  1:[227,350,119,296,'M0 0H227V186L212 183C209 224 202 250 185 265Q158 296 123 295C78 296 51 272 37 232L26 204H0Z'],
  2:[246,351,111,300,'M0 0H246V191L221 192C216 236 191 270 146 290Q117 304 96 298Q49 283 39 230L0 190Z'],
  3:[215,352,108,306,'M0 0H215V222H190Q181 265 154 283C119 309 63 305 39 269Q28 252 22 230H0Z'],
  4:[259,321,119,314,'M0 0H259V221L213 232C201 269 171 314 135 316Q97 318 60 281Q29 250 30 221L27 186H0Z'],
  5:[201,342,86,295,'M0 0H201V199L176 197C165 243 145 270 105 287C84 296 47 296 33 268L0 221Z'],
  6:[267,394,119,338,'M0 0H267V204L241 230Q235 241 212 242Q198 286 177 303Q132 338 101 336Q75 335 52 299L0 251Z'],
  7:[309,382,155,333,'M0 0H309V306L289 342 241 326 218 313 213 286C189 309 171 320 152 319Q127 319 100 295L94 318 72 332 0 337Z'],
  8:[226,370,114,314,'M0 0H226V253Q208 284 178 297Q150 328 107 325Q61 321 31 280L0 228Z']
};
// Highlight, fabric, shade, trousers, skin, collar accent, prop.
const style={
  1:['#fff9e7','#f3dfbe','#b48454','#1d2633','#dc9c79','#132f31','horn'],
  2:['#508392','#224361','#122238','#1c2b3c','#d99e78','#db8739','coffee'],
  3:['#83ccb3','#398478','#184743','#eee0b5','#d39a77','#fff1cf','mail'],
  4:['#f8ac72','#c85c3c','#782c27','#333342','#d29572','#ffeac1','chart'],
  5:['#ffe4a0','#efa544','#a45228','#314150','#dfa17b','#293336','lens'],
  6:['#94b9aa','#25665f','#123639','#814932','#e0a581','#f0d39d','film'],
  7:['#ff8a7e','#be3244','#781730','#df9e7a','#e3a37d','#ffe1a7','keys'],
  8:['#809ddb','#3e5589','#1a2745','#24373d','#e1ac8a','#edd4a6','laptop']
};
const props={
  horn:`<g transform="scale(.85) translate(0,-19)">
    <rect x="-5" y="0" width="11" height="37" rx="4" fill="#26303a"/>
    <rect x="-22" y="-10" width="26" height="20" rx="7" fill="url(#brass)"/>
    <path d="M-10-11Q16-12 36-30V30Q12 12-10 11Z" fill="url(#red)"/>
    <path d="M-6-5Q15-7 31-18L32-11Q14-4-6-3" fill="#ffce9e"/>
    <ellipse cx="36" rx="12" ry="30" fill="url(#brass)"/><ellipse cx="37" rx="9" ry="26" fill="#691e24"/>
    <ellipse cx="34" rx="5" ry="9" fill="#dc7046"/>
    <path class="noise" d="M55-15l10-6m-8 20 12-1M55 11l9 6" fill="none" stroke="#ffdf8d" stroke-width="3" stroke-linecap="round"/>
  </g>`,
  chart:`<g transform="translate(-58,-48)">
    <rect width="61" height="68" rx="6" fill="#653c31"/><rect x="2" y="2" width="57" height="62" rx="4" fill="#fff0d4"/>
    <rect x="16" y="-4" width="29" height="10" rx="3" fill="url(#brass)" stroke="#995227" stroke-width="1"/>
    <path d="M25-3Q25-13 30-13Q36-13 36-3Z" fill="url(#brass)" stroke="#995227"/><circle cx="30.5" cy="-8" r="2" fill="#643821"/>
    <path d="M19 3H42" stroke="#9e6124" stroke-width="1.3"/>
    <path d="M10 55H51" stroke="#71645b" stroke-width="2"/>
    <g class="plot"><path fill="#dfa344" d="M10 52V40H20V52Z"/><path fill="#e46d4d" d="M25 52V34H35V52Z"/><path fill="#167a6f" d="M40 52V24H50V52Z"/></g>
    <path d="M10 33L23 24 30 26 47 13M37 13H47V22" fill="none" stroke="#146258" stroke-width="3" stroke-linejoin="round"/>
  </g>`,
  coffee:`<g transform="translate(11,-1)">
    <path d="M-2-9Q-27-12-15 7Q-10 14 0 12" fill="none" stroke="#ffedc9" stroke-width="6"/>
    <path d="M-3-17H35L31 14Q17 22 1 14Z" fill="url(#china)"/>
    <ellipse cx="16" cy="-17" rx="19" ry="5" fill="#f6bd63"/>
    <ellipse cx="16" cy="-17" rx="16" ry="3.4" fill="#542d22"/>
    <path d="M6 2h6l3-8 4 14 3-6h6" stroke="#166557" stroke-width="2" fill="none"/>
    <path d="M.6 10Q15 16 31 10" fill="none" stroke="#ca8840" stroke-width="1.5"/>
    <path class="steam" d="M12-24Q18-30 12-35T13-47M23-27Q28-32 22-38" fill="none" stroke="#ffefc9" stroke-width="2.1" stroke-linecap="round"/>
  </g>`,
  mail:`<g transform="translate(-61,-27)">
    <path d="M0 1L32-21 64 1V42H0Z" fill="#cb8540"/>
    <g class="letter"><rect x="7" y="-11" width="51" height="41" rx="2" fill="#fffbdf"/><path d="M14-2h28M14 5h38M14 12h18" stroke="#57908c" stroke-width="2.6"/></g>
    <path d="M0 0L32 24 64 0V42H0Z" fill="#f8c473" stroke="#c67836" stroke-width="1"/><path d="M0 42L32 16 64 42Z" fill="#ffe0a4" stroke="#dd9c47" stroke-width="1"/>
    <circle cx="32" cy="21" r="8" fill="#c74233"/><path d="M28 21h8m-4-4v8" stroke="#ffca75" stroke-width="2"/>
  </g>`,
  lens:`<g>
    <rect x="-5" y="-25" width="10" height="36" rx="5" fill="#522918"/><path d="M-5-20H5" stroke="#ffdb7d" stroke-width="5"/>
    <circle cy="-45" r="25" fill="#66b9c3" fill-opacity=".9" stroke="url(#brass)" stroke-width="6"/>
    <path d="M-15-30L12-63Q18-61 20-54L-6-25Z" fill="white" opacity=".21"/><path d="M-17-52Q-14-61-4-62" stroke="#fff3d3" stroke-width="3" stroke-linecap="round" fill="none"/>
    <path d="M-7-56L10-43 3-42 7-34 2-32-2-40-8-35Z" fill="#fffbdf" stroke="#14403e" stroke-width="1.7"/>
  </g>`,
  film:`<g transform="translate(-69,-31)">
    <rect width="72" height="46" rx="4" fill="#18232d" stroke="#f8c773" stroke-width="1.4"/>
    <path d="M0 5H72" stroke="#fbe9c8" stroke-width="10"/><path d="M6 5h12m10 0h12m10 0h12" transform="skewX(-27)" stroke="#222630" stroke-width="10"/>
    <g class="clap"><rect y="-12" width="72" height="11" fill="#fff1d7" rx="2"/><path d="M7-6.5h12m10 0h12m10 0h12" transform="skewX(26)" stroke="#222630" stroke-width="11"/></g>
    <path d="M6 17H66M6 29H66M26 18V42M48 18V42M10 23H21M32 23H43" stroke="#dfd2b4" stroke-width="1.6"/><path d="M0-8Q8-8 12 10H0Z" fill="#354451" stroke="#0f1822"/><circle cx="4" cy="3" r="2.4" fill="url(#brass)"/><circle cx="57" cy="23" r="3.5" fill="#f65c42"/>
  </g>`,
  keys:`<g transform="translate(-51,-39)">
    <rect width="102" height="40" rx="5" fill="#b17d49"/><rect width="102" height="37" rx="5" fill="#ffeac7"/>
    ${Array.from({length:30},(_,i)=>`<rect x="${5+9.3*(i%10)}" y="${4+8*Math.floor(i/10)}" width="7.5" height="6" rx="1" fill="${i===19?'#b63e39':'#194950'}"/>`).join('')}
    <path d="M6 30h16m5 0h45m5 0h19" stroke="#25545a" stroke-width="5"/>
  </g>`,
  laptop:`<g transform="translate(-49,-65)">
    <rect width="98" height="61" rx="6" fill="#a8c1c5" stroke="#fff0c4" stroke-width="1.5"/><rect x="4" y="4" width="90" height="51" rx="3" fill="#0b2935"/>
    <path d="M35 19L24 29 35 39M62 19L73 29 62 39M54 13L44 45" stroke="#7efac2" stroke-width="4.3" fill="none" stroke-linecap="round"/>
    <path d="M-6 59H104Q103 66 96 66H2Q-5 66-6 59" fill="url(#china)" stroke="#605747" stroke-width="1"/>
    <path d="M39 59H59Q59 62 56 62H42Q39 62 39 59" fill="#877967"/>
    <path d="M10 10H23M10 15H17M75 46H88" stroke="#397f82" stroke-width="2"/><circle cx="49" cy="2" r="1" fill="#164744"/>
  </g>`
};
function defs(){
 document.querySelector('.library defs').insertAdjacentHTML('beforeend',`
 <linearGradient id="brass"><stop stop-color="#9a511e"/><stop offset=".24" stop-color="#fad073"/><stop offset=".49" stop-color="#fff3c2"/><stop offset=".82" stop-color="#e4a04a"/><stop offset="1" stop-color="#ad5721"/></linearGradient>
 <linearGradient id="red" x2="0" y2="1"><stop stop-color="#a12a25"/><stop offset=".34" stop-color="#ff7a46"/><stop offset=".77" stop-color="#cb3930"/><stop offset="1" stop-color="#7d1920"/></linearGradient>
 <linearGradient id="china"><stop stop-color="#dbc8a9"/><stop offset=".33" stop-color="#fff6dd"/><stop offset="1" stop-color="#dcb880"/></linearGradient>
 <linearGradient id="shade" x1="0" x2="1" y1="0" y2=".12"><stop stop-color="#0b0614" stop-opacity=".25"/><stop offset=".25" stop-color="#fff6cc" stop-opacity=".08"/><stop offset=".6" stop-color="#fff9c7" stop-opacity=".05"/><stop offset="1" stop-color="#170812" stop-opacity=".3"/></linearGradient>
 <linearGradient id="fadeHair" x2="0" y2="1"><stop stop-color="white" stop-opacity="0"/><stop offset=".052" stop-color="white"/></linearGradient>
 <mask id="fringe"><rect width="259" height="321" fill="url(#fadeHair)"/></mask>
 <radialGradient id="poolShade"><stop stop-color="#1b0c14"/><stop offset=".64" stop-color="#180e0b" stop-opacity=".73"/><stop offset="1" stop-color="#241717" stop-opacity="0"/></radialGradient>
 <pattern id="stripes" width="9" height="12" patternUnits="userSpaceOnUse"><path d="M1 0V12" stroke="#fff1d2" stroke-width="1.6" opacity=".58"/></pattern>
 <pattern id="plaid" width="21" height="25" patternUnits="userSpaceOnUse"><path d="M4 0V25M0 7H21" stroke="#101728" opacity=".5" stroke-width="6"/><path d="M15 0V25M0 18H21" stroke="#ffd58c" stroke-width="1.5"/></pattern>
 `);
}
// The same dyes are used on the jacket, upper sleeves and cuffs.
const brass='url(#brass)';
function dye(name,colors){
 return `<linearGradient id="${name}">${colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
}
function materials(id){
 const [light,base,dark, ,skin]=style[id];
 return dye('fabric'+id,[dark,base,light,base,base,dark])+
        dye('arm'+id,[dark,base,base,base,dark])+
        dye('peach'+id,['#ae644e',skin,'#f8c39c',skin,'#bf7555'])+
        dye('boot'+id,['#1d1720','#623f36','#352128','#281b21'])+
        dye('heel'+id,['#6d192d','#d3494a','#96223a','#61162c']);
}
const mirror=fn=>[-1,1].map(side=>`<g transform="scale(${side} 1)">${fn(side)}</g>`).join('');
function stud(x,y,r=2.3){
 return `<g transform="translate(${x} ${y})"><circle cy="1" r="${r+.65}" fill="#351421" opacity=".48"/><circle r="${r}" fill="${brass}" stroke="#885027" stroke-width=".5"/><circle cx="-.6" cy="-.9" r="${r*.38}" fill="#fffada"/></g>`;
}
function clothes(id){
 const [light,base,dark,,,accent]=style[id];
 const suit=[1,2,4].includes(id),dress=id===7,hood=id===8;
 const torso=`M-12 121C-23 125-38 126-40 136Q-38 152-35 163Q-30 184-32 197${suit?'L-37 220Q-23 230-6 222L0 214 6 222Q23 230 37 220':'L-34 217Q0 222 34 217'}L32 197Q30 184 35 163Q38 152 40 136C38 126 23 125 12 121Z`;
 const fab=`url(#fabric${id})`;
 let s=`<path d="M-11 110H11L12 124L19 132L0 155L-19 132L-12 124Z" fill="url(#peach${id})"/>
 <path d="M-12 117H12V128Q0 136-12 129Z" fill="#6d382e" opacity=".46"/>
 <path d="${torso}" fill="${fab}" stroke="${dark}" stroke-width="1.3"/>
 <defs><clipPath id="torso${id}"><path d="${torso}"/></clipPath></defs>
 <g clip-path="url(#torso${id})">
  ${id===6?`<path d="${torso}" fill="url(#plaid)" opacity=".86"/>`:''}
  ${id===3?`<path d="${torso}" fill="url(#stripes)"/>`:''}
  ${mirror(()=>`<path d="M39 139Q26 163 29 184L18 181L31 190L21 192L29 194L28 209L41 222Z" fill="${dark}" opacity=".28"/><path d="M19 131L33 135" stroke="#fff1d2" opacity=".35" stroke-width="1.6"/>`)}
 </g>`;
 if(suit){
  const lapel=id===1?'#193d3b':id===4?'#e78253':'#41678a';
  s+=`<path d="M-16 124L0 191L16 124Z" fill="url(#china)"/>
    <path d="M-12 123Q0 133 12 123L0 ${id===4?149:134}Z" fill="url(#peach${id})"/>
    ${mirror(()=>`<path d="M12 122L0 ${id===4?149:134}L9 143L16 127Z" fill="#fff9e8" stroke="#dab281" stroke-width=".8"/>
    <path d="M14 123L31 135L21 141L29 145L0 192Q11 143 14 123Z" fill="${lapel}" stroke="${dark}" stroke-width="1.4"/>
    <path d="M15 126L27 135L18 141M24 147L6 179" fill="none" stroke="#ffedbc" stroke-opacity=".46" stroke-width="1.15"/>
    <path d="M12 198L30 194L31 199L13 203Z" fill="${dark}" opacity=".62"/>
    <path d="M12 197L30 193" stroke="${light}" stroke-width="2"/>`)}
    <path d="M15 161L20 154L24 158L28 155L31 161Z" fill="${id===1?'#cd3836':'#ffce67'}"/>
    <path d="M15 162L31 160" stroke="${dark}" stroke-width="3"/><path d="M15 160L31 158" stroke="${light}" stroke-width="1.4"/>
    <path d="M0 191V214" stroke="${dark}" stroke-width="1.2"/>
    ${stud(0,193,2.9)}${stud(0,206,2.9)}`;
  if(id===1)s+=`${mirror(()=>`<path d="M0 136Q16 124 17 133L16 144Q15 148 0 140Z" fill="#11453d" stroke="#092b2b"/><path d="M3 137L13 133 10 137 13 140Z" fill="#37816a"/>`)}<rect x="-4" y="133" width="8" height="10" rx="3" fill="#217360" stroke="#103835"/>`;
  if(id===2)s+=`<path d="M-6 133Q0 130 6 133L3 141L5 165L0 180L-5 165L-3 141Z" fill="#bc5a27" stroke="#874732" stroke-width=".8"/><path d="M-3 149L3 144M-4 160L4 154M-3 170L4 165" stroke="#ffc454" stroke-width="3"/><path d="M-3 138H3" stroke="#ec8f31" stroke-width="3"/>`;
  if(id===4)s+=`<path d="M-7 145L0 154L7 145" fill="none" stroke="#e0b573" stroke-width="1.2"/>${stud(0,159,1.7)}${stud(0,170,1.6)}`;
 }else if(dress){
  s+=`<path d="M-12 121L-22 127Q-18 144 0 151Q18 144 22 127L12 121Z" fill="url(#peach7)"/>
    <path d="M-11 122H11L14 125Q0 136-14 125Z" fill="#883d33" opacity=".35"/>
   <path d="M-22 128Q0 170 22 128" stroke="#9e2337" stroke-width="2" fill="none"/>
    <path d="M-18 128Q0 155 18 128" stroke="#fff1bf" stroke-linecap="round" stroke-width="2.8" fill="none" stroke-dasharray=".1 4"/>
    ${stud(0,143,3.2)}
    <path d="M-29 193C-39 212-43 238-57 252Q0 276 57 252C43 238 39 212 29 193Z" fill="${fab}" stroke="${dark}" stroke-width="1.3"/>
    ${mirror(()=>`<path d="M22 197Q30 226 45 255L31 259ZM7 199L17 262L8 262Z" fill="${dark}" opacity=".48"/><path d="M23 208L28 251M5 210L5 256" stroke="${light}" stroke-width="2" opacity=".55"/>`)}
    <path d="M-54 248Q0 270 54 248" fill="none" stroke="#ffc583" stroke-width="1.6"/>
    <path d="M-31 192Q0 197 31 192" fill="none" stroke="${brass}" stroke-width="8"/><rect x="-7" y="189" width="14" height="11" rx="2" fill="${dark}" stroke="#fff4ba" stroke-width="2"/>`;
 }else if(hood){
  s+=`<path d="M-16 123L0 157L16 123Z" fill="#ffebce"/>
   ${mirror(()=>`<path d="M16 123Q51 113 40 140L0 159Q18 139 16 123Z" fill="#233968" stroke="${dark}" stroke-width="1.5"/><path d="M18 127Q33 122 38 128L6 154Q19 135 18 127Z" fill="${light}"/>
   <circle cx="14" cy="146" r="3" fill="${dark}" stroke="${accent}"/><path d="M14 146Q11 158 15 178" stroke="#ffedbe" stroke-width="2.3" fill="none"/><path d="M14 174L15 179" stroke="#b4855e" stroke-width="3"/>`)}
   <path d="M0 158V215" stroke="${dark}" stroke-width="3"/><path d="M0 158V215" stroke="#9bafd4" stroke-dasharray="1 2"/><rect x="-2" y="157" width="4" height="9" rx="1" fill="${brass}"/>`;
 }else{
  s+=`<path d="M-15 121L0 148L15 121Z" fill="${id===5?'#263748':'#fff4d7'}"/>
   <path d="M0 146V215" stroke="${dark}" stroke-width="6" opacity=".55"/><path d="M-2 146V215" stroke="${light}" stroke-width="1.4"/>
   ${[153,167,181,195,207].map(y=>stud(0,y,1.95)).join('')}
   ${mirror(()=>`<path d="M14 121L0 146L12 141L20 149L23 129Z" fill="${light}" stroke="${dark}" stroke-width="1.2"/>
    <path d="M15 124L4 142L12 138L18 144" fill="none" stroke="#fff4c2" stroke-opacity=".62"/>`)}
   <path d="M-33 210Q0 215 33 210L34 221Q0 225-34 221Z" fill="#5b3526" stroke="#382122" stroke-width="1.2"/>
   <path d="M-32 212Q0 217 32 212" fill="none" stroke="#cc8c53" stroke-width="1.1"/>
   <rect x="-6" y="213" width="12" height="9" rx="1.5" fill="#663527" stroke="#ffce79" stroke-width="2.3"/><path d="M0 217H6" stroke="#ffce79" stroke-width="2"/>`;
  if(id===5)s+=mirror(()=>`<path d="M25 129L19 212" stroke="#26303c" stroke-width="9"/><path d="M23 130L17 210" stroke="#586373" stroke-width="1.5"/><rect x="16" y="179" width="9" height="9" rx="1" fill="none" stroke="#ffcf7e" stroke-width="2"/>${stud(19,206,2.6)}`);
  else s+=`<path d="M-29 161L-11 163V179L-20 183L-29 177Z" fill="${base}" stroke="${dark}"/><path d="M-29 162L-11 164" stroke="${light}" stroke-width="3"/>${stud(-20,168,1.7)}`;
 }
 return s;
}

// Mouth corners measured in the coordinate space of each original cutout.
// [centre x, lip seam y, half width, tilt in degrees, smile depth, jaw travel]
const mouths={
 1:[120,230,41,-4,4,23], 2:[104,221,31,-10,0,20],
 3:[98,228,35,-4,-3,23], 4:[137,261,34,12,1,21],
 5:[71,236,32,-6,2,20], 6:[100,272,34,-8,1,22],
 7:[150,258,41,2,8,22], 8:[116,261,36,4,3,23]
};
// Each lid uses a small patch of the same portrait immediately below the eye.
// Its curved edge travels down and back as the speaker blinks.
const eyes={
 1:[[70,147,21],[154,136,20]], 2:[[56,147,18],[132,132,22]],
 3:[[52,140,21],[132,134,23]], 4:[[119,165,21],[193,176,19]],
 5:[[30,159,16],[101,157,20]], 6:[[57,196,22],[133,184,23]],
 7:[[107,173,23],[193,166,22]], 8:[[78,166,21],[161,171,20]]
};
function portrait(id,w,h){
 const [x,y,r,tilt]=mouths[id];
 const origin=`translate(${x} ${y}) rotate(${tilt})`;
 const reverse=`rotate(${-tilt}) translate(${-x} ${-y})`;
 const lids=eyes[id].map(([cx,cy],i)=>`
   <g transform="translate(${cx} ${cy}) rotate(${tilt})">
     <clipPath id="lid${id}-${i}"><path class="eyelid"/></clipPath>
     <g clip-path="url(#lid${id}-${i})">
      <use href="#portrait${id}" transform="translate(0 -20) rotate(${-tilt}) translate(${-cx} ${-cy})"/>
     </g>
     <path class="lash" stroke="#311918" opacity=".8" fill="none" stroke-width="2.7"/>
   </g>`).join('');
 return `<defs>
   <g id="portrait${id}" clip-path="url(#cut${id})">
     <image ${id===4?'mask="url(#fringe)"':''} href="heads/n${id}.png" width="${w}" height="${h}"/>
   </g>
   <radialGradient id="soft${id}">
    <stop stop-color="white" offset=".24"/><stop stop-color="white" stop-opacity="0" offset="1"/>
   </radialGradient>
   <mask id="lip${id}" maskUnits="userSpaceOnUse" x="-60" y="-10" width="120" height="65">
    <ellipse cx="0" cy="3" rx="${r}" ry="43" fill="url(#soft${id})"/>
   </mask>
   <linearGradient id="shade${id}" x2="0" y2="1">
     <stop stop-color="#240e10"/><stop offset="1" stop-color="#642826"/>
   </linearGradient>
  </defs>
  <use href="#portrait${id}"/>
  <g class="blink" visibility="hidden">${lids}</g>
  <g transform="${origin}">
   <g class="lips" visibility="hidden">
    <g class="jaw" mask="url(#lip${id})"><use href="#portrait${id}" transform="${reverse}"/></g>
    <path class="opening" fill="url(#shade${id})" stroke="#53201c" stroke-width="1.3"/>
    <path class="teeth" fill="#ffefdb" opacity=".82"/>
    <path class="tongue" fill="#bc6765" opacity=".58"/>
   </g>
  </g>`;
}
function bindFace(el,id){
 const [,,r,,smile,travel]=mouths[id];
 const lips=el.querySelector('.lips'),[jaw,opening,teeth,tongue]=lips.children;
 const blink=el.querySelector('.blink'),lids=[...blink.querySelectorAll('.eyelid')],lashes=blink.querySelectorAll('.lash');
 let open=false,closed=false;
 return function speak(amount,spread,lid=0){
  if(lid>0){
   if(!closed)blink.setAttribute('visibility','visible');
   closed=true;
   lids.forEach((path,i)=>{
    const a=eyes[id][i][2],h=a*.56;
    const edge=`M${-a} 1 Q0 ${h*(lid*4-2)} ${a} 1`;
    path.setAttribute('d',edge+`Q0 ${-2*h} ${-a} 1Z`);
    lashes[i].setAttribute('d',edge);
   });
  }else if(closed){
   blink.setAttribute('visibility','hidden');closed=false;
  }
  if(amount<.045){
   if(open)lips.setAttribute('visibility','hidden');
   open=false;return;
  }
  if(!open)lips.setAttribute('visibility','visible');
  open=true;
  const height=travel*amount, width=r*(.59+.40*spread);
  // Keep the corners pinned to the curve of the original smile.
  const side=-smile*(width/r)**2;
  const top=-height*.12, bottom=height*.88;
  jaw.setAttribute('transform',`translate(0 ${bottom*.78})`);
  opening.setAttribute('d',`M${-width} ${side} Q0 ${2*top-side} ${width} ${side} C${width*.68} ${bottom*1.33-side/3} ${-width*.68} ${bottom*1.33-side/3} ${-width} ${side}Z`);
  const edge=width*(.51+.19*spread),ey=top+(side-top)*(edge/width)**2;
  const tooth=top+Math.min(5,height*(.10+.23*spread));
  teeth.setAttribute('d',`M${-edge} ${ey}Q0 ${2*top-ey} ${edge} ${ey}Q0 ${2*tooth-ey} ${-edge} ${ey}Z`);
  tongue.setAttribute('d',`M${-width*.49} ${bottom*.79+side*.21}Q0 ${bottom*.58+side*.18} ${width*.49} ${bottom*.79+side*.21}Q0 ${bottom*1.15-side*.21} ${-width*.49} ${bottom*.79+side*.21}Z`);
 };
}

function shoe(id,dir){
 const sporty=[3,4,8].includes(id),heel=id===7;
 const leather=heel?'url(#heel7)':sporty?'url(#china)':`url(#boot${id})`;
 const sole=sporty?'#cc8e54':'#160f1c';
 return `<g class="foot"><g transform="scale(${dir} 1)">
   <path d="M-11 -7Q-12 -1 -11 3L-2 4L2 2Q17 5 28 2L28 -3Z" fill="${sole}" stroke="#27191d" stroke-width="1.2"/>
   <path d="${heel?'M-10-12Q0-3 10-10C14-8 29-8 27 0Q15 3-10-1Z':'M-11-15Q-7-12 0-14L7-17Q11-11 20-9Q29-8 28 0Q15 3-11-1Q-13-7-11-15Z'}" fill="${leather}" stroke="${sporty?'#774535':'#301722'}" stroke-width="1.2"/>
   <path d="M-10-1Q10 2 27 0" fill="none" stroke="${sporty?'#fff5cd':'#b27b50'}" stroke-width="1.3"/>
   <path d="M17-6Q23-6 25-3" stroke="#fff4d7" opacity=".62" stroke-width="1.5" stroke-linecap="round" fill="none"/>
   ${heel?`<path d="M10-9Q16-18 17-11Q17-8 10-9Q5-5 4-11Q4-15 10-9Z" fill="#ffb750"/>${stud(10,-10,1.8)}`:`<path d="M-10-8L-3-7L5-12L15-8L12-1" fill="none" stroke="${sporty?style[id][1]:'#a26a43'}" stroke-width="${sporty?2.4:1.2}"/><path d="M6-13L3-8M10-11L7-7M14-9L11-5" stroke="${sporty?'#7d5140':'#edb974'}" stroke-width="1.6" stroke-linecap="round"/>`}
 </g></g>`;
}
function leg(id,dir){
 const bare=id===7;
 return `<g class="leg">
  <path fill="${bare?'url(#peach7)':style[id][3]}" stroke="${bare?'#ae6248':'#231f2b'}" stroke-width=".95"/>
  <path fill="url(#shade)" opacity="${bare?.36:.9}"/>
  <path fill="none" stroke="#fff5c3" opacity="${bare?.32:.17}" stroke-width="1.6"/>
  <path fill="none" stroke="#1b1623" opacity="${bare?0:.36}" stroke-width="2"/>
  ${shoe(id,dir)}
 </g>`;
}
function bendLeg(parts,bare,side,hip,seat,knee,mid,x,y,lift){
 const [shape,shade,seam,hem,foot]=parts;
 const baseY=y;
 y+=bare?6:2;
 const w=bare?9:15,r=bare?7.2:12,f=bare?6.6:10.7;
 const edge=(s)=>`C${hip+s*w} ${seat+27} ${knee+s*r} ${mid-11} ${knee+s*r} ${mid} Q${knee+s*(r+1)} ${mid+12} ${x+s*f} ${y}`;
 const outline=`M${hip-w} ${seat} ${edge(-1)} Q${x} ${y+3} ${x+f} ${y} Q${knee+r+1} ${mid+12} ${knee+r} ${mid} C${knee+r} ${mid-11} ${hip+w} ${seat+27} ${hip+w} ${seat}Z`;
 shape.setAttribute('d',outline);shade.setAttribute('d',outline);
 seam.setAttribute('d',`M${hip-w*.6} ${seat+11}Q${knee-r*.55} ${mid-8} ${knee-r*.55} ${mid}Q${knee-r*.55} ${mid+8} ${x-f*.6} ${y-4}`);
 hem.setAttribute('d',`M${x-f} ${y-4}q${f} 2 ${f*2} 0M${knee-side*(r-1)} ${mid+1}l${side*9} 3`);
 set(foot,`translate(${x} ${baseY+11}) rotate(${-side*lift*.52})`);
}
function sleeves(id){
 const short=[3,5,6,7].includes(id);
 const material=`url(#arm${id})`;
 const cuff=id===8?'#263c62':short?style[id][0]:'#fff1d2';
 const ink=style[id][2];
 // Both bones point down their local Y axis. Rounded ends share the elbow.
 return `<g class="upperArm">
   <path d="M-12 0C-12-16 12-16 12 0L10 38Q0 50-10 38Z" fill="${material}" stroke="${ink}" stroke-width="1.2"/>
   ${id===6||id===3?`<path d="M-11 1Q0-14 11 1L9 38H-9Z" fill="url(#${id===6?'plaid':'stripes'})" opacity=".74"/>`:''}
   <path d="M-7 0Q-8 10-6 27" stroke="${style[id][0]}" opacity=".75" stroke-linecap="round" stroke-width="2.2" fill="none"/>
   <path d="M10 26L2 30L10 31M-10 33L-3 36L-10 37" fill="${ink}" opacity=".72"/>
   ${short?`<path d="M-11 29Q0 32 11 29L11 38Q0 41-11 38Z" fill="${cuff}" stroke="${ink}"/><path d="M-9 36Q0 39 9 36" stroke="${ink}" opacity=".45" fill="none"/>`:''}
 </g>`;
}
function forearm(id){
 const short=[3,5,6,7].includes(id);
 const cloth=short?`url(#peach${id})`:`url(#arm${id})`;
 const stroke=short?'#a66145':style[id][2];
 const r=short?8:10;
 return `<g class="forearm">
  <path d="M-${r} 0C-${r} -11 ${r} -11 ${r} 0Q${r+1} 12 ${r-2} 32H-${r-2}Q-${r+1} 12 -${r} 0Z" fill="${cloth}" stroke="${stroke}" stroke-width="1.1"/>
  <path d="M-${r-4} 2L-${r-5} 21" stroke="#fff2ce" stroke-linecap="round" opacity=".35" stroke-width="2"/>
  ${short?'':`<path d="M-9 22Q0 25 9 22L9 30Q0 34-9 30Z" fill="${id===8?'#263d6e':'url(#china)'}" stroke="${stroke}" stroke-width="1.2"/>${stud(5,26,1.7)}`}
 </g>`;
}
function palm(id,loose){
 const skin=`url(#peach${id})`;
 if(!loose)return `<circle r="7" fill="${skin}"/>`;
 return `<g stroke="#97533d" stroke-width="1.1" fill="${skin}">
  <path d="M-7 -6Q0 -10 6 -6L12 1C15 6 11 8 8 5L7 4L6 11Q5 16 1.5 13Q-2 16-4 13Q-8 14-9 8Q-10 1-7-6Z"/>
  <path d="M-4 13L-4 6M1.5 13L2 6M7 4L5 1" fill="none" stroke-linecap="round"/>
  <path d="M-5-3Q0-6 4-3" stroke="#ffdbad" fill="none" opacity=".75"/>
 </g>`;
}
function grip(id){
 const skin=`url(#peach${id})`;
 if([1,2,5].includes(id))return `<g fill="${skin}" stroke="#964731" stroke-width="1.05">
  <path d="M-6-7H4Q10-6 9 1Q9 9 2 9H-5Q-10 9-9 4Q-12 1-9-2Q-10-6-6-7Z"/>
  <path d="M-9-2H-1M-9 4H0" stroke-linecap="round"/>
  <path d="M8 0Q9-6 3-10Q-3-13-4-8Q-5-5 1-4L3-2"/>
 </g>`;
 const angle=[3,4,6].includes(id)?-80:0;
 // The fingers curl over the lower edge; the thumb stays behind the prop.
 return `<g transform="rotate(${angle})" fill="${skin}" stroke="#964731" stroke-width="1.1">
   <path d="M-9 1V-5Q-9-10-4-8Q-1-14 2-9Q7-11 7-5Q11-5 10 1Q9 7 1 7Q-8 7-9 1Z"/>
   <path d="M-4-8L-4-2M2-9V-2M7-5V0" fill="none" stroke-linecap="round"/>
   <path d="M-2 4Q3 5 6 2" stroke="#fff1c8" opacity=".43" fill="none"/>
 </g>`;
}

// Props are drawn in grip coordinates; the palm and the front fingers
// share one anchor even when the object tilts or a dancer lifts it.
const grips={
 1:[41,181,-11],2:[42,187,-4],3:[63,196,7],4:[63,209,5],
 5:[44,196,9],6:[63,197,-5],7:[39,203,4],8:[42,211,-3]
};
function puppet(person){
 const id=person.id,prop=style[id][6];
 const [w,h,cx,chin,clip]=faces[id];
 const ratio=(id===7?115:id===4?114:112)/chin;
 const cutX=-cx*ratio,cutY=127-chin*ratio;
 const both=id===7||id===8,reach=grips[id][0];
 return `<svg class="character" preserveAspectRatio="xMidYMax meet" viewBox="-95 0 190 344" stroke-linejoin="round" aria-hidden="true">
   <defs>${materials(id)}
   <clipPath id="cut${id}"><path d="${clip}"/></clipPath></defs>
   <ellipse class="pool" cy="329" rx="72" ry="9" fill="url(#poolShade)" opacity=".85"/>
   <g class="body">
    ${leg(id,-1)}${leg(id,1)}
    <g class="top">
      ${id!==7?`<path d="M-30 214H30L26 225L9 229Q0 232-9 229L-26 225Z" fill="${style[id][3]}"/><path d="M-30 218Q0 222 30 218L30 225Q0 230-30 225Z" fill="#241728" opacity=".23"/>`:''}
      ${sleeves(id)}${sleeves(id)}
      ${clothes(id)}
      <g class="head">
        ${id===4?'<path d="M-24 23Q-18 5 5 6Q24 4 38 22L37 32L-25 34Z" fill="#211915"/>':''}
        <g transform="translate(${cutX} ${cutY}) scale(${ratio})">${portrait(id,w,h)}</g>
        ${id===7?'<g fill="url(#brass)" stroke="#fae8af" stroke-width=".6"><circle cx="-44" cy="96" r="2.6"/><circle cx="41" cy="97" r="2.6"/></g>':''}
      </g>
      ${forearm(id)}${forearm(id)}
      <g class="palm">${palm(id,!both)}</g><g class="palm">${palm(id,false)}</g>
      <g class="tool">${props[prop]}
        ${both?mirror(()=>`<g transform="translate(${reach} 0)">${grip(id)}</g>`):grip(id)}
      </g>
    </g>
   </g>
 </svg>`;
}
const rad=Math.PI/180;
const set=(el,t)=>el.setAttribute('transform',t);
function bone(el,x,y,toX,toY,length){
 const dx=toX-x,dy=toY-y;
 const rotation=Math.atan2(-dx,dy)/rad;
 set(el,`translate(${x} ${y}) rotate(${rotation}) scale(1 ${Math.hypot(dx,dy)/length})`);
 return rotation;
}
function bind(el,person,index){
 const $=s=>el.querySelector(s),all=s=>[...el.querySelectorAll(s)];
 const id=person.id,tool=$('.tool'),body=$('.body'),upper=$('.top'),head=$('.head');
 const arms=all('.upperArm'),forearms=all('.forearm'),palms=all('.palm'),legs=all('.leg').map(a=>[...a.children]);
 const both=id===7||id===8;
 const rest=[0,1,-2,-2,1,-3,2,1,-2][id];
 const [gripX,gripY,tilt]=grips[id];
 function arm(n,elbowX,elbowY,x,y){
   bone(arms[n],n?34:-34,143,elbowX,elbowY,37);
   const angle=bone(forearms[n],elbowX,elbowY,x,y,32);
   set(palms[n],`translate(${x} ${y}) rotate(${angle})`);
 }
 function hold(n,x,y){
   const side=n?1:-1;
   // Fold the elbow outwards as the hand comes closer to its shoulder.
   const d=Math.hypot(x-side*34,y-143);
   const bend=Math.sqrt(Math.max(0,36*36-(d*.5)**2));
   const ex=(x+side*34)/2+side*bend*(x>60?.96:.87);
   const ey=(143+y)/2+(34-x*side)*.34+Math.max(0,38-(y-143))*.38;
   arm(n,ex,ey,x,y);
 }
 function pose(t,style,dance,speaking,jump){
   const k=t+index*.55,beat=Math.sin(k),wave=Math.cos(k*.5);
   const ripple=dance&&style===3?Math.max(0,Math.cos(.52*t-index*.72))**4:0;
   const bounce=dance&&style===4?Math.max(0,-Math.cos(t*2))*17:0;
   const sway=dance?(style===2?Math.sign(beat)*.7:beat):speaking?wave*.34:0;
   const bob=dance?(1-Math.cos(k*2))*4:speaking?(beat+1)*1.6:0;
   const lean=sway*(style===0?5:7),dx=sway*7;
   const rise=jump*22+ripple*18+bounce;
   set(body,`translate(0 ${-rise})`);
   set(upper,`translate(${dx} ${bob}) rotate(${lean} 0 216)`);
   set(head,`rotate(${rest+wave*(dance?7:speaking?5:1.7)} 0 116) translate(0 ${speaking?Math.abs(beat)*2:0})`);
   for(let i=0;i<2;i++){
     const side=i?1:-1;
     const lift=dance?Math.max(0,side*beat)*(style===1?24:10):0;
     const ankle=side*(23+(index%3)*2+lift*.54);
     const knee=side*(20+bob*.87)+dx*.45+lift*.57;
     bendLeg(legs[i],id===7,side,side*16+dx,216+bob, knee,267-lift*.5,ankle,314-lift,lift);
   }
   const action=dance||speaking||jump>0;
   const rot=tilt+(action?beat*(both?3.5:6):0);
   if(both){
     const y=gripY+(action?wave*4:0)-ripple*8;
     const x=gripX*Math.cos(rot*rad),offset=gripX*Math.sin(rot*rad);
     hold(0,-x,y-offset);hold(1,x,y+offset);
     set(tool,`translate(0 ${y}) rotate(${rot})`);
   }else{
     const y=gripY-(action?([1,3,4].includes(id)?4:7)*(1+wave):0);
     const x=gripX+(action?beat*2:0);
     const lift=Math.min(1,jump*.84+(dance?(style===3?ripple:Math.max(0,beat)*.88):speaking?Math.max(0,wave)*.63:0));
     // Draw the elbow in as the open palm swings past the next performer.
     const a=(18+index%3*2+lift*24-(id===6?24:18)*Math.sin(lift*Math.PI))*rad,b=(-9+lift*181)*rad;
     const ex=-34-34*Math.sin(a),ey=143+36*Math.cos(a);
     arm(0,ex,ey,ex-25*Math.sin(b),ey+32*Math.cos(b));
     hold(1,x,y);
     set(tool,`translate(${x} ${y}) rotate(${rot})`);
   }
 }
 pose(index,0,false,false,0);
 return pose;
}
return {defs,puppet,bind,bindFace};
})();
