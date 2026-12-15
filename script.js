/* Page behaviour. Content lives in data.js; edit text there. */
const $=(s,e=document)=>e.querySelector(s),sl=ms=>new Promise(r=>setTimeout(r,ms)),cl=(v,a,b)=>Math.max(a,Math.min(b,v));

$('#logo').innerHTML=[...'Aafi.'].map((c,i)=>`<span style="transition-delay:${i*70}ms">${c}</span>`).join('');

$('#big').innerHTML=[...'Aafi Barek'].map(c=>c==' '?' ':`<span class="L">${c}</span>`).join('');

$('#top').onclick=e=>{e.preventDefault();scrollTo({top:0,behavior:'smooth'})};

/* ---- Hero entrance: the intro pops in as soon as the page loads ---- */
const READY=Promise.resolve();
[...document.querySelectorAll('.hero > div:first-child > *, .stage')].forEach((e,i)=>{e.classList.add('hi');e.style.setProperty('--d',(.1+i*.12)+'s')});
requestAnimationFrame(()=>requestAnimationFrame(()=>document.body.classList.add('ready')));


/* data + grids */

/* Selected work: intro + screenshot gallery (content in data.js: PROJECT) */
(function(){
  const p=PROJECT,s=p.shots;
  const fig=(x,k)=>'<figure class="rv"><div class="shot" data-l="Screenshot / Terminal" style="aspect-ratio:'+x[3]+'"><img src="'+x[0]+'" alt="'+x[2]+'" onerror="this.closest(\'figure\').style.display=\'none\'"></div><figcaption><b>0'+(k+1)+'</b><span><strong>'+x[4]+'</strong>'+x[1]+'</span></figcaption></figure>';
  $('#nx').innerHTML='<div class="nh rv"><div><h3>'+p.title+'</h3><small>'+p.meta+'</small></div><div><p>'+p.text+'</p><div class="tags">'+p.tags.map(t=>'<span>'+t+'</span>').join('')+'</div><a class="pill p-dark" href="'+p.url+'" target="_blank" rel="noopener">Open live terminal \u2197</a></div></div>'
    +fig(s[0],0)
    +'<div class="pr" style="grid-template-columns:'+s[1][3]+'fr '+s[2][3]+'fr">'+fig(s[1],1)+fig(s[2],2)+'</div>'
    +fig(s[3],3);
})();

/* Service card artwork: optional photo or hover-to-play video (see SERVICES in data.js) */
function media(m){
  if(!m)return '';
  const pos=' style="object-position:'+(m.pos||'center')+'"';
  return m.video?'<video src="'+m.video+'" poster="'+m.poster+'" muted loop playsinline preload="metadata"'+pos+'></video>':'<img src="'+m.img+'" alt=""'+pos+'>';
}
$('#gs').innerHTML=SERVICES.map(s=>`<div class="sv rv" data-l="Service / ${s[0]}"><div class="art ${s[3]}">${media(s[4])}</div><div class="tx"><h3>${s[0]}</h3><p>${s[1]}</p><span class="tl">${s[2]}</span></div></div>`).join('');

$('#gj').innerHTML=JOURNAL.map(j=>`<a href="${j[4]||'#'}" target="_blank" rel="noopener" class="card rv"><div class="cv" data-l="Article / Cover"><div class="${j[3]}">${media(j[5])}</div></div><small class="mut" style="display:block;margin-top:16px">${j[0]}</small><h3 style="font-size:21px;margin:6px 0 8px"><span class="ul">${j[1]}</span></h3><p>${j[2]}</p></a>`).join('');

$('#steps').insertAdjacentHTML('beforeend',PROCESS.map(p=>`<div class="st rv"><div class="t"><small>${p[0]}</small><h3>${p[1]}</h3><p>${p[2]}</p></div><div class="im ${p[3]}">${media(p[4])}</div></div>`).join('')+[0,1,2].map(i=>`<span class="ot" id="ot${i}">On click</span>`).join(''));


/* Resume card: title, request button and the two resume pages (content in data.js: RESUME) */
(function(){
  const r=RESUME;
  $('#rs').innerHTML='<div class="rl rv"><h3>'+r.title+'</h3><a class="pill p-dark" href="mailto:'+CONTACT.email+'" data-mail="resume">Request my resume</a></div>'
    +'<div class="stack rv">'+r.pages.map((p,i)=>'<div class="paper" data-l="Document / Resume p.'+(i+1)+'"><img src="'+p+'" alt="Resume of Aafi Ur Rahman Barek, page '+(i+1)+'" draggable="false"></div>').join('')+'</div>';
})();

