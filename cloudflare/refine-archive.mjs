// Production patch for the Cloudflare Worker serving abroadaspirant.in.
// Apply to the existing index.js module, preserving assets, bindings and routing.
// The repository root is a separate, older site. Do not replace the static asset bundle.
import { readFileSync, writeFileSync } from 'node:fs';
const css = `
:root{--aa-edge:clamp(20px,5vw,86px)}
#home .say,.log-top>.wrap,.top:has(+main) {padding-inline:var(--aa-edge)}
.log-top>.wrap h1{margin-left:0;font-size:min(11.5vw,21svh,11rem);line-height:1.04}
.log-top>.wrap{padding-block:clamp(85px,16svh,150px) clamp(32px,7svh,90px)}
.log-top>.wrap p{font-size:clamp(16px,min(2vw,3.2svh),22px);max-width:58ch}
@media(max-height:820px){
#home .say{padding-block:clamp(62px,12svh,100px) 6svh}
#home .say :is(h1,h2){font-size:clamp(30px,min(6.4vw,9.2svh),76px);line-height:1.03}
#home .say>p{margin-top:2svh;font-size:clamp(15px,2.6svh,20px);line-height:1.35}
#home .pings{margin-top:2.5svh;gap:1svh}
#home .pings li{padding:1svh 12px;font-size:clamp(14px,2.4svh,18px);line-height:1.25;margin:0}
#home .pings b{font-size:clamp(12px,2.1svh,15px);line-height:1.18}
#home .acts{margin-top:2svh}
}
@media(max-height:480px) and (min-width:680px){
#home .pings{display:grid;grid-template-columns:1fr 1fr}
#home .pings li{max-width:100%}
}
@media(min-width:981px) and (max-width:1350px){
#top.top{padding-inline:var(--aa-edge)}
#top #nav{gap:1.45vw}
#top #nav a{font-size:clamp(14px,1.32vw,18px)}
}
.aa-school{background:#f8f8ff;color:#17132c}
.aa-partner{max-width:1240px;margin:auto;padding:clamp(110px,16vh,175px) var(--aa-edge) 90px}
.aa-partner h1{font-size:clamp(40px,7.1vw,100px);letter-spacing:-.055em;line-height:1.06;margin:0}
.aa-terms{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,350px),1fr));gap:clamp(26px,5vw,80px);margin:clamp(32px,5vw,76px) 0}
.aa-terms section{border-top:2px solid #5b46de;padding-top:22px}
.aa-terms h2{font-size:clamp(25px,2.35vw,34px);letter-spacing:-.04em;line-height:1.14}
.aa-terms p{font-size:clamp(16px,1.38vw,20px);line-height:1.55;margin:16px 0 0;color:#454059}
.aa-partner a{display:inline-flex;align-items:center;flex-wrap:wrap;gap:6px 24px;background:#302068;color:white;padding:18px 24px;border-radius:22px;font-weight:700;max-width:100%}
.aa-partner a:hover{background:#4e37ad}
.aa-partner span{font-size:clamp(13px,1.25vw,18px);font-weight:500;overflow-wrap:anywhere}
body:has(main.aa-school) .ask{display:none}
body:has(main.aa-school) #top{background:white;color:#17132c}
body:has(main.aa-school) #top .menu{background:#302068;color:white}
body:has(main.aa-school) #top::before{display:none}
@media(max-width:480px){
.aa-partner{padding-top:98px}
.aa-partner a{padding:14px 17px;gap:6px 12px}
.aa-terms h2{font-size:25px}
}
@media(prefers-reduced-motion:no-preference){
#cover .bb-pin{isolation:isolate;contain:paint}
#cover #film{transform:translateZ(0);backface-visibility:hidden}
#cover .bb-say,#cover .bb-open{will-change:transform,opacity}
}
@media(max-width:820px){body.aa-cover-visible .ask{display:none}}
.aa-partner{padding-top:clamp(98px,13vh,145px)}
.aa-partner h1{font-size:clamp(38px,6.2vw,84px)}
.aa-partner .aa-terms{display:grid;grid-template-columns:1.06fr 1fr;align-items:center;gap:4vw;margin:34px 0}
.aa-photo{margin:0;position:relative;overflow:hidden;border-radius:24px;background:#282143;isolation:isolate}
.aa-photo img{display:block;width:100%;height:clamp(300px,31vw,420px);object-fit:cover}
.aa-photo figcaption{position:absolute;inset:auto 0 0;padding:60px 22px 20px;background:linear-gradient(transparent,#0c071dcc);color:white;font-size:15px;font-weight:600}
.aa-switch{display:flex;background:#e9e6f7;border-radius:30px;padding:5px;margin-bottom:26px}
.aa-switch button{flex:1;padding:12px 6px;border:0;border-radius:28px;color:#352761;background:transparent;font:inherit;font-size:15px;font-weight:700;cursor:pointer}
.aa-switch button[aria-pressed=true]{background:#302068;color:white}
.aa-terms .aa-copy section{border:0;padding:0}
.aa-terms .aa-copy section[hidden]{display:none}
.aa-copy a{margin-top:22px;padding:15px 18px;gap:6px 12px}
.aa-copy a span{font-size:14px}
@media(max-width:800px){
.aa-partner .aa-terms{grid-template-columns:1fr;gap:20px;margin-top:22px}
.aa-photo img{height:clamp(165px,44vw,260px)}
.aa-switch{margin-bottom:18px}
.aa-terms p{margin-top:10px}
.aa-copy a span{font-size:13px}
}
.aa-intro{margin-top:14px;font-size:clamp(16px,1.55vw,22px);color:#494268}
.aa-photo figcaption{width:100%;background:linear-gradient(transparent,rgba(9,5,29,.94));padding:55px 20px 20px}
.aa-photo strong{display:block;font-size:clamp(20px,2.15vw,32px);line-height:1.12;margin-top:6px;letter-spacing:-.035em}
.aa-bar{position:absolute;right:12px;top:12px;display:flex;gap:4px}
.aa-bar button,.aa-sample button{border:none;border-radius:30px;color:white;background:#17132ce6;cursor:pointer;min-height:42px;min-width:42px;padding:0 12px;font-weight:700}
.aa-bar button:hover,.aa-sample button:hover{background:#6242c6}
.aa-sample{border-block:1px solid #cbc5df;padding:18px 0}
.aa-sample summary{cursor:pointer;font-size:clamp(18px,2vw,25px);font-weight:700}
.aa-paper{max-width:740px;margin:24px auto;background:white;padding:clamp(16px,4vw,48px);border-top:6px solid #51369b}
.aa-paper img{display:block;margin-bottom:12px}
.aa-paper label,.aa-paper p,.aa-paper b{display:block;margin:14px 0}
.aa-paper h2{font-size:clamp(25px,3vw,38px);line-height:1.12}
.aa-paper input,.aa-paper select{display:block;box-sizing:border-box;width:100%;padding:12px;border-radius:10px;border:1px solid #bdb7d6;font:inherit;color:#282143;background:#faf9ff}
.aa-sample button{display:block;margin:auto;padding:10px 22px}
.aa-print{display:none}
@media(max-width:800px){.aa-photo img{height:clamp(210px,54vw,290px)}}
@media print{
body:has(.aa-school) > :not(main),.aa-partner>:not(.aa-sample),.aa-sample :is(summary,button,input,select){display:none!important}
html,body,main.aa-school,.aa-partner,.aa-sample,.aa-paper{background:white!important;padding:0!important;margin:0!important;max-width:none!important;height:auto!important;overflow:visible!important}
.aa-paper{font-size:12pt}.aa-print{display:block;font-weight:bold;overflow-wrap:anywhere}
}
`;

