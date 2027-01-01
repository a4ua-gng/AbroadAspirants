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
body:has(main.box){background:#090909}
body:has(main.box) :is(.top,footer,.ask,dialog,main.box>section:not(.bb)){filter:grayscale(1)}
main.box #cover{height:245svh;background:#090909;color:#fff}
#cover .bb-pin{display:grid;grid-template-columns:1fr 1fr;align-items:center;position:sticky;top:0;height:100svh;padding:9svh var(--aa-edge) 10svh;background:radial-gradient(ellipse at 76% 50%,#393939,transparent 51%),#090909;isolation:isolate}
#cover .bb-pin::before,#cover .bb-pin::after,#cover :is(.bb-soft,picture,#film,.bb-open){display:none!important}
#cover .bb-say{position:static;inset:auto;padding:0;margin:0;opacity:1!important;transform:none!important;visibility:visible;grid-area:1/1;max-width:100%;mix-blend-mode:normal}
#cover .bb-say:before,.aa-kicker{content:"AA   /   FLIGHT RECORDER     +     VOL. 01";font:600 clamp(10px,1vw,13px) monospace;letter-spacing:.14em;color:#bcbcbc}
#cover .bb-say h1{font-size:min(8.6vw,16svh);line-height:.95;color:white;max-width:7ch;margin:3svh 0;letter-spacing:-.065em}
#cover .bb-say p{font-size:clamp(15px,1.45vw,21px);color:#ddd;line-height:1.45;margin:0;max-width:38ch}
#cover #random,.aa-library button{background:white;color:black;min-height:46px;height:auto;padding:14px 24px;border-radius:40px;font-size:16px;font-weight:700;border:none;cursor:pointer;margin:3svh 0 0}
#cover .bb-list{position:absolute;bottom:0;left:0;right:0;width:100%;max-width:none;padding:1.6svh var(--aa-edge);opacity:1!important;transform:none!important;display:flex;gap:2vw;overflow:auto;filter:grayscale(1);border-top:1px solid #ffffff33}
#cover .bb-list a{white-space:nowrap;font-size:clamp(13px,1.22vw,18px)}
.aa-stage{grid-area:1/2;perspective:1100px;justify-self:center;width:min(34vw,60svh);position:relative;pointer-events:none}
.aa-stage:after{content:"";position:absolute;width:90%;height:14%;background:#000;left:5%;top:123%;border-radius:50%;filter:blur(20px);z-index:-1}
.aa-cube{position:relative;aspect-ratio:1.65;transform-style:preserve-3d;transform:rotateX(-16deg) rotateY(-29deg);container-name:none;--d:min(17vw,30svh)}
.aa-face{position:absolute;inset:0;border:2px solid #777;border-radius:5px;box-shadow:inset 0 0 0 5px #111,inset 0 0 0 7px #666,inset 0 0 30px #000;background:repeating-linear-gradient(0deg,#ffffff06 0 1px,transparent 1px 3px),linear-gradient(135deg,#464646,#131313 80%);display:grid;place-content:center;text-align:center;font:700 calc(var(--d)*.092)/1.4 monospace;letter-spacing:.1em;color:white;backface-visibility:hidden}
.aa-face:before,.aa-face:after{content:"";position:absolute;left:5%;right:5%;height:6px;background:radial-gradient(circle,#ddd 1px,#666 2px,#111 3px,transparent 4px) left center/8px 8px no-repeat,radial-gradient(circle,#ddd 1px,#666 2px,#111 3px,transparent 4px) right center/8px 8px no-repeat;top:7%}
.aa-face:after{top:auto;bottom:7%}
.aa-face strong{background:#eee;color:#111;padding:.3em .8em;margin:.5em;font:900 1.55em monospace;letter-spacing:-.05em}
.aa-face:nth-child(1){transform:translateZ(calc(var(--d)*.5))}
.aa-face:nth-child(2){transform:rotateY(180deg) translateZ(calc(var(--d)*.5))}
.aa-face:nth-child(3),.aa-face:nth-child(4){inset:0 25%;transform:rotateY(90deg) translateZ(var(--d))}
.aa-face:nth-child(4){transform:rotateY(-90deg) translateZ(var(--d))}
.aa-face:nth-child(n+5){inset:8.75% 0;transform:rotateX(90deg) translateZ(calc(var(--d)/1.65));background:repeating-linear-gradient(90deg,#333 0 3%,#131313 3% 5%)}
.aa-face:nth-child(6){transform:rotateX(-90deg) translateZ(calc(var(--d)/1.65))}
.aa-port{width:calc(var(--d)*.58);aspect-ratio:1;border-radius:50%;background:repeating-conic-gradient(#bbb 0 6deg,#222 6deg 23deg);box-shadow:0 0 0 5px #888,0 0 0 9px #111;outline:1px solid #fff;border:1em solid #191919}
@media(max-aspect-ratio:4/5){
#cover .bb-pin{grid-template-columns:100%;grid-template-rows:auto 1fr;padding-top:max(76px,11svh);background:radial-gradient(ellipse at 50% 65%,#353535,transparent 55%),#090909}
#cover .bb-say h1{font-size:min(11.4vw,8svh);max-width:none;margin:1.8svh 0}
#cover #random{margin-top:1.6svh;padding:10px 18px}
.aa-stage{grid-area:2/1;width:min(58vw,31svh)}
.aa-cube{--d:min(29vw,15.5svh)}
#cover .bb-list{gap:16px}
}
@media(max-height:530px){
#cover .bb-say:before{display:none}
#cover .bb-say h1{font-size:9svh;max-width:none;margin:1svh 0}
#cover .bb-say p{font-size:14px}
#cover .bb-pin{padding-top:16svh}
#cover #random{padding:8px 16px;margin-top:2svh}
}
main.box #bulletins.aa-library{background:#101010;color:#fafafa;padding:clamp(48px,7vw,110px) var(--aa-edge);position:relative}
.aa-library h2{font-size:clamp(42px,6vw,90px);letter-spacing:-.05em;line-height:1.05;margin:18px 0}
.aa-library .aa-sub{font-size:18px;line-height:1.5;color:#ccc;max-width:55ch}
.aa-library .aa-tracks{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,330px),1fr));gap:0 3vw;padding:0;margin:40px 0 0;list-style:none}
.aa-library .aa-track{position:relative;display:grid;align-items:center;gap:15px;grid-template-columns:68px 1fr auto;text-align:left;width:100%;border-radius:0;border-top:1px solid #444;padding:18px 4px;margin:0;height:100%;background:transparent;color:white;line-height:1.22}
.aa-track small{display:block;color:#bbb;margin-top:7px;font:12px/1.4 monospace}
.aa-track i{display:grid;place-items:center;width:66px;height:66px;border-radius:50%;background:linear-gradient(115deg,transparent 20%,#ffffff33 40%,transparent 50%,#ffffff25 64%,transparent 76%),repeating-radial-gradient(#080808 0 2px,#383838 2px 3px);border:1px solid #777;transition:transform .6s}
.aa-track b{font:700 11px/28px monospace;border-radius:50%;width:28px;text-align:center;background:white;color:black}
.aa-library button:hover{background:#ddd}
.aa-library .aa-track:hover,.aa-library .aa-track:focus-visible{background:#222}
.aa-track:hover i,.aa-track:focus-visible i{transform:rotate(60deg)}
.aa-library .aa-ctrl{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.aa-library .aa-ctrl button+button{background:transparent;border:1px solid #777;color:white}
.aa-library button[hidden]{display:none}
dialog.aa-read{margin:auto;background:#171717;color:white;width:min(92vw,560px);max-height:85svh;overflow:auto;padding:clamp(20px,4vw,38px);border:1px solid #555;border-radius:24px}
.aa-read::backdrop{background:#000c}
.aa-read h3{font-size:clamp(26px,4vw,40px);line-height:1.1;margin:18px 0}
.aa-read article{overflow-wrap:anywhere;font-size:18px;line-height:1.5}
.aa-read article :is(p,blockquote,time,cite,b){display:block;margin:12px 0;color:#eee;font-size:inherit;line-height:inherit;transform:none}
.aa-read article :is(time,cite,b){font:14px monospace;color:#bbb;margin-bottom:3px}
.aa-read button{cursor:pointer;background:white;color:black;border-radius:30px;padding:12px 18px;margin:20px 8px 0 0}
body:has(.aa-read[open]){overflow:hidden}
@media(prefers-reduced-motion:reduce){main.box #cover{height:100svh}.aa-track i{transition:none}}
body:has(main.aa-school) .ask{display:none}
body:has(main.aa-school) #top{background:white;color:#17132c}
@media(max-width:820px){
body.aa-cover-visible .ask{display:none}
#cover .bb-list{padding:1svh 12px;display:grid;grid-template-columns:1fr 1fr;gap:0 8px;align-items:center}
#cover .bb-list a{font-size:13px;padding:4px;min-height:32px;height:auto;justify-content:center;text-align:center}
}
@media(min-aspect-ratio:4/5) and (min-height:531px){
#cover .bb-say h1{max-width:none;font-size:min(8.1vw,15svh)}
}
body:has(main.aa-school) #top .menu{background:#302068;color:white}
body:has(main.aa-school) #top::before{display:none}
@media(max-width:480px){
.aa-partner{padding-top:98px}
.aa-partner a{padding:14px 17px;gap:6px 12px}
.aa-terms h2{font-size:25px}
}
`;

function refine() {
const aaPath=location.pathname.replace(/(\.html|\/)$/,'');
if(['','/index','/stories','/lore','/schools'].includes(aaPath)&&!document.querySelector('#aa-layout')){
  document.head.append(el('link',{rel:'stylesheet',href:'/api/aa-layout.css',id:'aa-layout'}));
}
function aaLore(){
  const cover=$('#cover .bb-pin'), pins=$('#bulletins'), cards=$$('#files .inside .card');
  if(!cover||!pins||!cards.length||$('.aa-stage')) return;
  const stage=el('div',{className:'aa-stage','aria-hidden':'true'});
  stage.innerHTML='<div class="aa-cube"><div class="aa-face">ABROAD ASPIRANTS<strong>FLIGHT RECORDER</strong>DO NOT OPEN</div><div class="aa-face">COMMUNITY ARCHIVE<strong>36,802 MSG</strong>AA / 01</div><div class="aa-face"><i class="aa-port"></i></div><div class="aa-face">AA<strong>01</strong></div><div class="aa-face"><strong>BLACK BOX</strong></div><div class="aa-face"></div></div>';
  cover.append(stage);
  document.querySelector('#cover h1').textContent='The Black\u00a0Box';
  new IntersectionObserver(([entry])=>document.body.classList.toggle("aa-cover-visible",entry.isIntersecting)).observe(cover);
  const cube=stage.firstChild;
  let frame=0;
  function rotate(){
    frame=0;
    const r=$('#cover').getBoundingClientRect();
    if(r.bottom<0||r.top>innerHeight)return;
    const t=Math.min(1,Math.max(0,-r.top/Math.max(1,r.height-cover.offsetHeight)));
    cube.style.transform='rotateX('+(-16+11*Math.sin(t*6.283))+'deg) rotateY('+(-29+390*t)+'deg)';
  }
  if(!calm){const schedule=()=>{if(!frame)frame=requestAnimationFrame(rotate)};addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);rotate()}
  $('.bb-say p').textContent='36,802 messages in the group chat. We saved '+cards.length+' moments, from the first flight to the arguments that kept everyone up.';
  const random=$('#random');
  random.textContent='View random';
  const nav=$('.bb-list a[href="#bulletins"]');if(nav)nav.textContent='The records';
  pins.className='aa-library';
  pins.innerHTML='<span class="aa-kicker">SIDE A   /   GROUP CHAT</span><h2>The records</h2><p class="aa-sub">Pick a record to read the original exchange, or let us choose one for you.</p><ul class="aa-tracks"></ul><div class="aa-ctrl"><button type="button">View more</button><button type="button">View random</button></div><p aria-live="polite" class="aa-kicker"></p>';
  const dialog=el('dialog',{className:'aa-read','aria-labelledby':'aa-title'});
  dialog.innerHTML='<div class="aa-kicker"></div><article></article><button type="button">View random</button><button type="button">Close</button>';
  document.body.append(dialog);
  let queue=[],last=-1,count=0;
  const number=i=>String(i+1).padStart(3,'0');
  function read(i){
    last=i;
    const orig=cards[i], copy=orig.cloneNode(true);
    copy.querySelectorAll('button,svg,canvas').forEach(n=>n.remove());
    copy.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));
    const a=dialog.querySelector('article');a.replaceChildren(...copy.childNodes);
    if(!a.querySelector('h3'))a.prepend(el('h3',{},'Record '+number(i)));
    a.querySelector('h3').id='aa-title';
    dialog.firstChild.textContent='AA   /   RECORD '+number(i);
    if(!dialog.open)dialog.showModal();
    dialog.scrollTop=0;
  }
  function shuffle(e){
    e.preventDefault();e.stopImmediatePropagation();
    if(!queue.length)queue=cards.map((_,i)=>i);
    let k=Math.floor(Math.random()*queue.length);
    if(queue[k]===last&&queue.length>1)k=(k+1)%queue.length;
    read(queue.splice(k,1)[0]);
  }
  random.addEventListener('click',shuffle,true);
  dialog.querySelector('button').onclick=shuffle;
  dialog.lastChild.onclick=()=>dialog.close();
  const [more,pick]=pins.querySelectorAll('button');pick.onclick=shuffle;
  const groups=$$('#files .inside').map(n=>[...n.querySelectorAll('.card')]);
  const order=[];while(groups.some(g=>g.length))for(const g of groups)if(g.length)order.push(cards.indexOf(g.shift()));
  function batch(focus){
    const first=count;
    for(const i of order.slice(count,count+12)){
      const c=cards[i],title=c.querySelector('h3')?.textContent||'Record '+number(i);
      const btn=el('button',{type:'button',className:'aa-track'},el('i',{},el('b',{},number(i))),el('span',{},title,el('small',{},c.querySelector('time')?.textContent||'Group archive')),el('span',{'aria-hidden':'true'},'↗'));
      btn.onclick=()=>read(i);$('.aa-tracks').append(el('li',{},btn));count++;
    }
    more.hidden=count>=cards.length;
    pins.lastChild.textContent=count+' / '+cards.length+' records';
    if(focus)$$('.aa-track')[first]?.focus();
  }
  more.onclick=()=>batch(true);batch(false);
}
if(aaPath==='/lore'){
  if(document.readyState==='complete')aaLore();else addEventListener('DOMContentLoaded',aaLore,{once:true});
  addEventListener('load',aaLore,{once:true});
}
if(aaPath==='/schools'){
  function partnership(){
    const main=$('main');
    if(!main||main.querySelector('.aa-partner'))return;
    main.className='aa-school';
    main.innerHTML=`<div class="aa-partner">
<h1>School partnerships</h1>
<div class="aa-terms">
<section><h2>What we offer</h2><p>Each month, we send your school a free bulletin with scholarships, exchanges and competitions, including deadlines and application links.</p><p>Students can bring their questions to weekly Q&A sessions with peers who’ve applied.</p></section>
<section><h2>What we ask from your school</h2><p>Choose a teacher to stay in touch with us and share the bulletin with students.</p><p>Tell us which opportunities your students want and what makes applying difficult. We’ll use that feedback to plan upcoming bulletins and Q&As.</p></section>
</div>
<a href="mailto:abroadaspirants343@gmail.com?subject=School%20partnership">Email us <span>abroadaspirants343@gmail.com ↗</span></a>
</div>
`;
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