/* Certificates: cards + filter chips (content in data.js: CERTS) */
(function(){
  const G=[['all','All'],['ai','AI &amp; Cloud'],['biz','Business'],['web','Web']];
  $('#cf').innerHTML=G.map((g,i)=>'<button type="button" data-f="'+g[0]+'" class="'+(i?'':'on')+'">'+g[1]+'</button>').join('');
  $('#cg').innerHTML=CERTS.map(c=>{
    const img=/\.png$|^data:image\//.test(c[7])?'<img src="'+c[7]+'" alt="'+c[1]+' logo" draggable="false">':c[7];
    const mg='<span class="mg '+c[6]+'">'+img+'</span>';
    const a=(h,x)=>'<a href="'+h+'" target="_blank" rel="noopener">'+x+'</a>';
    return '<article class="cert rv" data-g="'+c[0]+'"><div class="ci"><div class="cm">'+(c[8]?a(c[8],mg):mg)+'<small>'+c[1]+'</small><span class="cs'+(/^In progress/.test(c[5])?' on':'')+'">'+c[5]+'</span></div><h3>'+(c[8]?a(c[8],'<span class="ul">'+c[2]+'</span>'):c[2])+'</h3><p>'+c[3]+'</p><div class="ct">'+c[4].map(t=>'<span>'+t+'</span>').join('')+'</div></div></article>'}).join('');
  $('#cf').addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    [...$('#cf').children].forEach(x=>x.classList.toggle('on',x==b));
    let k=0;
    $('#cg').querySelectorAll('.cert').forEach(c=>{
      const show=b.dataset.f=='all'||c.dataset.g==b.dataset.f;
      c.hidden=!show;
      if(show){c.classList.remove('in');c.style.transitionDelay=(k++*80)+'ms';void c.offsetWidth;requestAnimationFrame(()=>c.classList.add('in'))}
    });
  });
})();

/* shared selection frame */

function frame(grid,sel){const f=document.createElement('div');f.className='sel';f.innerHTML='<i></i><i></i><i></i><i></i><em></em><u></u>';grid.appendChild(f);
 grid.querySelectorAll(sel).forEach(t=>t.addEventListener('mouseenter',()=>{const g=grid.getBoundingClientRect(),r=t.getBoundingClientRect();
  Object.assign(f.style,{left:r.left-g.left+'px',top:r.top-g.top+'px',width:r.width+'px',height:r.height+'px'});
  $('em',f).textContent=t.dataset.l;$('u',f).textContent=Math.round(r.width)+' × '+Math.round(r.height);f.classList.add('on')}));
 grid.addEventListener('mouseleave',()=>f.classList.remove('on'))}
frame($('#nx'),'.shot');
frame($('#gs'),'.sv');
/* Service cards with a video: play only while the pointer is over the card */
document.querySelectorAll('.sv video').forEach(v=>{
  const card=v.closest('.sv');
  card.addEventListener('mouseenter',()=>v.play().catch(()=>{}));
  card.addEventListener('mouseleave',()=>v.pause());
});
/* Touch screens have no hover: play the card video while it is on screen */
if(matchMedia('(hover:none)').matches){
  const vo=new IntersectionObserver(es=>es.forEach(e=>{const v=$('video',e.target);e.isIntersecting?v.play().catch(()=>{}):v.pause()}),{threshold:.5});
  document.querySelectorAll('.sv video').forEach(v=>vo.observe(v.closest('.sv')));
}
frame($('#gj'),'.cv');
frame($('#rs'),'.paper');

const ps=$('#ps');
$('.polw').addEventListener('mouseenter',()=>{ps.classList.add('on');Object.assign(ps.style,{left:0,top:0,width:'100%',height:'100%'})});

$('.polw').addEventListener('mouseleave',()=>ps.classList.remove('on'));

/* reveal */

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});

/* extra elements that animate in as you scroll / swipe */
document.querySelectorAll('.gh,section>p.mut,.band p.mut').forEach(e=>e.classList.add('rv'));
$('.about>div:last-child').classList.add('rv','r');
document.querySelectorAll('.rv').forEach(el=>{
  const sib=[...el.parentElement.children].filter(c=>c.classList.contains('rv'));
  el.style.transitionDelay=(sib.indexOf(el)%4)*110+'ms';
  el.addEventListener('transitionend',()=>{el.style.transitionDelay='0ms'},{once:true});
  io.observe(el);
});
/* scroll-linked motion: portrait + polaroid drift slightly slower than the page (no zooming) */
$('#pf').dataset.par=.07;$('.polw').dataset.par=.06;

