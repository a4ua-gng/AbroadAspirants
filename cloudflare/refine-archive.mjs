// Production patch for the Cloudflare Worker serving abroadaspirant.in.
// Apply to the existing index.js module, preserving assets, bindings and routing.
// The repository root is a separate, older site. Do not replace the static asset bundle.
import { readFileSync, writeFileSync } from 'node:fs';
const css = ':root{--aa-edge:clamp(20px,5vw,86px)}\n#home .say,.log-top>.wrap,.top:has(+main) {padding-inline:var(--aa-edge)}\n.log-top>.wrap h1{margin-left:0;font-size:min(11.5vw,21svh,11rem);line-height:1.04}\n.log-top>.wrap{padding-block:clamp(85px,16svh,150px) clamp(32px,7svh,90px)}\n.log-top>.wrap p{font-size:clamp(16px,min(2vw,3.2svh),22px);max-width:58ch}\n@media(max-height:820px){\n#home .say{padding-block:clamp(62px,12svh,100px) 6svh}\n#home .say :is(h1,h2){font-size:clamp(30px,min(6.4vw,9.2svh),76px);line-height:1.03}\n#home .say>p{margin-top:2svh;font-size:clamp(15px,2.6svh,20px);line-height:1.35}\n#home .pings{margin-top:2.5svh;gap:1svh}\n#home .pings li{padding:1svh 12px;font-size:clamp(14px,2.4svh,18px);line-height:1.25;margin:0}\n#home .pings b{font-size:clamp(12px,2.1svh,15px);line-height:1.18}\n#home .acts{margin-top:2svh}\n}\n@media(max-height:480px) and (min-width:680px){\n#home .pings{display:grid;grid-template-columns:1fr 1fr}\n#home .pings li{max-width:100%}\n}\n@media(min-width:981px) and (max-width:1350px){\n#top.top{padding-inline:var(--aa-edge)}\n#top #nav{gap:1.45vw}\n#top #nav a{font-size:clamp(14px,1.32vw,18px)}\n}\n@media(prefers-reduced-motion:no-preference){\n#cover .bb-pin{isolation:isolate;contain:paint}\n#cover #film{transform:translateZ(0);backface-visibility:hidden}\n#cover .bb-say,#cover .bb-open{will-change:transform,opacity}\n}\n@media(max-width:820px){body.aa-cover-visible .ask{display:none}}\nbody:has(.aa-school) .ask{display:none}\nbody:has(.aa-school) #top{background:white;color:#19172a}\nbody:has(.aa-school) #top .menu{background:#241b4d;color:white}\nbody:has(.aa-school) #top::before{display:none}\n.aa-school{color:#19182b;background:#fff}\n.aa-school *{box-sizing:border-box}\n.aa-school .sp-inner{width:min(89%,1240px);margin:auto}\n.aa-school :is(h1,h2,h3,p){margin:0;letter-spacing:normal}\n.aa-school :is(h1,h2){letter-spacing:-.055em;text-wrap:balance}\n.aa-school p{font-size:clamp(16px,1.36vw,20px);line-height:1.5}\n.aa-school button{cursor:pointer;font:inherit;border:none;background:none;color:inherit}\n.aa-school :focus-visible{outline:3px solid #458fff;outline-offset:3px}\n.sp-hero{position:relative;isolation:isolate;color:white;background:#162443;margin-top:0;padding-top:84px}\n.sp-images,.sp-images img,.sp-images:after{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\n.sp-images{z-index:-1;overflow:hidden;top:80px;height:calc(100% - 80px)}\n.sp-images img{opacity:0;transition:opacity 1s}\n.sp-images .sp-active{opacity:1}\n.sp-images:after{content:"";background:linear-gradient(90deg,#080f24dd,rgba(7,15,33,.62) 38%,transparent 88%),linear-gradient(0deg,#060d21a8,transparent 42%)}\n.sp-front{padding:clamp(54px,8vh,100px) 0 26px}\n.aa-school .sp-tag{font:600 12px/1.5 monospace;letter-spacing:.11em;text-transform:uppercase}\n.aa-school .sp-front h1{font-size:clamp(52px,7.3vw,110px);line-height:.99;margin:23px 0;color:white}\n.sp-front p{max-width:540px;color:#f8faff}\n.aa-school .sp-actions,.sp-reel,.sp-reel div,.sp-types{display:flex;align-items:center;gap:12px}\n.aa-school .sp-actions{margin-top:28px;flex-wrap:wrap}\n.aa-school .sp-actions :is(a,button){font-size:16px;font-weight:650;line-height:1.25;padding:15px 23px;border:1px solid #ffffff88;border-radius:40px;color:white;text-decoration:none;display:inline-flex;justify-content:center}\n.aa-school .sp-actions a:first-child{background:white;color:#16172b}\n.aa-school .sp-actions :is(a,button):hover{box-shadow:0 0 0 3px #9baafe}\n.sp-reel{justify-content:space-between;border-top:1px solid #ffffff50;margin-top:clamp(42px,7vh,86px);padding-top:18px;font-size:15px}\n.sp-reel div{gap:6px}\n.aa-school .sp-reel button{background:#09142c77;border:1px solid #ffffff88;border-radius:40px;height:42px;min-width:42px;font-size:19px}\n.aa-school .sp-reel button:nth-child(2){font-size:14px;min-width:72px}\n.aa-school .sp-reel button:hover{background:#111b37}\n.aa-school #bulletins{padding-block:clamp(46px,6vw,90px);scroll-margin-top:72px}\n#bulletins .sp-tag{color:#543bb4}\n.aa-school h2{font-size:clamp(36px,4.6vw,70px);line-height:1.07;margin:12px 0 16px}\n.aa-school #bulletins>p{max-width:64ch;color:#4e5363}\n.sp-studio{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:clamp(25px,5vw,80px);margin-top:38px}\n.sp-studio>*{min-width:0}\n.sp-preview{background:#edeffc;background-image:radial-gradient(#c4c9e0 1px,transparent 1px);background-size:15px 15px;border-radius:25px;padding:clamp(22px,3vw,50px);display:grid;place-items:center}\n.aa-school .sp-preview canvas{position:static;display:block;width:min(100%,410px);height:auto;aspect-ratio:4/5;box-shadow:0 10px 32px #151d4933;max-width:100%}\n.sp-types{gap:4px;padding:5px;background:#f0eff8;border-radius:36px}\n.aa-school .sp-types button{flex:1;padding:13px 3px;border-radius:32px;font-size:clamp(13px,1.1vw,16px);font-weight:600}\n.sp-types button[aria-pressed=true]{background:#282057;color:white}\n.sp-edit label{display:block;font-size:15px;font-weight:600;margin-top:19px;min-width:0}\n.sp-line{display:grid;grid-template-columns:1fr 1fr;gap:14px}\n.sp-edit input{display:block;width:100%;background:#fff;border:1px solid #cfd1de;border-radius:10px;margin-top:7px;line-height:1.45;font-family:inherit;font-size:16px;font-weight:400;color:#1a1930;padding:13px}\n.aa-school .sp-actions button{background:#30206e;border-color:#30206e}\n.aa-school .sp-actions button+button{background:white;color:#30206e}\n.sp-edit small{display:block;font-size:13px;color:#555b72;margin-top:13px}\n.sp-join{background:#161735;color:white;padding:60px 0}\n.sp-join .sp-inner{display:grid;grid-template-columns:1fr 1fr;gap:24px 65px}\n.sp-join h2,.sp-join a{grid-column:1/-1}\n.sp-join h3{font-size:24px;margin-bottom:12px}\n.sp-join p{color:#dee1fa}\n.sp-join a{color:white;font-size:clamp(15px,2.3vw,30px);text-decoration:underline;text-underline-offset:6px;overflow-wrap:anywhere;justify-self:start}\n@media(max-width:850px){\n.sp-studio,.sp-join .sp-inner{grid-template-columns:1fr}\n.aa-school .sp-inner{width:90%}\n.sp-hero{padding-top:72px}\n.sp-images{top:72px;height:calc(100% - 72px)}\n.sp-images:after{background:linear-gradient(0deg,#080f24ce,rgba(6,15,32,.42) 90%)}\n.sp-front{padding:100px 0 20px}\n.aa-school .sp-front h1{font-size:clamp(40px,10.6vw,72px);margin:18px 0}\n.aa-school .sp-tag{font-size:10px;letter-spacing:.07em}\n.aa-school .sp-actions{gap:8px}\n.aa-school .sp-actions :is(a,button){font-size:14px;padding:14px 12px}\n.sp-reel{font-size:13px;gap:6px}\n.sp-reel div{gap:4px}\n.sp-reel span{max-width:50%}\n.sp-studio{margin-top:24px}\n.aa-school .sp-types button{font-size:clamp(11px,3.1vw,15px)}\n.sp-line{gap:8px}\n.sp-edit input{padding:12px 9px}\n}\n@media(prefers-reduced-motion:reduce){.sp-images img{transition:none}}\n@media print{\nbody:has(.aa-school)>:not(main),.aa-school>:not(#bulletins),.aa-school #bulletins>:not(.sp-studio),.aa-school .sp-edit{display:none!important}\nbody:has(.aa-school),.aa-school,.aa-school #bulletins,.sp-studio,.sp-preview{display:block!important;padding:0!important;margin:0!important;width:100%!important;background:white!important}\n.aa-school .sp-preview canvas{width:100%!important;max-height:95vh!important;object-fit:contain;box-shadow:none!important}\n}\nmain.aa-school .sp-front p,main.aa-school .sp-join p{color:#f6f7ff!important;opacity:1!important}\nmain.aa-school .sp-front p{text-shadow:0 1px 5px #071123}\n@media screen and (max-width:850px){\n.sp-studio{gap:0}\n.sp-studio .sp-edit{display:contents}\n.sp-studio .sp-preview{grid-row:2;margin-top:18px;padding:16px}\n.aa-school .sp-preview canvas{width:min(100%,300px)}\n.sp-studio .sp-types{grid-row:1}\n.sp-studio .sp-edit small{margin-bottom:10px}\n}\n';
function refine(){
const aaPath=location.pathname.replace(/(\.html|\/)$/,'');
if(['','/index','/stories','/lore','/schools'].includes(aaPath)&&!document.querySelector('#aa-layout')){
  document.head.append(el('link',{rel:'stylesheet',href:'/api/aa-layout.css',id:'aa-layout'}));
}

if(aaPath==='/lore'){
  const pin=$('#cover .bb-pin');
  if(pin){
    new IntersectionObserver(([entry])=>document.body.classList.toggle('aa-cover-visible',entry.isIntersecting)).observe(pin);
    if(!calm && !navigator.connection?.saveData){
      const dir=matchMedia('(max-width:820px)').matches?'film-m':'film';
      const frames=[];
      for(let i=1;i<=5;i++){
        const img=new Image();
        img.decoding='async';
        img.src='/assets/lore/'+dir+'/0'+i+'.webp';
        frames.push(img);
        img.decode().catch(()=>{});
      }
      const release=new IntersectionObserver(([entry])=>{
        if(entry.boundingClientRect.bottom<0){frames.length=0;release.disconnect()}
      });
      release.observe(pin);
    }
  }
}
if(aaPath==='/schools'){
 function schools(){
  const main=$('main');
  if(!main||main.querySelector('.sp-hero'))return;
  document.title='School partnerships & free bulletin templates | Abroad Aspirants';
  main.className='aa-school';
  main.innerHTML=`
  <section class="sp-hero">
   <div class="sp-images"></div>
   <div class="sp-inner sp-front">
    <div class="sp-tag">Abroad Aspirants &nbsp; / &nbsp; School partnerships</div>
    <h1>Your students<br>could be here.</h1>
    <p>Bring scholarships, exchanges and competitions to your school with a free monthly bulletin and weekly student Q&As.</p>
    <div class="sp-actions"><a href="#bulletins">Create a bulletin ↓</a><a href="mailto:abroadaspirants343@gmail.com?subject=School%20partnership">Partner with us ↗</a></div>
    <div class="sp-reel"><span></span><div><button aria-label="Previous photo">←</button><button></button><button aria-label="Next photo">→</button></div></div>
   </div>
  </section>
  <section id="bulletins" class="sp-inner">
    <div class="sp-tag">Free templates &nbsp; / &nbsp; For teachers</div>
    <h2>Make a school bulletin</h2>
    <p>Choose a template and add an opportunity. Download the poster for your class group or print it for the noticeboard.</p>
    <div class="sp-studio">
     <div class="sp-edit">
      <div class="sp-types" role="group" aria-label="Bulletin templates"></div>
      <label>School name<input maxlength="65" placeholder="Your school"></label>
      <label>Programme name<input maxlength="80" placeholder="Add the programme title"></label>
      <div class="sp-line"><label>Who can apply<input maxlength="36" placeholder="e.g. Classes 9–12"></label><label>Deadline<input maxlength="35" placeholder="Date and time zone"></label></div>
      <label>Official link or school contact<input maxlength="110" placeholder="Application URL or email"></label>
      <div class="sp-actions"><button id="sp-save">Download PNG ↓</button><button id="sp-print">Print / PDF</button></div>
      <small role="status">Your edits stay in this browser tab.</small>
     </div>
     <div class="sp-preview"><canvas width="1600" height="2000" role="img" aria-label="Bulletin preview"></canvas></div>
    </div>
  </section>
  <section class="sp-join"><div class="sp-inner">
   <h2>Partner with us</h2>
   <div><h3>What we offer</h3><p>We send a free monthly roundup of opportunities with deadlines and application links. Students can ask past applicants questions every week.</p></div>
   <div><h3>Your school’s role</h3><p>Choose a teacher to share the bulletin and tell us what your students want to explore. Their questions help us plan the next session.</p></div>
   <a href="mailto:abroadaspirants343@gmail.com?subject=School%20partnership">abroadaspirants343@gmail.com ↗</a>
  </div></section>`;
  $('#top')?.classList.add('solid');
  const shots=[['pyramid','Giza, Egypt'],['campus','The GrEEK Campus, Cairo'],['daly','Daly College, Indore'],['nightflight','Above the city'],['rooftops','Cairo, Egypt']];
  const gallery=$('.sp-images'),reel=$('.sp-reel'),[prev,pause,next]=$$('.sp-reel button');
  let active=0,playing=!calm;
  const src=name=>'/assets/real/'+name+'.webp';
  const images=shots.map(([file,title],i)=>{
   const image=el('img',{alt:title,decoding:'async',fetchPriority:i?'low':'high',src:src(file)});
   gallery.append(image);return image;
  });
  function show(i){
    active=(i+shots.length)%shots.length;
    images.forEach((im,n)=>{im.classList.toggle('sp-active',n===active);im.setAttribute('aria-hidden',String(n!==active))});
    reel.firstChild.textContent='0'+(active+1)+' / 05   ·   '+shots[active][1];
  }
  function play(value){playing=value;pause.textContent=value?'Pause':'Play'}
  prev.onclick=()=>{play(false);show(active-1)};
  next.onclick=()=>{play(false);show(active+1)};
  pause.onclick=()=>play(!playing);
  show(0);play(playing);
  setInterval(()=>{const n=(active+1)%shots.length;if(playing&&!document.hidden&&images[n].naturalWidth&&scrollY<gallery.offsetHeight)show(n)},5500);
  const themes=[
   ['Exchange','A term abroad','Explore a new classroom, meet a host community and find out how to apply.','pyramid','#173c84'],
   ['Scholarship','Study funding','Check what the award covers and gather your documents before the deadline.','library','#492b86'],
   ['Competition','Take the challenge','Read the rules, check the team size and plan your first submission.','track','#085a50']
  ];
  const canvas=$('.sp-preview canvas'),ctx=canvas.getContext('2d'),fields=$$('.sp-edit input'),status=$('.sp-edit small');
  const logo=new Image();logo.src='/assets/brand/logo-180.png';
  const covers=themes.map(t=>{const im=new Image();im.src=src(t[3]);return im});
  let index=0;
  function draw(){
   const [topic,title,info,,ink]=themes[index],img=covers[index];
   const [school,name,who,due,url]=fields.map(n=>n.value.trim());
   ctx.setTransform(2,0,0,2,0,0);
   const box=(c,x,y,w,h)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
   function line(str,x,y,size,max,color=ink,bold=700){
    ctx.font=bold+' '+size+'px Arial, sans-serif';ctx.fillStyle=color;
    ctx.fillText(str,x,y,max);
   }
   function wrap(str,y,size,rows,max=692,color=ink,weight=700){
    let lines=[];
    do{
     ctx.font=weight+' '+size+'px Arial, sans-serif';lines=[''];
     for(const word of str.split(/\s+/)){
      const n=lines.length-1,s=(lines[n]+' '+word).trim();
      if(lines[n]&&ctx.measureText(s).width>max)lines.push(word);else lines[n]=s;
     }
     if(lines.length<=rows)break;
     size-=2;
    }while(size>14);
    lines.forEach((s,i)=>line(s,54,y+i*size*1.16,size,max,color,weight));
   }
   box('#fff',0,0,800,1000);
   if(logo.naturalWidth)ctx.drawImage(logo,44,15,74,81);
   line('Abroad Aspirants',128,49,25,560);line(school||'Your school',128,79,21,610,'#374154',500);
   box(ink,0,110,800,290);
   if(img.naturalWidth){
    const ratio=Math.max(800/img.naturalWidth,290/img.naturalHeight);
    ctx.save();ctx.beginPath();ctx.rect(0,110,800,290);ctx.clip();
    ctx.drawImage(img,(800-img.naturalWidth*ratio)/2,255-img.naturalHeight*ratio/2,img.naturalWidth*ratio,img.naturalHeight*ratio);ctx.restore();
   }
   box(ink,0,355,340,66);line(topic.toUpperCase(),54,398,24,275,'white');
   wrap(name||title,495,57,2);
   wrap(info,626,26,2,692,'#374154',400);
   box('#e4e5eb',54,695,692,2);
   line('WHO CAN APPLY',54,740,18,310);line('DEADLINE',421,740,18,310);
   line(who||'Add eligibility',54,783,27,330,'#151827');line(due||'Add the closing date',421,783,27,325,'#151827');
   box(ink,0,835,800,165);
   line('APPLICATION DETAILS',54,886,19,680,'white');
   const contact=url||'Add an official link or school contact';
   const segments=contact.length>54?[contact.slice(0,54),contact.slice(54)]:[contact];
   segments.forEach((s,i)=>line(s,54,930+32*i,27,692,'white',500));
   canvas.setAttribute('aria-label',[school,topic,name||title,info,who,due,url].filter(Boolean).join('. '));
  }
  const tabs=themes.map(([title],i)=>{
   const b=el('button',{type:'button',onclick:()=>choose(i)},title);
   $('.sp-types').append(b);return b;
  });
  function choose(i){index=i;tabs.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));draw()}
  fields.forEach(f=>f.oninput=draw);
  [logo,...covers].forEach(img=>img.onload=draw);
  choose(0);
  async function render(){
   try{await Promise.all([logo.decode(),covers[index].decode()]);draw();status.textContent='Ready to share. Check the details before posting.';return true}
   catch{status.textContent='The image could not load. Please refresh and try again.';return false}
  }
  $('#sp-save').onclick=async()=>{if(await render())el('a',{download:'AA-'+themes[index][0]+'.png',href:canvas.toDataURL('image/png')}).click()};
  $('#sp-print').onclick=async()=>{if(await render())window.print()};
 }
 if(document.readyState==='complete')schools();else addEventListener('DOMContentLoaded',schools,{once:true});
}
}
const input = readFileSync(process.argv[2], 'utf8');
const marker = '// AA refinement';
const route = '  if (Object.hasOwn(UPDATED_MODULES';
const base = input.split(marker)[0].replace(/  \/\/ BEGIN AA[\s\S]*?  \/\/ END AA\n/,'');
if (!base.includes(route) || !base.includes('const UPDATED_MODULES =')) throw Error('Unexpected Worker source');
const handler = `  // BEGIN AA
  if(url.pathname==='/api/aa-layout.css')return new Response(aaCss,{headers:{'Content-Type':'text/css; charset=utf-8','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'}});
  // END AA
`;
const client = refine.toString().split('{').slice(1).join('{').slice(0,-1);
const output = base.replace(route,()=>handler+route).replace('2026-12-30-scroll-stability','2027-01-01-archive')
 + '\n'+marker+'\nconst aaCss='+JSON.stringify(css.trimStart())+';\nUPDATED_MODULES["/site.js"]+='+JSON.stringify(client.trimEnd()+'\n')+';\n';
writeFileSync(process.argv[3],output,{flag:'wx'});