function refine() {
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
  function partnership(){
    const main=$('main');
    if(!main||main.querySelector('.aa-partner'))return;
    main.className='aa-school';
    main.innerHTML=`<div class="aa-partner">
<h1>School partnerships</h1><p class="aa-intro">A notice on your school board could be someone’s first step abroad.</p>
<div class="aa-terms">
<section><h2>What we offer</h2><p>Each month, we send your school a free bulletin with scholarships, exchanges and competitions, including deadlines and application links.</p><p>Students can bring their questions to weekly Q&A sessions with peers who’ve applied.</p></section>
<section><h2>What we ask from your school</h2><p>Choose a teacher to stay in touch with us and share the bulletin with students.</p><p>Tell us which opportunities your students want and what makes applying difficult. We’ll use that feedback to plan upcoming bulletins and Q&As.</p></section>
</div>
<a href="mailto:abroadaspirants343@gmail.com?subject=School%20partnership">Email us <span>abroadaspirants343@gmail.com ↗</span></a>
</div>
`;
    const terms=main.querySelector('.aa-terms'), sections=[...terms.children];
    const photo=el('img',{alt:'',decoding:'async'}),caption=el('figcaption');
    const figure=el('figure',{className:'aa-photo'},photo,caption);
    const controls=el('div',{className:'aa-switch',role:'group','aria-label':'Partnership details'});
    const copy=el('div',{className:'aa-copy'},controls,...sections,main.querySelector('.aa-partner>a'));
    terms.replaceChildren(figure,copy);
    const photos=[
      ['campus','The painted wall of the GrEEK Campus','The GrEEK Campus · Cairo'],
      ['innovators','AFS Global STEM Innovators programme screen','Global STEM Innovators · Pune'],
      ['pyramid','A pyramid under a clear sky','Giza · Egypt'],
      ['daly','Daly College after dark','Daly College · Indore'],
      ['nightflight','City lights from an aeroplane window','A first flight abroad']
    ];
    const bar=el('div',{className:'aa-bar'}),place=el('span');
    figure.append(bar);
    caption.append(place,el('strong',{},'Your students could be here.'));
    let current=0,playing=!calm;
    function frame(i){
      current=(i+photos.length)%photos.length;
      const [src,alt,label]=photos[current];
      photo.src='/assets/real/'+src+'.webp';photo.alt=alt;
      place.textContent='0'+(current+1)+' / 05   ·   '+label;
      if(!calm)photo.animate([{opacity:.5,transform:'scale(1.04)'},{opacity:1,transform:'scale(1)'}],{duration:600,easing:'ease-out'});
    }
    const pause=el('button',{type:'button'});
    function play(on){playing=on;pause.textContent=on?'Pause':'Play'}
    pause.onclick=()=>play(!playing);
    function arrow(step,label){return el('button',{type:'button','aria-label':label,onclick:()=>{play(false);frame(current+step)}},step<0?'←':'→')}
    bar.append(arrow(-1,'Previous photo'),pause,arrow(1,'Next photo'));
    play(playing);frame(0);
    setInterval(()=>{if(playing&&!document.hidden&&!figure.matches(':hover,:focus-within'))frame(current+1)},4800);
    const preview=el('details',{className:'aa-sample'});
    preview.innerHTML='<summary>Try a school bulletin template</summary><div class="aa-paper"><img src="/assets/brand/logo-180.png" alt="Abroad Aspirants" width="65" height="71"><b>Abroad Aspirants · Student opportunities</b><label>School name<input maxlength="85" placeholder="Your school"></label><label>Choose a topic<select><option>Exchanges</option><option>Scholarships</option><option>Competitions</option></select></label><h2></h2><p></p><label>Programme name<input placeholder="Add an opportunity"></label><label>Deadline<input placeholder="Day, month and time zone"></label><label>Official application link<input placeholder="https://"></label><p>Check eligibility, costs and deadlines on the official programme website before applying.</p><b>Abroad Aspirants · abroadaspirant.in</b></div><button type="button">Print or save as PDF</button>';
    main.firstElementChild.append(preview);
    const topic=preview.querySelector('select');
    function change(){
      const [title,body]=[
        ['Could you spend a term abroad?','Ask your teacher about exchange dates, host families and travel funding. Bring one question to our next student Q&A.'],
        ['What could a scholarship cover?','Check whether tuition, housing and travel are included. Ask a teacher early if you need a recommendation.'],
        ['What would your team build?','Find a teammate, read the challenge and agree on a first idea. Check the team size and submission rules together.']
      ][topic.selectedIndex];
      preview.querySelector('h2').textContent=title;preview.querySelector('p').textContent=body;
    }
    topic.onchange=change;change();
    preview.querySelector('button').onclick=()=>window.print();
    preview.querySelectorAll('input,select').forEach(input=>{
      const printable=el('span',{className:'aa-print'});
      input.after(printable);
      input.oninput=()=>printable.textContent=input.value||'________________________';
      input.oninput();
    });
    const slides=[['What we offer'],['Your school’s role']];
    function select(i){
      sections.forEach((panel,j)=>{
        panel.hidden=j!==i;
        controls.children[j].setAttribute('aria-pressed',String(j===i));
      });
      if(!calm)for(const node of [sections[i]])node.animate([{opacity:.6,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:240,easing:'ease-out'});
    }
    slides.forEach(([label],i)=>{
      sections[i].id='aa-panel-'+i;
      controls.append(el('button',{type:'button',onclick:()=>select(i),'aria-controls':sections[i].id},label));
    });
    select(0);
    document.title='School partnerships | Abroad Aspirants';
    $('#top')?.classList.add('solid');
  }
  if(document.readyState==='complete')partnership();else addEventListener('DOMContentLoaded',partnership,{once:true});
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