/* hero typing */

(async()=>{await READY;const r=$('#role'),R=ROLES;let i=0;
 for(;;){const w=R[i++%4];r.textContent='';r.classList.remove('sel');for(const c of w){r.textContent+=c;await sl(65)}await sl(2700);r.classList.add('sel');await sl(500);r.textContent='';r.classList.remove('sel');await sl(250)}})();

/* portrait (fixed size, not resizable) */

const pf=$('#pf');
const sz={w:Math.min(380,$('#stage').clientWidth-40),h:475};
pf.style.width=sz.w+'px';pf.style.height=sz.h+'px';


/* about word reveal */

const st=$('#stmt');
st.innerHTML=st.textContent.split(' ').map(w=>`<span>${w}</span>`).join(' ');

const ws=[...st.children];

/* noodles */

const nz=$('#nz'),NS='http://www.w3.org/2000/svg';

nz.innerHTML='<defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M1 1L9 5L1 9z" fill="#64748B"/></marker></defs>';

const pa=[],dt=[];
for(let i=0;i<3;i++){const p=document.createElementNS(NS,'path');p.setAttribute('fill','none');p.setAttribute('stroke','#64748B');p.setAttribute('stroke-width','1.5');p.setAttribute('pathLength','1');p.setAttribute('stroke-dasharray','1 1');nz.appendChild(p);pa.push(p);
 const c=document.createElementNS(NS,'circle');c.setAttribute('r','6');c.setAttribute('fill','#C8FF00');c.setAttribute('stroke','#111');c.setAttribute('stroke-width','1');nz.appendChild(c);dt.push(c);
 const o=document.createElementNS(NS,'circle');o.setAttribute('r','4');o.style.fill='var(--surf)';o.setAttribute('stroke','#64748B');o.id='po'+i;nz.insertBefore(o,p)}
function upd(){
 document.querySelectorAll('[data-par]').forEach(e=>{const r=e.parentElement.getBoundingClientRect();e.style.transform='translate3d(0,'+(-(r.top+r.height/2-innerHeight/2)*e.dataset.par).toFixed(1)+'px,0)'});
 const cs=[...document.querySelectorAll('.st')],host=$('#steps').getBoundingClientRect(),vh=innerHeight;
 ws.forEach((w,i)=>{const r=st.getBoundingClientRect();const p=cl((vh*.85-r.top)/(r.height+vh*.35),0,1)*1.15;w.style.opacity=.22+.78*cl(p*ws.length-i,0,1)});
 for(let i=0;i<3;i++){const a=cs[i].getBoundingClientRect(),b=cs[i+1].getBoundingClientRect();
  const left=i%2==0,x1=(left?a.right:a.left)-host.left+(left?-30:30),y1=a.bottom-host.top,x2=(left?b.right-b.width*.25:b.left+b.width*.25)-host.left,y2=b.top-host.top-8;
  const d=`M${x1} ${y1} C${x1} ${y1+60},${x2} ${y2-60},${x2} ${y2}`;
  pa[i].setAttribute('d',d);const o=$('#po'+i);o.setAttribute('cx',x1);o.setAttribute('cy',y1);
  const lab=$('#ot'+i);lab.style.left=(x1+10)+'px';lab.style.top=(y1+8)+'px';
  const p=cl((vh*.8-a.bottom)/(b.top-a.bottom+vh*.25),0,1);
  pa[i].style.strokeDashoffset=1-p;pa[i].setAttribute('marker-end',p>.97?'url(#ar)':'');
  const L=pa[i].getTotalLength(),pt=pa[i].getPointAtLength(L*p);dt[i].setAttribute('cx',pt.x);dt[i].setAttribute('cy',pt.y);dt[i].style.opacity=p>0&&p<1?1:0}}
let tk=0;
const rq=()=>{if(!tk){tk=1;requestAnimationFrame(()=>{tk=0;upd()})}};

addEventListener('scroll',rq,{passive:true});
addEventListener('resize',rq);
addEventListener('load',rq);
document.querySelectorAll('.st').forEach(s=>s.addEventListener('transitionend',rq));
rq();

/* ---- Contact: open the visitor's mail app with a drafted email (see CONTACT in data.js) ---- */
const toast=$('#toast');let tt;
function say(html){toast.innerHTML=html;toast.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('on'),6000)}
document.addEventListener('click',async e=>{
  const a=e.target.closest('a');if(!a)return;
  if(a.getAttribute('href')==='#'){e.preventDefault();return}
  if(!a.dataset.mail)return;
  e.preventDefault();
  const [sub,body]=CONTACT.subjects[a.dataset.mail]||CONTACT.subjects.hello,s=encodeURIComponent(sub),b=encodeURIComponent(body);
  const m=document.createElement('a');m.href='mailto:'+CONTACT.email+'?subject='+s+'&body='+b;m.target='_blank';m.rel='noopener';document.body.appendChild(m);m.click();m.remove();
  try{await navigator.clipboard.writeText(CONTACT.email)}catch(_){}
  say('Opening your mail app. Email copied. <a href="https://mail.google.com/mail/?view=cm&fs=1&to='+CONTACT.email+'&su='+s+'&body='+b+'" target="_blank" rel="noopener">Use Gmail instead</a>');
});
/* ---- Scroll progress bar ---- */
const bar=$('#bar');
addEventListener('scroll',()=>{bar.style.transform='scaleX('+scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+')'},{passive:true});

/* ---- Lightbox: swipeable carousel, scrollable pages, zoom ----
   Resume pages open together at a readable width: scroll with finger / wheel / trackpad, swipe sideways (or drag / arrows / dots / ← →) to change page.
   Zoom: pinch (phone), Ctrl+wheel or trackpad pinch (desktop), double-tap / double-click, + / − buttons, or + - 0 keys.
   While zoomed, scroll or drag to look around. Click the backdrop, ✕ or Esc to close. */
const lb=$('#lb'),trk=$('#trk'),dots=$('#dots'),cnt=$('#cnt'),pv=$('#lbp'),nx=$('#lbn'),zr=$('#zr');
let idx=0,n=0,moved=false,down=false,dragging=false,mode=null,sx=0,sy=0,dx=0,t0=0,z=1,sl0x=0,sl0y=0,pd=1,pz=1,lm=null,lastTap=0,lastX=0,lastY=0,lastTouch=0,raf=0;
const pts=new Map();
const isOn=()=>lb.classList.contains('on');
const pos=(px=0)=>{trk.style.transform='translate3d(calc('+(-idx*100)+'% + '+px+'px),0,0)'};
const slide=()=>trk.children[idx];
const capture=e=>{try{lb.setPointerCapture(e.pointerId)}catch(_){}};

function ui(){zr.textContent=Math.round(z*100)+'%';lb.classList.toggle('zoomed',z>1.01)}
/* zoom = resize the page image, keeping the point under the fingers / cursor in place */
function setZoom(nz,px,py){
  const s=slide();if(!s)return;const i=s.firstChild;
  nz=cl(nz,1,5);if(nz<1.01)nz=1;
  if(px==null)px=lb.clientWidth/2;if(py==null)py=lb.clientHeight/2;
  const r=i.getBoundingClientRect(),fx=cl((px-r.left)/(r.width||1),0,1),fy=cl((py-r.top)/(r.height||1),0,1);
  z=nz;i.style.setProperty('--z',z);s.classList.toggle('zm',z>1);
  const r2=i.getBoundingClientRect();
  s.scrollLeft+=r2.left+fx*r2.width-px;s.scrollTop+=r2.top+fy*r2.height-py;
  ui();
}
function tweenZoom(nz,px,py){
  cancelAnimationFrame(raf);
  const z0=z,t=performance.now();
  const step=now=>{const k=Math.min(1,(now-t)/240),e=1-Math.pow(1-k,3);setZoom(z0+(nz-z0)*e,px,py);if(k<1)raf=requestAnimationFrame(step)};
  raf=requestAnimationFrame(step);
}
function resetZoom(){
  cancelAnimationFrame(raf);z=1;
  [...trk.children].forEach(s=>{s.classList.remove('zm');const i=s.firstChild;if(i)i.style.removeProperty('--z');s.scrollLeft=0});
  ui();
}
const toggleZoom=(x,y)=>tweenZoom(z>1.05?1:2.2,x,y);

function go(i){
  resetZoom();
  idx=cl(i,0,n-1);
  pos();
  [...trk.children].forEach((s,k)=>s.classList.toggle('act',k==idx));
  dots.innerHTML=Array.from({length:n},(_,k)=>'<button type="button" data-i="'+k+'" class="'+(k==idx?'on':'')+'" aria-label="Page '+(k+1)+'"></button>').join('');
  cnt.textContent=(idx+1)+' / '+n;
  pv.hidden=n<2||idx==0;nx.hidden=n<2||idx==n-1;dots.hidden=cnt.hidden=n<2;
}
function openLB(srcs,alts,start,fit){
  trk.innerHTML=srcs.map((s,i)=>'<div class="sl'+(fit?' fit':'')+'"><img src="'+s+'" alt="'+alts[i]+'" draggable="false"></div>').join('');
  trk.querySelectorAll('img').forEach(i=>{const f=()=>i.style.setProperty('--ar',(i.naturalWidth/i.naturalHeight)||1.8);i.complete?f():i.onload=f});
  n=srcs.length;idx=start;resetZoom();
  trk.classList.add('drag');pos();void trk.offsetWidth;trk.classList.remove('drag');
  document.documentElement.classList.add('lbo');
  lb.classList.add('on');
  requestAnimationFrame(()=>go(idx));
}
const closeLB=()=>{lb.classList.remove('on');document.documentElement.classList.remove('lbo');pts.clear();down=dragging=false;mode=null;trk.classList.remove('drag');resetZoom()};

lb.addEventListener('pointerdown',e=>{
  if(!isOn()||e.target.closest('button'))return;
  pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
  moved=false;
  if(pts.size==2){
    const [a,b]=[...pts.values()];pd=Math.hypot(a.x-b.x,a.y-b.y)||1;pz=z;lm={x:(a.x+b.x)/2,y:(a.y+b.y)/2};mode='pinch';down=false;
    if(dragging){dragging=false;trk.classList.remove('drag');pos()}
  }else if(pts.size==1){
    down=true;sx=e.clientX;sy=e.clientY;dx=0;t0=performance.now();
    const s=slide();sl0x=s?s.scrollLeft:0;sl0y=s?s.scrollTop:0;
    /* touch scrolls natively when zoomed; a mouse drags the page around */
    mode=z>1.01?(e.pointerType==='touch'?null:'pan'):(n>1?'swipe':null);
  }
});
lb.addEventListener('pointermove',e=>{
  const p=pts.get(e.pointerId);if(!p)return;
  p.x=e.clientX;p.y=e.clientY;
  if(mode=='pinch'&&pts.size>=2){
    const [a,b]=[...pts.values()],d=Math.hypot(a.x-b.x,a.y-b.y),m={x:(a.x+b.x)/2,y:(a.y+b.y)/2};
    moved=true;
    setZoom(pz*d/pd,m.x,m.y);
    const s=slide();if(s&&lm){s.scrollLeft+=lm.x-m.x;s.scrollTop+=lm.y-m.y}
    lm=m;return;
  }
  if(!down)return;
  const ddx=e.clientX-sx,ddy=e.clientY-sy;
  if(mode=='pan'){
    if(!dragging&&Math.hypot(ddx,ddy)>4){dragging=moved=true;capture(e)}
    if(dragging){const s=slide();s.scrollLeft=sl0x-ddx;s.scrollTop=sl0y-ddy}
  }else if(mode=='swipe'){
    dx=ddx;
    if(!dragging&&Math.abs(ddx)>8&&Math.abs(ddx)>Math.abs(ddy)*1.2){dragging=moved=true;trk.classList.add('drag');capture(e)}
    if(dragging){const edge=(idx==0&&ddx>0)||(idx==n-1&&ddx<0);pos(edge?ddx*.3:ddx)}
  }
});
function up(e){
  pts.delete(e.pointerId);
  if(e.pointerType==='touch')lastTouch=performance.now();
  if(mode=='pinch'){
    if(pts.size<2){mode=null;down=false;dragging=false;moved=true;lm=null;if(z<1.05)tweenZoom(1)}
    return;
  }
  if(!down)return;
  down=false;
  if(dragging){
    dragging=false;
    if(mode=='swipe'){
      trk.classList.remove('drag');
      const v=Math.abs(dx)/Math.max(1,performance.now()-t0);
      go(Math.abs(dx)>70||v>.5?idx+(dx<0?1:-1):idx);
    }
    mode=null;return;
  }
  if(e.type==='pointercancel'){mode=null;return}   /* the browser took over to scroll */
  /* double-tap on touch screens */
  if(e.pointerType==='touch'&&e.target.closest&&e.target.closest('img')){
    const t=performance.now();
    if(t-lastTap<320&&Math.hypot(e.clientX-lastX,e.clientY-lastY)<30){lastTap=0;toggleZoom(e.clientX,e.clientY)}
    else{lastTap=t;lastX=e.clientX;lastY=e.clientY}
  }
  mode=null;
}
lb.addEventListener('pointerup',up);
lb.addEventListener('pointercancel',up);
/* two fingers = pinch, so stop the browser from also scrolling / zooming */
lb.addEventListener('touchmove',e=>{if(e.touches.length>1)e.preventDefault()},{passive:false});

/* desktop: plain wheel scrolls the page; Ctrl+wheel / trackpad pinch zooms; double-click zooms */
lb.addEventListener('wheel',e=>{
  if(!isOn()||!(e.ctrlKey||e.metaKey))return;
  e.preventDefault();
  cancelAnimationFrame(raf);
  setZoom(z*Math.exp(-e.deltaY*.01),e.clientX,e.clientY);
},{passive:false});
lb.addEventListener('dblclick',e=>{
  if(performance.now()-lastTouch<700)return;
  if(e.target.closest('img'))toggleZoom(e.clientX,e.clientY);
});

document.addEventListener('click',e=>{
  if(isOn()){
    if(e.target.closest('#lbx')){closeLB();return}
    if(e.target.closest('#lbp')){go(idx-1);return}
    if(e.target.closest('#lbn')){go(idx+1);return}
    if(e.target.closest('#zi')){tweenZoom(z*1.5);return}
    if(e.target.closest('#zo')){tweenZoom(z/1.5);return}
    if(e.target.closest('#zr')){tweenZoom(1);return}
    const d=e.target.closest('.dots button');if(d){go(+d.dataset.i);return}
    if(moved){moved=false;return}
    if(e.target.closest('img'))return;
    closeLB();return;
  }
  const s=e.target.closest('.shot,.paper');if(!s)return;
  if(s.classList.contains('paper')){
    const imgs=[...document.querySelectorAll('.paper img')];
    openLB(imgs.map(i=>i.src),imgs.map(i=>i.alt),imgs.indexOf($('img',s)),false);
  }else{const i=$('img',s);openLB([i.src],[i.alt],0,true)}
});
addEventListener('keydown',e=>{
  if(!isOn())return;
  const s=slide(),by=(x,y)=>s&&s.scrollBy({left:x,top:y,behavior:'smooth'});
  if(e.key=='Escape')closeLB();
  else if(e.key=='+'||e.key=='=')tweenZoom(z*1.5);
  else if(e.key=='-')tweenZoom(z/1.5);
  else if(e.key=='0')tweenZoom(1);
  else if(e.key=='ArrowRight'){if(z>1.01)by(100,0);else go(idx+1)}
  else if(e.key=='ArrowLeft'){if(z>1.01)by(-100,0);else go(idx-1)}
  else if(e.key=='ArrowDown'){e.preventDefault();by(0,100)}
  else if(e.key=='ArrowUp'){e.preventDefault();by(0,-100)}
  else if(e.key=='PageDown'||e.key==' '){e.preventDefault();by(0,lb.clientHeight*.85)}
  else if(e.key=='PageUp'){e.preventDefault();by(0,-lb.clientHeight*.85)}
});

/* ---- Page zoom lock: pinch / ctrl+wheel never rescale the page (the resume viewer has its own zoom above) ---- */
addEventListener('wheel',e=>{if(e.ctrlKey)e.preventDefault()},{passive:false});
['gesturestart','gesturechange','gestureend'].forEach(t=>document.addEventListener(t,e=>e.preventDefault()));

/* ---- Image protection: blocks right-click save, drag-out and long-press save.
   This deters casual copying only; screenshots and browser dev tools can't be blocked. ---- */
document.addEventListener('contextmenu',e=>{if(e.target.closest('img,video,.shot,.paper,.pf,.pol,.cv,.art,.im,.sl,.ph'))e.preventDefault()});
document.addEventListener('dragstart',e=>{if(e.target.closest&&e.target.closest('img,video'))e.preventDefault()});
document.querySelectorAll('img').forEach(i=>{i.draggable=false});