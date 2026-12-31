'use strict';
const D=window.PORTFOLIO,P=D.profile,main=document.querySelector('#main'),dock=document.querySelector('#dock');
const paths={home:'M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z',grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',camera:'M4 6h4l2-3h4l2 3h4a2 2 0 0 1 2 2v12H2V8a2 2 0 0 1 2-2z M12 10a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',play:'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z M10 8l6 4-6 4z',target:'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12z M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',user:'M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M4 21v-3a8 8 0 0 1 16 0v3',mail:'M3 5h18v14H3z M3 5l9 8 9-8',arrow:'M5 12h14 M13 6l6 6-6 6',up:'M6 18 18 6 M7 6h11v11',layers:'m12 3 10 5-10 5L2 8z M2 12l10 5 10-5 M2 16l10 5 10-5',layout:'M3 3h18v18H3z M3 8h18 M9 8v13',download:'M12 3v12 M7 10l5 5 5-5 M4 17v4h16v-4',copy:'M8 8h13v13H8z M16 8V3H3v13h5'};
const icon=(n)=>`<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[n]||paths.grid}"/></svg>`;
const e=(s='')=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const publicProjects=()=>D.projects.filter(p=>p.published===true);
const featured=()=>publicProjects().filter(p=>p.featured).sort((a,b)=>(a.featureOrder??a.order)-(b.featureOrder??b.order));
const nav=[['home','Home','home'],['work','Work','grid'],['profile','Profile','user'],['contact','Contact','mail']];
const button=(label,href,cls='button')=>`<a class="${cls}" href="${e(href)}">${e(label)} ${icon('arrow')}</a>`;
const img=(src,alt,cls='')=>{
 const dim=window.MEDIA_SIZES?.[src];
 const attrs=dim?`width="${dim[0]}" height="${dim[1]}" ${dim[0]>850&&dim[2]!==false?`srcset="${e(src.replace('.webp','-sm.webp'))} 800w, ${e(src)} ${dim[0]}w" sizes="${cls==='tile-image'?'(max-width: 640px) 90vw, (max-width: 1120px) 54vw, 42vw':'(max-width: 640px) 94vw, 68vw'}"`:''}`:'';
 return `<img class="${cls}" src="${e(src)}" alt="${e(alt)}" loading="lazy" decoding="async" ${attrs}>`};
const sectionHead=(k,title,desc='')=>`<header class="section-heading">${k?`<div class="eyebrow">${e(k)}</div>`:''}<h2>${e(title.replace(/^[^.]+[.]$/,v=>v.slice(0,-1)))}</h2>${desc?`<p>${e(desc)}</p>`:''}</header>`;
const pageHead=(k,title,desc='')=>`<header class="page-heading"><a class="back" href="#home">← Home</a><div class="eyebrow">${e(k)}</div><h1>${e(title)}</h1><p>${e(desc)}</p></header>`;
const resume=()=>P.resume?`<a class="button secondary" href="${e(P.resume)}" target="_blank" rel="noopener">View Résumé ${icon('up')}</a>`:'';
const pending=p=>/placeholder/i.test(p.coverAlt||'');
const year=p=>/^\d{4}(?:[–-]\d{4})?$/.test(String(p.year||'').trim())?String(p.year).trim().replace('-', '–'):'';
const client=p=>p.client&&!/to confirm/i.test(p.client)&&p.client!==p.title?p.client:'';
function tile(p,view='work'){
 const [d,t=d,m=t]=p.crops?.[view]||p.focus||['50% 50%'];
 return img(p.tile||p.cover,p.tileAlt||p.coverAlt,'tile-image').replace('<img ',`<img data-art="${p.id}" data-view="${view}" style="--desktop:${e(d)};--tablet:${e(t)};--mobile:${e(m)}" `);
}
const card=p=>`<a class="project-card ${p.series?'photo-card':e(p.theme)}" ${p.directPost?'href="'+e(p.media[0].instagram)+'" target="_blank" rel="noopener noreferrer"':'href="#project/'+e(p.id)+'"'}><div class="project-art" style="view-transition-name:project-${e(p.id)}">${tile(p,filter?'expanded':'work')}${pending(p)?'<span class="asset-pending">Asset placeholder</span>':''}<span class="open-icon">${icon('up')}</span></div><div class="project-info"><h3>${e(p.title)}</h3>${p.directPost?'<small>Instagram ↗</small>':''}<div class="project-meta"><span>${e(p.series?[p.model,client(p)].filter(Boolean).join(' · '):[p.client].filter(c=>c&&!p.title.toLowerCase().includes(c.toLowerCase())).join(''))}</span>${year(p)?`<time>${e(year(p))}</time>`:''}</div></div></a>`;
const gallery=(items,id,kind='')=>`<div class="gallery ${e(kind)}" data-gallery="${e(id)}">${items.map((x,i)=>`<button class="gallery-item" data-image="${i}" aria-label="Open ${e(x.alt)}">${img(x.src,x.alt)}<span>${e(x.label)} ${icon('up')}</span></button>`).join('')}</div>`;
const skills=()=>`<div class="skills-grid">${P.skills.map(s=>`<article class="module skill"><span class="app-icon">${icon(s.icon)}</span><h3>${e(s.title)}</h3><p>${e(s.text)}</p></article>`).join('')}</div>`;
const timeline=(items=P.experience,compact=false)=>`<div class="timeline">${items.map(x=>`<article><span class="time-dot"></span><div><div class="eyebrow">${e(x.period)}</div><h3>${e(x.company)}</h3><strong>${e(x.role)}</strong>${compact?'':`<p>${e(x.description)}</p>`}</div></article>`).join('')}</div>`;
const contact=(showResume=false)=>`<section class="contact-panel module"><div><div class="eyebrow">Contact</div><h2>Let's make something<br>meaningful<span class="accent">.</span></h2><p>Open for collaboration across creative projects, production and visual storytelling.</p></div><div class="contact-actions">${P.email?`<a class="button" href="mailto:${e(P.email)}">Send an email ${icon('mail')}</a><button class="button secondary" data-copy>Copy email ${icon('copy')}</button><span class="small">${e(P.email)}</span>`:`<span class="small">Add a contact email in content.js.</span><button class="button secondary" data-copy disabled>Copy email ${icon('copy')}</button>`}${showResume?resume():''}${P.social.filter(s=>s.url).map(s=>`<a class="text-link" href="${e(s.url)}" target="_blank" rel="noopener noreferrer">${e(s.label)} ${icon('up')}</a>`).join('')}</div></section>`;
const foot=()=>`<footer><span>© ${new Date().getFullYear()} ${e(P.name)}</span><a href="#home">Back home ↑</a></footer>`;
const strip=()=>`<section class="moving-section" aria-label="Portfolio preview"><div class="strip-head"><span class="eyebrow">A glimpse into my creative world</span><button class="strip-pause icon-button" type="button" data-pause aria-label="Pause gallery" title="Pause gallery" aria-pressed="false"><span aria-hidden="true">Ⅱ</span></button></div><div class="moving-viewport" tabindex="0" aria-label="Project previews"><div class="moving-track">${[0,1].map(copy=>`<div class="moving-group" ${copy?'aria-hidden="true"':''}>${featured().map(p=>`<a class="strip-shot" href="#project/${e(p.id)}" ${copy?'tabindex="-1"':''} aria-label="${e(p.title)}">${tile(p,'strip')}<span>${e(p.shortTitle||client(p)||p.title)}</span></a>`).join('')}</div>`).join('')}</div></div></section>`;
const byId=id=>publicProjects().find(p=>p.id===id);
const previewAt=i=>byId(D.selection.previews[i])||publicProjects().find(p=>p.categories.includes(D.categories[i]));
const disciplineList=()=>`<section class="discipline-section">${sectionHead('Creative disciplines','Different disciplines. One creative mind.')}<div class="discipline-layout${publicProjects().length?'':' no-preview'}"><div class="discipline-list">${P.skills.map((x,i)=>`<a href="#work/${encodeURIComponent(D.categories[i])}" data-discipline="${i}">${previewAt(i)?tile(previewAt(i),'preview'):''}<span>${e(x.title)}</span>${icon('up')}</a>`).join('')}</div>${publicProjects().length?`<div class="discipline-preview" aria-hidden="true"><img id="discipline-image" src="${e(previewAt(0).tile||previewAt(0).cover)}" alt=""><span id="discipline-caption">${e(previewAt(0).title)}</span></div>`:''}</div></section>`;
const B=P.branding||{}, H=P.homeHero||{};
function applyBranding(){const brand=document.querySelector('.brand');if(B.emblem){const mark=brand.querySelector('.brand-mark');mark.innerHTML=`<img src="${e(B.emblem)}" alt="" decoding="async">`;mark.classList.add('custom-emblem');mark.querySelector('img').addEventListener('error',()=>{mark.classList.remove('custom-emblem');mark.innerHTML='V<span>.</span>'},{once:true})}document.querySelector('.system-label').textContent=B.portfolioLabel||'Creative Portfolio 2026';if(B.favicon)document.querySelector('link[rel="icon"]').href=B.favicon;}
function floatingStyle(o){const n=(v,f)=>Number.isFinite(Number(v))?Number(v):f;const pos=(p,pre)=>{const side=p.side==='right'?'right':'left';return `--${pre}left:${side==='left'?n(p.x,0)+'%':'auto'};--${pre}right:${side==='right'?n(p.x,0)+'%':'auto'};--${pre}top:${n(p.y,0)}%;--${pre}width:${n(p.width,14)}%`};return `${pos(o,'d-')};${pos({...o,...o.tabletPosition},'t-')};${pos({...o,...o.mobilePosition},'m-')};--rot:${n(o.rotation,0)}deg;--duration:${Math.max(3,n(o.duration,6))}s;--delay:${n(o.delay,0)}s;--amplitude:${Math.max(0,n(o.amplitude,10))}px;--float-x:${n(o.horizontalAmplitude,0)}px;--float-rot:${n(o.rotationAmplitude,2)}deg;--depth:${n(o.layer,0)};--w:${n(o.width,14)}%;${o.animationEnabled===false?'animation:none;':''}`}
function floatingMarkup(o){const src=o.optimizedSrc||o.src;const actual=!!src;const transparentPixel="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";const caption=o.caption?` title="${e(o.caption)}"`:'';return `<div class="floating-object ${e(o.style||'paper')} ${o.tablet===false?'hide-tablet':''} ${o.mobile!==true?'hide-mobile':''} ${o.desktop===false?'hide-desktop':''} ${actual?'real-object':''}" style="${floatingStyle(o)}"${caption}>${actual?`<picture>${o.mobile!==true?`<source media="(max-width:650px)" srcset="${transparentPixel}">`:""}${o.tablet===false?`<source media="(min-width:651px) and (max-width:1024px)" srcset="${transparentPixel}">`:""}${o.desktop===false?`<source media="(min-width:1025px)" srcset="${transparentPixel}">`:""}<img src="${e(src)}" alt="" class="floating-media" ${o.imageWidth&&o.imageHeight?`width="${Number(o.imageWidth)}" height="${Number(o.imageHeight)}"`:''} decoding="async" loading="eager"></picture>`:`<div class="floating-placeholder"><span>${e(o.label)}</span><small>Placeholder</small></div>`}</div>`}
function personalHero(){const ready=(H.objects||[]).filter(o=>o.enabled!==false&&(o.src||o.optimizedSrc));const objects=ready.length?ready:(H.showPlaceholders!==false?(H.objects||[]).filter(o=>o.enabled!==false&&!o.expectedFile):[]);return `<section class="signature-hero" aria-label="Introduction"><div class="floating-field" aria-hidden="true">${objects.map(floatingMarkup).join('')}</div><div class="signature-center"><h1 class="signature-name${B.signatureArtwork?' has-artwork':''}" style="--signature-max:${Math.max(200,Math.min(1200,Number(B.signatureMaxWidth)||780))}px">${B.signatureArtwork?`<img src="${e(B.signatureArtwork)}" alt="${e(B.signatureAlt||P.name)}" width="1774" height="887" fetchpriority="high" decoding="async">`:`<span>${e(P.name.slice(0,P.name.lastIndexOf(" ")))}</span><span>${e(P.name.slice(P.name.lastIndexOf(" ")+1))}</span>`}</h1><div class="signature-title">${(H.title||P.profileHeadline).map(line=>`<span>${e(line)}</span>`).join('')}</div><p class="signature-intro">${e(H.intro||P.intro)}</p><div class="actions signature-actions">${button('Explore My Work','#work')}${resume()}</div></div><div class="hero-bottom"><button class="scroll-explore" data-scroll-work>Scroll to explore <span aria-hidden="true">↓</span></button><button type="button" class="icon-button float-pause" data-float-pause aria-label="Pause floating elements" aria-pressed="false" title="Pause floating elements">Ⅱ</button></div></section>`}
function home(){let list=featured().slice(0,6);return `${personalHero()}<section id="selected-intro" class="editorial-hero selected-intro"><div class="hero-index"><span>${e(P.name)}</span><span>Selected Work</span></div><h2 class="kinetic selected-headline"><span class="mask-line"><span>Beyond the</span></span><span class="mask-line"><em>visuals</em></span></h2>${list.length?`<div class="hero-mosaic">${list.map((p,i)=>`<a class="mosaic-tile tile-${i}" href="#project/${e(p.id)}" style="--i:${i}">${tile(p,'home')}<span>${e(p.shortTitle||client(p)||p.title)}${pending(p)?' · placeholder':''} ${icon('up')}</span></a>`).join('')}</div>`:''}</section>${list.length?strip():''}${list.length?`<div class="all-projects">${button('Explore My Work','#work','button secondary')}</div>`:''}${disciplineList()}${contact()}${foot()}`}
let filter='';
const categoryId=c=>'category-'+D.categories.indexOf(c);
const sortedProjects=()=>publicProjects().filter(p=>!p.groupedUnder).sort((a,b)=>Number(pending(a))-Number(pending(b))||a.order-b.order);
function work(){let cats=D.categories;return `${pageHead('Portfolio','Selected Work.','Campaigns, creative direction, moving images and physical experiences.')}<button class="cat-picker" aria-expanded="false" aria-controls="disciplines">${filter?'Category · '+e(filter):'Browse all categories'}</button><nav id="disciplines" class="segmented category-nav" aria-label="Creative disciplines">${cats.map(c=>`<a href="#work/${encodeURIComponent(c)}" ${c===filter?'aria-current="page"':''}>${e(c)}</a>`).join('')}</nav><div id="filtered-work">${workItems()}</div>${foot()}`}
function workGrid(items,category){
 const grid=list=>`<div class="archive-grid category-grid">${list.map(card).join('')}</div>`;
 if(category!==D.categories[2])return grid(items);
 return ['Fashion Editorial & Test Shoots','Events & Backstage','Related work'].map(label=>{
 const list=items.filter(p=>(p.series||'Related work')===label);
 return list.length?`<section class="photo-group"><h3>${e(label)}</h3>${grid(list)}</section>`:'';
 }).join('');
}
function photoProject(p){
 const credits=(text,apps,people='')=>text||apps?.length||people?`<details class="photo-credits"><summary>Credits${apps?.length?' & tools':''}</summary>${text?`<p>${e(text)}</p>`:''}${people?`<p>Featuring ${e(people)}</p>`:''}${projectApps({applications:apps})}</details>`:'';
 const photos=(p.gallery||[]).filter(x=>x.src&&x.src!==p.cover);
 function sequence(group){
 const selected=photos.map((x,i)=>({x,i})).filter(({x})=>(x.show||'')===group);
 return selected.length?`<div class="gallery photo-gallery photo-sequence" data-gallery="${e(p.id)}|gallery">${selected.map(({x,i})=>`<button class="gallery-item" data-image="${i}" aria-label="Open ${e(x.alt)}">${img(x.src,x.alt)}${x.label?`<span>${e(x.label)} ${icon('up')}</span>`:''}</button>`).join('')}</div>`:'';
 }
 const chapters=(p.shows||[]).map(s=>{
 const images=sequence(s.key)+executions({media:(p.media||[]).filter(m=>m.show===s.key)});
 return images||!photos.length?`<section class="show-story"><h2>${e(s.title)}</h2>${images}${credits(s.team,s.applications,s.people)}</section>`:'';
 }).join('');
 return `<a class="back project-back" href="#work">← Back</a>
 <article class="photo-story ${p.coverZoom?'curated':''}" data-story="${e(p.id)}"><div class="case-opening photo-opening">
 <header class="case-head"><div class="eyebrow">${e(p.series)}</div><h1>${e(p.title)}</h1>
 <p class="case-year">${e([p.model,p.featuredBrand,client(p),year(p)].filter(Boolean).join(' · '))}</p>
 ${p.overview?`<p class="photo-note">${e(p.overview)}</p>`:''}
 ${p.role?`<p class="byline">${e(p.role)}<br>${e(P.name)}</p>`:''}
 ${credits(p.credits,p.applications)}</header>
 <div class="case-cover" style="view-transition-name:project-${e(p.id)}">${p.coverZoom?`<button type="button" class="open-cover" data-gallery="${e(p.id)}|cover" data-image="0" aria-label="Enlarge ${e(p.title)}">${img(p.cover,p.coverAlt)}</button>`:img(p.cover,p.coverAlt)}${pending(p)?'<span class="asset-pending">Asset placeholder</span>':''}</div></div>
 ${sequence('')}${chapters}${executions({media:(p.media||[]).filter(m=>!m.show)})}${videoBlock(p.video)}${(p.videos||[]).map(videoBlock).join('')}
 ${mediaGallery(p,'directionMedia','Editorial layouts.','')}${mediaGallery(p,'processMedia','Process.','')}${mediaGallery(p,'btsMedia','Behind the scenes.','')}${mediaGallery(p,'finalMedia','Final images.','')}
 </article><div class="section-end">${relatedWork(p)}${button('Explore More Projects','#work','button secondary')}</div>${foot()}`;
}

function workItems(){let arr=sortedProjects();if(filter){const order=D.selection.rank[D.categories.indexOf(filter)],rank=p=>order.includes(p.id)?order.indexOf(p.id):999;const items=arr.filter(p=>p.categories.includes(filter)).sort((a,b)=>rank(a)-rank(b)||Number(b.primaryCategory===filter)-Number(a.primaryCategory===filter));return `<section class="category-section" id="${categoryId(filter)}"><a class="back" href="#work">← Category overview</a>${sectionHead('',filter)}${workGrid(items,filter)}${items.length?'':button('Contact Ivy','#contact','button secondary')}</section>`}return D.categories.map((c,i)=>{const items=D.selection.work[i].map(byId).filter(Boolean).slice(0,4);return items.length?`<section class="category-section" id="${categoryId(c)}"><header class="category-heading"><div>${sectionHead('',c)}</div><a class="text-link category-more" href="#work/${encodeURIComponent(c)}">Explore More ${icon('up')}</a></header>${workGrid(items,null)}</section>`:''}).join('')||`<div class="section-end">${button('Get in touch','#contact','button secondary')}</div>`}
function field(label,value){return value?`<h3>${e(label)}</h3><p>${e(value)}</p>`:''}
function mediaGallery(p,key,title,desc){
 if(key==='gallery'&&p[key]?.some(x=>x.group)){
  const imgs=p[key].filter(x=>x.src&&x.src!==p.cover);
  return [...new Set(imgs.map(x=>x.group))].map(group=>{
   const html=imgs.map((x,i)=>x.group===group?`<button class="gallery-item" data-image="${i}" aria-label="Open ${e(x.alt)}">${img(x.src,x.alt)}<span>${e(x.label)} ${icon('up')}</span></button>`:'').join('');
   return `<section class="brand-set"><h2>${e(group)}</h2><div class="brand-pairs" data-gallery="${e(p.id)}|gallery">${html}</div></section>`;
  }).join('');
 }
if(key==='edmMedia'&&p[key]?.length&&p[key].every(x=>x.motionId&&p.media?.some(m=>m.id===x.motionId)))return '';const items=(p[key]||[]).filter(x=>x.src && (key!=='gallery'||x.src!==p.cover));return items.length?`<section>${sectionHead('',title,desc)}${gallery(items,p.id+'|'+key,p.id==='secret-world'?'room-details':key==='edmMedia'?'edm-gallery':p.layout==='photography'?'photo-gallery':'')}</section>`:''}
// One execution can have several hosts. Only construct players on demand.
function hosts(m){
 const out=[];
 function add(key,raw){
  if(!raw)return;
  if(key==='local' && /^assets\/[\w./-]+\.mp4$/i.test(raw)&&!raw.slice(3).includes('..')){
   out.push({key,url:raw,name:'MP4',src:raw});return;
  }
  let u;try{u=new URL(raw)}catch{return}
  if(u.protocol!=='https:'||u.username||u.password)return;
  const h=u.hostname.replace(/^(www|m)\./,''),a=u.pathname.split('/').filter(Boolean);
  let id;
  if(h==='instagram.com'&&/^\/(p|reel|tv)\/[\w-]+\/?$/.test(u.pathname))
   out.push({key:'instagram',url:'https://www.instagram.com/'+a.join('/')+'/',name:'Instagram',src:'ig'});
  else if(['youtube.com','youtu.be','youtube-nocookie.com'].includes(h)&&/^[\w-]{11}$/.test(id=h==='youtu.be'?a[0]:a[0]==='watch'?u.searchParams.get('v'):a[1]))
   out.push({key:'youtube',url:u.href,name:'YouTube',src:'https://www.youtube-nocookie.com/embed/'+id+'?playsinline=1'});
  else if(['vimeo.com','player.vimeo.com'].includes(h)&&/^\d+$/.test(id=a[0]==='video'?a[1]:a[0])){
   const hash=u.searchParams.get('h')||(a[0]===id?a[1]:'');
   out.push({key:'vimeo',url:u.href,name:'Vimeo',src:'https://player.vimeo.com/video/'+id+(hash?'?h='+encodeURIComponent(hash):m.vimeoPlayerOptions?'?autopause=0&player_id=0&app_id=58479':'')});
  }else if(key==='reference'||key==='alternative')out.push({key,url:u.href,name:'Publication'});
 }
 for(const k of ['local','youtube','vimeo','instagram','alternative','reference'])add(k,m[k]);
 return out.filter((x,i)=>out.findIndex(y=>x.url===y.url)===i).sort((x,y)=>Number(y.key===m.preferred)-Number(x.key===m.preferred));
}
function executions(p){
 if(p.edmMedia?.length&&p.media?.some(m=>m.section==='Email design')){
  const clips=group=>executions({...p,media:p.media.filter(m=>m.section===group).map(({section,...m})=>m)});
  const key=p.motionStills?.length?'motionStills':'edmMedia',total=p.edmMedia.length+(p.motionStills?.length||0);
  const more=p.edmMedia.some(i=>!i.motionId)?gallery(p.edmMedia,p.id+'|edmMedia','edm-gallery'):'';
  return `<div class="campaign-pair"><section class="campaign-set">${sectionHead('','Web banner')}<div class="campaign-clips">${clips('Web banner')}</div></section><section class="campaign-set email-set">${sectionHead('','Newsletters')}<button class="button secondary browse-mail" data-gallery="${e(p.id)}|${key}" data-image="0">Browse all ${total} emails ↗</button><div class="news-row"><div class="campaign-clips">${clips('Email design')}</div>${more}</div></section></div>`+executions({...p,media:p.media.filter(m=>!['Email design','Web banner'].includes(m.section))})
 }
 if(p.media?.some(m=>m.section)){
  return [...new Set(p.media.map(m=>m.section))].map(section=>{
   const items=p.media.filter(m=>m.section===section).map(({section,...m})=>m);
   const html=executions({...p,media:items});
   if(section==='Email design'&&html&&p.edmMedia?.length){
    const key=p.motionStills?.length?'motionStills':'edmMedia', total=p.edmMedia.length+(p.motionStills?.length||0);
    return `<section class="campaign-set email-set">${sectionHead('Email design','Emails in motion.')}<button class="button secondary browse-mail" data-gallery="${e(p.id)}|${key}" data-image="0">Browse all ${total} emails ↗</button><div class="campaign-clips">${html}</div></section>`;
   }
   if(!html||section==='Publication')return html;
   return '<section class="campaign-set">'+sectionHead('',section==='Email design'?'Emails in motion.':e(section)+'.')+'<div class="campaign-clips">'+html+'</div></section>';
  }).join('');
 }
 const entries=[],refs=new Map();
 for(const m of [...(p.media||[])].sort((a,b)=>a.order-b.order)){

  const list=hosts(m),first=list.find(x=>x.src);
  const ref=x=>refs.set(x.url,`<a target="_blank" rel="noopener noreferrer" href="${e(x.url)}">${e(m.title)} · View ${x.name==='Publication'?'publication':'on '+x.name} ↗</a>`);
  if(m.referenceOnly && m.publicationThumbnail && first?.key==='instagram'){
   const pub={...m,referenceOnly:false,vimeo:'',youtube:'',thumbnail:m.publicationThumbnail,title:m.publicationTitle,preferred:'instagram'};
   entries.push('<section class="publication lee-reel"><h2>As published</h2>'+executions({media:[pub]})+'</section>');continue
  }
  if(!first||m.referenceOnly){list.forEach(ref);if(m.credits)refs.set(m.id,'<p>'+e(m.credits)+'</p>');continue}
  const ig=first.key==='instagram',ratio=/^[1-9]\d*\/[1-9]\d*$/.test(m.ratio)?m.ratio:'16/9';
  const label=ig&&!['video','reel'].includes(m.type)?'Open post':'Play video';
  const buttons=list.filter(x=>x.src).map((x,i)=>`<button type="button" class="${i?'alternate':'poster'}" data-open-media="${e(x.src)}" data-url="${e(x.url)}" aria-label="${e(m.title+' · '+x.name)}">${i?'Use '+x.name:m.thumbnail?img(m.thumbnail,'')+'<span>'+label+' · '+x.name+'</span>':label+' · '+x.name}</button>`).join('');
  const links=list.map(x=>{
   if(x.key==='reference'||(x.key==='instagram'&&!ig)){ref(x);return ''}
   return `<a href="${e(x.url)}" target="_blank" rel="noopener noreferrer">View ${x.key==='local'?'MP4':'on '+x.name} ↗</a>`;
  }).join('');
  const pool=p.motionStills?"motionStills":"edmMedia";const ix=(p[pool]||[]).findIndex(x=>x.motionId===m.id);
  const still=ix<0?'':`<div class="paired-email edm-gallery" data-gallery="${e(p.id)}|${pool}"><button type="button" data-image="${ix}">View ${e(p[pool][ix].label)}${p[pool][ix].gif?" · GIF":""} ↗</button></div>`;
  entries.push(`<article class="execution" style="--ratio:${ratio};--limit:${Math.max(40,Math.round(75*Number(ratio.split('/')[0])/Number(ratio.split('/')[1])))}vh"><h3>${e(m.title)}</h3>${buttons}<div class="screen" aria-live="polite"></div><button type="button" data-close-media hidden>Close player ×</button><button type="button" class="retry-player" hidden>Retry player</button>${still}${links}${m.credits?'<p>'+e(m.credits)+'</p>':''}</article>`);
 }
 return entries.join('')+(refs.size?`<section class="publication"><h3>As published</h3>${[...refs.values()].join('')}</section>`:'');
}
if('IntersectionObserver' in window){
 const clips=new IntersectionObserver(items=>items.forEach(x=>{if(!x.isIntersecting)x.target.pause()}));

 main.addEventListener('play',ev=>{if(ev.target.matches('.execution video'))clips.observe(ev.target)},true);
 main.addEventListener('pause',ev=>{if(ev.target.matches('.execution video'))clips.unobserve(ev.target)},true);
}
let igLoader;
function dismissMedia(box,focus){
 box.querySelector('.retry-player').hidden=true;
 box.querySelector('.screen').replaceChildren();
 box.querySelector('[data-close-media]').hidden=true;
 const poster=box.querySelector('.poster');poster.hidden=false;
 if(focus)poster.focus({preventScroll:true});
}
main.addEventListener('click',async event=>{
 const retry=event.target.closest('.retry-player');
 if(retry){
  const box=retry.closest('.execution'), source=box.querySelector('.poster');
  dismissMedia(box,false);source.click();return;
 }
 const button=event.target.closest('[data-open-media],[data-close-media]');
 if(!button)return;
 const box=button.closest('.execution'),screen=box.querySelector('.screen');
 if(button.hasAttribute('data-close-media'))return dismissMedia(box,true);
 main.querySelectorAll('.execution [data-close-media]:not([hidden])').forEach(x=>dismissMedia(x.parentElement,false));
 const src=button.dataset.openMedia,close=box.querySelector('[data-close-media]');
 box.querySelector('.poster').hidden=true;close.hidden=false;
 const node=document.createElement(src==='ig'?'blockquote':src.startsWith('https:')?'iframe':'video');
 node.title=button.getAttribute('aria-label');node.setAttribute('aria-label',node.title);
 screen.replaceChildren(node);
 box.querySelector('.retry-player').hidden=node.tagName==='VIDEO';
 close.focus({preventScroll:true});
 if(src==='ig'){
  node.className='instagram-media';node.dataset.instgrmPermalink=button.dataset.url;node.dataset.instgrmVersion='14';if(box.closest('.lee-reel'))node.setAttribute('data-instgrm-captioned','');
  node.textContent='Opening Instagram… If unavailable, use the link below.';
  setTimeout(()=>{if(node.isConnected&&!screen.querySelector('iframe'))node.textContent='Instagram is taking longer than expected. Use the link below.'},9000);
  try{
   if(!window.instgrm)await (igLoader??=new Promise((ok,fail)=>{
    const script=document.createElement('script');script.src='https://www.instagram.com/embed.js';script.onload=ok;script.onerror=fail;document.head.append(script);
   }));
   if(node.isConnected)window.instgrm.Embeds.process();
  }catch{igLoader=null;node.textContent='Use the Instagram link below to view this post.'}
 }else{
  if(node.tagName==='IFRAME'){node.allowFullscreen=true;node.allow='fullscreen; picture-in-picture; encrypted-media';node.referrerPolicy='strict-origin-when-cross-origin'}
  else{node.controls=true;node.playsInline=true;node.muted=true;node.loop=!reduced()&&box.closest(".campaign-set")!==null}
  node.src=src;
  if(node.tagName==='VIDEO')node.play().catch(()=>{});
 }
});

function videoBlock(v){if(!v||!(v.src||v.url||v.embed))return '';let ratio=/^(\d+\/\d+)$/.test(v.ratio||'')?v.ratio:'16/9';return `<section class="motion-module">${sectionHead('',v.label||'See it in motion.')}${v.placeholder?`<div class="video-slot" style="--video-ratio:${e(ratio)}">${img(v.poster,'Video poster placeholder')}<span>Video and poster requested</span></div>`:''}${v.src?`<video class="video" style="--video-ratio:${e(ratio)}" controls playsinline preload="none" ${v.poster?`poster="${e(v.poster)}"`:''} src="${e(v.src)}">Your browser does not support video.</video>`:''}${v.embed?`<iframe class="video embed" style="--video-ratio:${e(ratio)}" title="${e(v.label||'Project video')}" src="${e(v.embed)}" loading="lazy" allow="fullscreen; picture-in-picture" allowfullscreen></iframe>`:''}${v.url?`<a class="button secondary" href="${e(v.url)}" target="_blank" rel="noopener noreferrer">Watch video ${icon('up')}</a>`:''}</section>`}
function physicalPresentation(p){const stages=[['conceptMedia','Concept'],['digitalMedia',p.id==='bianca-birthday'?'Initial acrylic design drafts':p.id==='bb-activation'?'Initial draft mockup':['booby-banners','booby-crane','bianca-birthday'].includes(p.id)?'Initial design process':'Digital design'],['physicalMedia','Physical execution']].filter(([key])=>(p[key]||[]).some(x=>x.src));if(!stages.length)return '';return `<section class="physical-presentation" data-production="${p.id}"><header class="section-heading"><div class="eyebrow">Experiential design</div><h2>${p.id==='trophy'?'Trophy development':p.id==='sunnies-vm'?'The Animals Observatory':stages.some(([k])=>k==='physicalMedia')&&stages.length>1?'From digital <em>to physical</em>':stages.some(([k])=>k==='physicalMedia')?'On site':'Design details'}</h2></header><div class="physical-stages">${stages.map(([key,title])=>`<div class="physical-stage"><h3>${p.id==='trophy'&&key==='physicalMedia'?'Fabrication process':p.id==='booby-crane'&&key==='digitalMedia'?'Initial design process and guide':title}</h3>${gallery(p[key].filter(x=>x.src),p.id+'|'+key)}</div>`).join('')}</div></section>`}
function relatedWork(p){
 const links=(p.relatedProjects||[]).map(id=>publicProjects().find(q=>q.id===id&&id!==p.id)).filter(Boolean);
 return links.length?`<aside class="related-work">${links.map(q=>`<a class="text-link" ${q.directPost?'href="'+e(q.media[0].instagram)+'" target="_blank" rel="noopener noreferrer"':'href="#project/'+e(q.id)+'"'}>${tile(q,'related')}${e(q.title)} ↗</a>`).join('')}</aside>`:'';
}
function project(p){
 if(!p)return pageHead('404','Project not found.','Return home to explore selected work.');
 if(p.series)return photoProject(p);
 const lead=(p.media||[]).find(m=>m.thumbnail&&m.thumbnail===p.cover);
 const leadHtml=lead?executions({media:[{...lead,instagram:(lead.youtube||lead.vimeo)?'':lead.instagram}]}):'';
 const rest=leadHtml?{media:p.media.flatMap(m=>m!==lead?[m]:(m.youtube||m.vimeo)&&m.instagram?[{...m,vimeo:'',youtube:'',referenceOnly:true}]:[])}:p;
 const overview=[p.overview||p.summary,p.objective].filter(x=>String(x||'').trim());
 const detail=(label,value)=>(Array.isArray(value)?value.length:String(value||'').trim())?`<div><dt>${e(label)}</dt><dd>${e(Array.isArray(value)?value.join(' · '):value)}</dd></div>`:'';
 const partners=(p.productionCredits||[]).filter(x=>x.name && x.scope && /^https:\/\//.test(x.url));
 const partnerList=partners.length?`<section class="production-credits"><h3>Production partners</h3><ul>${partners.map(x=>`<li><span>${e(x.scope)}</span><a href="${e(x.url)}" target="_blank" rel="noopener noreferrer">${e(x.name)} ↗</a></li>`).join('')}</ul></section>`:'';
 const roleCredits=[detail('Role',p.role),detail('Credits',p.credits),detail('Collaborators',p.collaborators)].join('');
 const process=(p.process||[]).filter(x=>x.title&&x.text);
 return `<a class="back project-back" href="#work">← Back</a><div data-case="${e(p.id)}" data-shape="${e(p.coverShape)}" class="case-opening layout-${e(p.layout)} ${p.layout==='photography'||p.primaryCategory==='Creative Direction & Photography'?'photo-opening':''}"><header class="case-head"><div><div class="eyebrow">${e([p.client].filter(c=>c&&!p.title.toLowerCase().includes(c.toLowerCase())).join(''))}</div><h1>${e(p.title)}</h1>${year(p)?`<p class="case-year">Year <span>${e(year(p))}</span></p>`:''}</div></header><div class="case-cover" style="view-transition-name:project-${e(p.id)}">${leadHtml||img(p.cover,p.coverAlt)}${pending(p)?'<span class="asset-pending">Asset placeholder</span>':''}</div></div>
 ${overview.length||roleCredits||projectApps(p)?`<section class="case-overview"><h2>${overview.length?'Overview':'Credits'}</h2><div>${overview.map(x=>`<p>${e(x)}</p>`).join('')}${roleCredits?`<dl>${roleCredits}</dl>`:''}${partnerList}${projectApps(p)}</div></section>`:''}
 ${executions(rest)}${videoBlock(p.video)}${(p.videos||[]).length?`<div class="film-sequence">${p.videos.map(videoBlock).join('')}</div>`:''}${mediaGallery(p,'directionMedia',p.id==='anito'?'Character reference.':'Creative direction.','')}${mediaGallery(p,'gallery',p.id==='monarq-now-representing'?'Now representing.':p.id==='secret-world'?'Inside the room.':p.id==='gotyme-teaser'?'Inside the locker.':p.id==='ephemera'?'The workspace.':p.layout==='3d'?'Model studies.':p.layout==='motion'?'Selected stills.':({senka:'Social media graphics','tsubaki-watsons':'Watsons campaign artwork','fino-launch':'Launch stories',sunnies:'Digital campaign artwork','sunnies-vm':'In-store graphics','finetoday-bags':'Retail bag designs'})[p.id]||'Campaign artwork','')}${mediaGallery(p,'processMedia',p.id==='tsubaki-watsons'?'Design process':p.id==='bianca-birthday'?'Production proofs':p.id==='anito'?'Modelling and paint studies':'Packaging process','')}${mediaGallery(p,'btsMedia','Behind the scenes.','')}
 ${process.length?`<section>${sectionHead('Process','Behind the decisions.')}<div class="accordion">${process.map(x=>`<details class="module"><summary>${e(x.title)}<span>+</span></summary><p>${e(x.text)}</p></details>`).join('')}</div></section>`:''}
 ${p.comparison?`<section>${sectionHead('Compare','Explore the difference.',p.comparison.note)}<div class="comparison module" style="--position:50%"><div class="comparison-view">${img(p.comparison.before,p.comparison.beforeLabel)}${img(p.comparison.after,p.comparison.afterLabel,'after-image')}<span class="compare-line"></span><span class="compare-label before-label">${e(p.comparison.beforeLabel)}</span><span class="compare-label after-label">${e(p.comparison.afterLabel)}</span></div><label>Comparison position <input type="range" min="0" max="100" value="50" data-compare aria-label="Before and after comparison position"></label></div></section>`:''}
 ${physicalPresentation(p)}${mediaGallery(p,'finalMedia',p.id==='monarq-now-representing'?'In town.':'Final execution.','')}${p.results||p.links?.length?`<section class="case-overview"><h2>Outcome</h2><div>${p.results?`<p>${e(p.results)}</p>`:''}${(p.links||[]).map(l=>`<a class="text-link" href="${e(l.url)}" target="_blank" rel="noopener noreferrer">${e(l.label)} ${icon('up')}</a>`).join('')}</div></section>`:''}<div class="section-end">${relatedWork(p)}${button('Explore More Projects','#work','button secondary')}</div>${foot()}`
}

const appRegistry=new Map(D.applications.map(a=>[a.id,a]));
function appTile(a,compact=false){return `<div class="tool-tile ${compact?'compact-tool':''} ${a.logo?'':'fallback-tool'}">${a.logo?`<div class="tool-mark">${img(a.logo,a.alt||a.name)}</div>`:`<div class="tool-mark text-fallback">${e(a.name)}</div>`}${a.logo?`<span>${e(a.name)}</span>`:''}${a.learning&&!compact?'<small>Currently learning</small>':''}</div>`}
function toolkit(ids){return `<div class="toolkit">${ids.map(id=>appRegistry.get(id)).filter(Boolean).map(a=>appTile(a)).join('')}</div>`}
function projectApps(p){const apps=[...new Set(p.applications||[])].map(id=>appRegistry.get(id)).filter(Boolean);return apps.length?`<div class="project-apps"><h3>Applications used</h3><div class="project-toolkit">${apps.map(a=>appTile(a,true)).join('')}</div></div>`:''}
function tiktokUrl(raw,profile=false){try{const u=new URL(raw);if(u.protocol!=='https:'||!['www.tiktok.com','tiktok.com'].includes(u.hostname))return null;const match=u.pathname.match(profile?/^\/@[\w.-]+\/?$/:/^\/@[\w.-]+\/video\/(\d+)\/?$/);return match?{url:u.origin+u.pathname,id:match[1]}:null}catch{return null}}
function tiktokPreview(v,link,i){return `<button type="button" class="tiktok-preview" data-tiktok-id="${e(link.id)}" aria-label="Load TikTok video ${i+1}${v.caption?': '+e(v.caption):''}">${v.thumbnail?img(v.thumbnail,v.caption||'TikTok video preview'):'<span class="tiktok-placeholder">TikTok video '+String(i+1).padStart(2,'0')+'</span>'}<span class="tiktok-play" aria-hidden="true">▶</span></button>`}
function tiktokSection(){const t=P.tiktok;if(!t?.enabled)return '';const profile=tiktokUrl(t.profileUrl,true);const videos=(t.videos||[]).filter(v=>v.published!==false&&tiktokUrl(v.url)).sort((a,b)=>(a.order||0)-(b.order||0)).slice(0,4);if(!profile&&!videos.length)return '';return `<section class="beyond-screen"><header class="section-heading"><div class="eyebrow">Life outside work</div><h2>Beyond the <em>screen.</em></h2><p>A little adventure, a little experimentation, and a lot of curiosity.</p></header>${videos.length?`<div class="tiktok-grid" aria-label="Selected TikTok videos" tabindex="0">${videos.map((v,i)=>{const link=tiktokUrl(v.url);return `<article class="tiktok-card"><div class="tiktok-stage" data-video-index="${i}">${tiktokPreview(v,link,i)}</div>${v.caption?`<p>${e(v.caption)}</p>`:''}<a class="text-link" href="${e(link.url)}" target="_blank" rel="noopener noreferrer">Watch on TikTok ${icon('up')}</a></article>`}).join('')}</div>`:''}${profile?`<a class="button secondary" href="${e(profile.url)}" target="_blank" rel="noopener noreferrer">Find me on TikTok ${icon('up')}</a>`:''}</section>`}
function restoreTikTok(stage){if(!stage)return;clearTimeout(stage.tiktokTimer);if(stage.originalPreview){stage.replaceChildren(stage.originalPreview);stage.originalPreview=null}}
function loadTikTok(button){const id=button.dataset.tiktokId;if(!/^\d+$/.test(id))return;const stage=button.closest('.tiktok-stage');main.querySelectorAll('.tiktok-stage').forEach(s=>{if(s!==stage)restoreTikTok(s)});stage.originalPreview=button;const frame=document.createElement('iframe');frame.src='https://www.tiktok.com/player/v1/'+id+'?autoplay=0&controls=1&rel=0';frame.title=button.getAttribute('aria-label').replace('Load','Play');frame.allow='fullscreen; encrypted-media';frame.allowFullscreen=true;const close=document.createElement('button');close.type='button';close.className='tiktok-close';close.setAttribute('aria-label','Close TikTok player');close.textContent='×';close.addEventListener('click',()=>{restoreTikTok(stage);button.focus()});stage.replaceChildren(frame,close);close.focus({preventScroll:true});}
window.addEventListener('message',event=>{if(event.origin!=='https://www.tiktok.com'||!event.data||event.data['x-tiktok-player']!==true)return;const frame=[...main.querySelectorAll('.tiktok-stage iframe')].find(f=>f.contentWindow===event.source);if(!frame)return;if(event.data.type==='onPlayerError'||event.data.type==='onError'){const stage=frame.closest('.tiktok-stage');restoreTikTok(stage);toast('Video unavailable here. Use Watch on TikTok.')}});
main.addEventListener('error',event=>{const image=event.target;if(!(image instanceof HTMLImageElement)||!image.closest('.tiktok-preview'))return;const placeholder=document.createElement('span');placeholder.className='tiktok-placeholder';placeholder.textContent='TikTok video';image.replaceWith(placeholder)},true);
function formatDateRange(period){const parts=String(period||'').split(/\s+[–—-]\s+/);return parts.length===2?`<span class="date-range"><span>${e(parts[0])} —</span><span>${e(parts[1])}</span></span>`:e(period)}
function experienceRows(items){return `<div class="experience-list">${items.map(x=>x.periods?.length?`<details class="experience-row grouped-experience"><summary><span class="grouped-title"><strong>${e(x.company)}</strong><small>${e(x.role)}</small></span><span class="plus">+</span><span class="career-periods">${x.periods.map(t=>`<span class="career-period"><b>${e(t.type)}</b>${formatDateRange(t.period)}</span>`).join('')}</span></summary><div class="career-details">${x.periods.map(t=>`<div><h4>${e(t.type)} <span class="career-detail-date">${formatDateRange(t.period)}</span></h4><p>${e(t.description)}</p></div>`).join('')}</div></details>`:`<details class="experience-row"><summary><span><strong>${e(x.company)}</strong><small>${e(x.role)}</small></span><span class="experience-date">${formatDateRange(x.period)}</span><span class="plus">+</span></summary><p>${e(x.description)}</p></details>`).join('')}</div>`}
function toolGroup(group){const ids=group.ids.filter(id=>P.tools.includes(id)&&appRegistry.has(id));return ids.length?`<div class="tool-group"><h3>${e(group.title)}</h3>${toolkit(ids)}</div>`:''}
function compactExperience(title,items){return items.length?`<div class="experience-group"><h3>${e(title)}</h3>${experienceRows(items)}</div>`:''}
function profile(){const groups=P.toolGroups||[];return `<div class="compact-profile"><section class="profile-editorial"><a class="back" href="#home">← Home</a><div class="eyebrow">Profile & Experience / ${e(P.name)}</div><h1 class="profile-headline"><span class="mask-line"><span>${e(P.profileHeadline[0])}</span></span><span class="mask-line"><em>${e(P.profileHeadline[1])}</em></span></h1><div class="profile-intro"><div class="profile-portrait">${P.portrait?`<img src="${e(P.portrait)}" alt="${e(P.portraitAlt||'Portrait of '+P.name)}" width="1200" height="1500" style="object-position:${e(P.portraitFocalPoint||'50% 50%')};object-fit:${P.portraitFit==='cover'?'cover':'contain'}" decoding="async">`:'<span>IVY.</span><small>Portrait placeholder</small>'}</div><div class="profile-bio"><h2>Hi, I’m Ivy!</h2>${P.bio.map(t=>`<p>${e(t)}</p>`).join('')}<p class="profile-location">${e(P.location)}</p>${P.resume?'<div class="actions">'+resume()+'</div>':''}</div></div></section>${tiktokSection()}<section class="profile-toolkit">${sectionHead('Toolkit','My creative toolkit.')}<div class="profile-columns toolkit-columns"><div>${groups.slice(0,2).map(toolGroup).join('')}</div><div>${groups.slice(2).map(toolGroup).join('')}</div></div></section><section class="profile-experience">${sectionHead('Experience','Professional experience.')}<div class="profile-columns"><div>${compactExperience('Professional work',P.experience.filter(x=>x.professional&&x.company!=='Freelance'))}${compactExperience('Freelance',P.experience.filter(x=>x.company==='Freelance'))}</div><div>${compactExperience('Internships',P.experience.filter(x=>!x.professional))}</div></div></section><section class="profile-learning"><div class="profile-columns"><div>${sectionHead('Education','Learning & training.')}${experienceRows(P.education)}</div><div>${sectionHead('Leadership','Organisational experience.')}${experienceRows(P.organizations)}</div></div></section>${contact()}${foot()}</div>`}
function safeDecode(s){try{return decodeURIComponent(s)}catch{return ""}}
function render(){const hash=location.hash.slice(1)||'home';if(hash==='main')return;let [r,id]=hash.split('/');if(r==='project'&&id==='dbtk-mnlfw')id='mnlfw-25';if(r==='project'&&id==='ppf-shirt'&&publicProjects().some(p=>p.id==='gotyme-teaser'))id='gotyme-teaser';let route=['home','work','profile','contact','project'].includes(r)?r:({photos:'work',motion:'work',strategy:'work'}[r]||'home');if(route==='work'){let requested=id?safeDecode(id):({photos:'Creative Direction & Photography',motion:'Film & Motion',strategy:'Visual Design & Campaigns'}[r]);if(requested&&D.categories.includes(requested))filter=requested;else filter='';}if(document.querySelector('#lightbox').open)document.querySelector('#lightbox').close();main.innerHTML=route==='home'?home():route==='work'?work():route==='project'?project(publicProjects().find(p=>p.id===id)):route==='profile'?profile():pageHead('Contact','Let’s collaborate.','Get in touch for creative projects and collaborations.')+contact(true)+foot();main.querySelectorAll('a[target="_blank"]').forEach(el=>el.rel='noopener noreferrer');dock.innerHTML=nav.map(([key,label,ic])=>`<a href="#${key}" ${key===(route==='project'?'work':route)?'aria-current="page"':''} title="${label}">${icon(ic)}<span>${label}</span></a>`).join('');document.title=route==='home'?'Vanessa “Ivy” Serafica — Multidisciplinary Creative':route==='work'&&filter?filter+' | '+P.name:(route==='project'?(publicProjects().find(p=>p.id===id)?.title||'Project'):route==='home'?'Portfolio':nav.find(n=>n[0]===route)?.[1])+' | '+P.name;window.scrollTo({top:0,behavior:'instant'});main.focus({preventScroll:true});refine();initMotion();const signature=main.querySelector('.signature-name img');if(signature){const fallback=()=>{const heading=signature.parentElement;heading.classList.remove('has-artwork');heading.textContent=P.name};signature.addEventListener('error',fallback,{once:true});if(signature.complete&&!signature.naturalWidth)fallback()}}
const dialog=document.querySelector('#lightbox'), lbImg=document.querySelector('#lightbox-image'),lbCaption=document.querySelector('#lightbox-caption');let activeGallery=[],imageIndex=0,previousFocus=null;
function updateLightbox(){let x=activeGallery[imageIndex];
 const gif=document.querySelector('#toggle-gif');gif.hidden=!x.gif;gif.textContent='Play GIF';gif.setAttribute('aria-pressed','false');dialog.classList.toggle('long-email',x.long===true||x.email===true);lbImg.src=x.src;dialog.scrollTop=0;lbImg.alt=x.alt;document.querySelector('#lightbox-original').href=x.src;lbCaption.textContent=`${imageIndex+1} / ${activeGallery.length} · ${x.label||x.alt||''}`;document.querySelector('#prev-image').disabled=activeGallery.length<2;document.querySelector('#next-image').disabled=activeGallery.length<2;}
document.querySelector('#toggle-gif').onclick=ev=>{
 const x=activeGallery[imageIndex];if(!x?.gif)return;
 const b=ev.currentTarget,playing=b.getAttribute('aria-pressed')==='true';
 b.setAttribute('aria-pressed',String(!playing));b.textContent=playing?'Play GIF':'Stop GIF';lbImg.src=playing?x.src:x.gif;
};
dialog.addEventListener('close',()=>lbImg.removeAttribute('src'));
function shiftImage(n){imageIndex=(imageIndex+n+activeGallery.length)%activeGallery.length;updateLightbox()}
function toast(msg){let t=document.querySelector('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove('show'),2500)}
main.addEventListener('click',async ev=>{const tt=ev.target.closest('[data-tiktok-id]');if(tt){loadTikTok(tt);return}let g=ev.target.closest('[data-image]');if(g){let id=g.closest('[data-gallery]').dataset.gallery;const [pid,key]=id.split('|');const projectData=publicProjects().find(p=>p.id===pid);if(!projectData)return;activeGallery=(key==='cover'?[]:projectData[key||'gallery']||[]).filter(x=>x.src&&((key||'gallery')!=='gallery'||x.src!==projectData.cover));if(key==='edmMedia')activeGallery=activeGallery.map(x=>({...x,email:true}));imageIndex=+g.dataset.image;
if(projectData.coverZoom&&(key==='gallery'||key==='cover')){
 activeGallery=[{src:projectData.cover,alt:projectData.coverAlt,label:projectData.title},...projectData.gallery.filter(x=>x.src&&x.src!==projectData.cover)];
 if(key==='gallery')imageIndex++;
}
if(key==='edmMedia'||key==='motionStills'){
 const chosen=activeGallery[imageIndex];
 activeGallery=[...(projectData.motionStills||[]),...(projectData.edmMedia||[])].filter(x=>x.src).map(x=>({...x,email:true}));
 imageIndex=Math.max(0,activeGallery.findIndex(x=>x.src===chosen.src));
}previousFocus=g;updateLightbox();dialog.showModal();return}if(ev.target.closest('[data-copy]')&&P.email){try{await navigator.clipboard.writeText(P.email);toast('Email copied.')}catch{const a=document.createElement('textarea');a.value=P.email;document.body.append(a);a.select();try{toast(document.execCommand('copy')?'Email copied.':'Copy manually: '+P.email)}catch{toast('Copy manually: '+P.email)}a.remove()}}});
main.addEventListener('input',ev=>{if(ev.target.matches('[data-compare]'))ev.target.closest('.comparison').style.setProperty('--position',ev.target.value+'%')});
document.querySelector('#close-lightbox').onclick=()=>dialog.close();document.querySelector('#prev-image').onclick=()=>shiftImage(-1);document.querySelector('#next-image').onclick=()=>shiftImage(1);dialog.addEventListener('click',ev=>{if(ev.target===dialog)dialog.close()});dialog.addEventListener('close',()=>previousFocus?.focus({preventScroll:true}));dialog.addEventListener('keydown',ev=>{if(ev.key==='ArrowLeft')shiftImage(-1);if(ev.key==='ArrowRight')shiftImage(1)});
const reduced=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function transition(fn){if(document.startViewTransition&&!reduced())document.startViewTransition(fn);else fn()}
let revealObserver,stripObserver;
function initMotion(){const first=main.querySelector('[data-discipline]');if(first)previewDiscipline(first);revealObserver?.disconnect();stripObserver?.disconnect();if(!reduced()&&'IntersectionObserver' in window){revealObserver=new IntersectionObserver(entries=>entries.forEach(x=>{if(x.isIntersecting){x.target.classList.add('is-visible');revealObserver.unobserve(x.target)}}),{threshold:.08});main.querySelectorAll('.project-art,.gallery-item,.section-heading,.tool-tile,.profile-portrait,.tiktok-card').forEach((x,i)=>{x.classList.add('reveal-ready');x.style.setProperty('--delay',`${(i%4)*65}ms`);revealObserver.observe(x)});let strip=main.querySelector('.moving-section');stripObserver=new IntersectionObserver(es=>es.forEach(x=>x.target.classList.toggle('offscreen',!x.isIntersecting)));if(strip)stripObserver.observe(strip);const hero=main.querySelector('.signature-hero');if(hero)stripObserver.observe(hero)}}
function previewDiscipline(a){let p=previewAt(Number(a.dataset.discipline)),im=main.querySelector('#discipline-image');if(!p||!im)return;im.dataset.art=p.id;im.dataset.view='preview';im.src=p.tile||p.cover;const [d,t=d,m=t]=p.crops?.preview||p.focus||['50% 50%'];im.style.cssText=`--desktop:${d};--tablet:${t};--mobile:${m}`;applyArt(im);main.querySelector('#discipline-caption').textContent=p.title;if(!reduced()&&im.animate&&a.matches(':hover,:focus-visible'))im.animate([{clipPath:'inset(0 0 0 100%)'},{clipPath:'inset(0)'}],{duration:450,easing:'cubic-bezier(.2,.7,.2,1)'})}
main.addEventListener('pointerover',ev=>{let a=ev.target.closest('[data-discipline]');if(a&&!a.contains(ev.relatedTarget))previewDiscipline(a)});main.addEventListener('focusin',ev=>{let a=ev.target.closest('[data-discipline]');if(a)previewDiscipline(a)});
main.addEventListener('click',ev=>{let b=ev.target.closest('[data-pause]');if(b){let section=b.closest('.moving-section'),paused=section.classList.toggle('paused');if(!paused)section.querySelector('.moving-viewport').scrollLeft=0;b.setAttribute('aria-pressed',String(paused));b.setAttribute('aria-label',paused?'Resume gallery':'Pause gallery');b.title=paused?'Resume gallery':'Pause gallery';b.innerHTML=paused?'<span aria-hidden="true">▶</span>':'<span aria-hidden="true">Ⅱ</span>'}});
// Keyboard and touch users can manually browse the gallery without a moving target.
main.addEventListener('focusin',ev=>{const v=ev.target.closest('.moving-viewport');if(v&&ev.target.matches(':focus-visible'))v.classList.add('manual-browse')});
main.addEventListener('focusout',ev=>{const v=ev.target.closest('.moving-viewport');if(v&&!v.contains(ev.relatedTarget)){v.classList.remove('manual-browse');v.scrollLeft=0}});
main.addEventListener('pointerdown',ev=>{const v=ev.target.closest('.moving-viewport');if(v&&ev.pointerType==='touch')v.closest('.moving-section').classList.add('touching')});
function endTouch(){main.querySelector('.moving-section')?.classList.remove('touching')}
window.addEventListener('pointerup',endTouch);window.addEventListener('pointercancel',endTouch);
main.addEventListener('click',ev=>{const scroll=ev.target.closest('[data-scroll-work]');if(scroll){document.querySelector('#selected-intro')?.scrollIntoView({behavior:reduced()?'instant':'smooth'});return}const b=ev.target.closest('[data-float-pause]');if(b){const paused=b.closest('.signature-hero').classList.toggle('float-paused');b.setAttribute('aria-pressed',String(paused));b.setAttribute('aria-label',paused?'Resume floating elements':'Pause floating elements');b.title=b.getAttribute('aria-label');b.textContent=paused?'▶':'Ⅱ'}});
// Each history entry has its own position, including repeated visits to one route.
history.scrollRestoration='manual';
let entry, pendingOrigin, restoring=false, cancelRestore;
const positions=new Map();
function applyArt(im){
 const p=byId(im.dataset.art),v=im.dataset.view;
 if(!p)return;
 const bp=innerWidth<=640?'mobile':innerWidth<=1100?'tablet':'desktop';
 const a=p.artDirection?.[v]||{},c={...a.base,...a[bp]};
 const key=im.dataset.art+'-'+v;
 if(im._artKey!==key){im._src=im.getAttribute('src');im._set=im.srcset;im._artKey=key}
 const src=c.image||im._src;
 if(src!==im.getAttribute('src')){im.srcset=c.image?'':im._set;im.src=src}
 const box=im.closest('.project-art,.case-cover,.strip-shot,.mosaic-tile')||im;
 box.style.setProperty('aspect-ratio',c.ratio||'','important');
 im.style.setProperty('object-position',c.align||((c.x!=null||c.y!=null)?(c.x??50)+'% '+(c.y??50)+'%':''),'important');
 im.style.scale=c.zoom||'';
 im.style.transformOrigin=c.origin||'50% 50%';
 if(v==='opening'&&c.ratio){im.style.height='100%';im.style.objectFit='contain'}
}
function fitTitles(){
 main.querySelectorAll('.case-head h1,.category-section>.section-heading h2,.category-heading h2').forEach(h=>{
   h.style.fontSize='';let n=parseFloat(getComputedStyle(h).fontSize);
   while(h.scrollWidth>h.clientWidth+1&&n>17)h.style.fontSize=(--n)+'px';
 });
}
function refine(){
 main.querySelector('.tiktok-grid')?.insertAdjacentHTML('afterend','<span class="swipe-hint">Swipe for more videos →</span>');
 const picker=main.querySelector('.cat-picker');
 if(picker){
  picker.onclick=()=>picker.setAttribute('aria-expanded',String(picker.getAttribute('aria-expanded')!=='true'));
  main.onkeydown=ev=>{if(ev.key==='Escape'&&picker.getAttribute('aria-expanded')==='true'){picker.click();picker.focus()}};
 }
 main.querySelectorAll('.category-heading+.category-grid').forEach(grid=>{
  const cue=document.createElement('div');cue.className='swipe-hint';
  const btn=document.createElement('button');btn.type='button';
  const sync=()=>{const end=grid.scrollWidth-grid.scrollLeft-grid.clientWidth<3;
   btn.textContent=end?'← Back to first':'Show last →';
   btn.onclick=()=>grid.scrollTo({left:end?0:grid.scrollWidth,behavior:reduced()?'instant':'smooth'})};
  cue.append('Swipe to browse',btn);grid.after(cue);sync();grid.addEventListener('scroll',sync,{passive:true});
 });
 main.querySelectorAll('.discipline-list img').forEach(i=>{i.loading='eager';i.decoding='sync'});

 for(const im of main.querySelectorAll('.poster img')){
   const w=+im.getAttribute('width'),h=+im.getAttribute('height');
   if(w&&h){const btn=im.closest('.poster');btn.style.width='min(100%, '+w+'px, '+65*w/h+'vh)';btn.style.aspectRatio=w+'/'+h;im.style.width='100%';im.style.height='100%';im.decoding='sync'}
 }
 const opening=main.querySelector('.case-cover img');
 if(opening){opening.dataset.art=location.hash.split('/')[1];opening.dataset.view='opening'}
 main.querySelectorAll('img[data-art]').forEach(applyArt);
 const active=main.querySelector('.category-nav [aria-current]');if(active)active.parentNode.scrollLeft=active.offsetLeft-active.parentNode.offsetLeft-10;fitTitles();document.fonts.ready.then(fitTitles);
 main.querySelectorAll('.news-row,[data-story="mnlfw-25"] .photo-sequence,[data-gallery="bianca-birthday|physicalMedia"],[data-gallery="bb-activation|physicalMedia"],[data-gallery="sunnies-vm|digitalMedia"],[data-gallery="bb-activation|digitalMedia"]').forEach(row=>{
  row.classList.add('filmrail');row.tabIndex=0;row.setAttribute('role','region');
  const name=row.parentElement.querySelector('h2,h3')?.textContent||'Gallery';
  row.setAttribute('aria-label',name);
  const tools=document.createElement('div');tools.className='railbuttons';tools.innerHTML='<span class="swipe-hint">Swipe or scroll to browse</span>';
  for(const dir of [-1,1]){
   const b=document.createElement('button');b.textContent=dir<0?'←':'→';b.setAttribute('aria-label',(dir<0?'Scroll left in ':'Scroll right in ')+name);
   b.onclick=()=>row.scrollBy({left:dir*((row.querySelector('.execution')||row.firstElementChild).offsetWidth+14),behavior:reduced()?'instant':'smooth'});tools.append(b)
  }
  row.after(tools);
  const update=()=>tools.hidden=row.scrollWidth<=row.clientWidth+1;
  new ResizeObserver(update).observe(row);update();
 });
}
window.addEventListener('resize',()=>{main.querySelectorAll('img[data-art]').forEach(applyArt);fitTitles()});

function capture(link){
 const rail=main.querySelector('.moving-viewport'),track=rail?.querySelector('.moving-track');
 return {x:scrollX,y:scrollY,index:link?[...document.links].indexOf(link):-1,
   rail:rail?.scrollLeft,phase:track?.getAnimations()[0]?.currentTime,
   paused:!!rail?.closest('.paused'),manual:rail?.classList.contains('manual-browse'),
   rails:[...main.querySelectorAll('.filmrail,.category-heading+.category-grid')].map(g=>g.scrollLeft),tabs:main.querySelector('.category-nav')?.scrollLeft,
   details:[...main.querySelectorAll('details')].map(d=>d.open)};
}
function remember(link){
 const pos=capture(link);pos.anchor=link.getBoundingClientRect().top;pos.width=innerWidth;positions.set(entry.id,pos);
 history.replaceState({...entry,pos},'');
}
window.addEventListener('scroll',()=>{
 if(!restoring&&entry?.hash===location.hash&&entry&&entry.id===history.state?.id){
  const last={...positions.get(entry.id)};if(last.y!==scrollY)delete last.anchor;
  positions.set(entry.id,{...last,x:scrollX,y:scrollY});
 }
},{passive:true});
function arrive(){cancelRestore?.();
 
 entry=history.state?.id?history.state:{id:Date.now()+Math.random(),hash:location.hash,back:pendingOrigin||null};
 pendingOrigin=null;
 history.replaceState(entry,'');
 const pos=positions.get(entry.id)||entry.pos;
 restoring=!!pos;
 render();
 if(!pos)return;
 // Restore previously visited long pages without waiting for the lazy threshold.
 const restoreImages=pos.y>0?[...main.querySelectorAll('.case-opening img,.campaign-set img')]:[];
 for(const image of restoreImages) image.loading='eager';
 const id=entry.id,rail=main.querySelector('.moving-viewport'),tabs=main.querySelector('.category-nav');
 main.querySelectorAll('details').forEach((d,i)=>d.open=!!pos.details?.[i]);
 main.querySelectorAll('.reveal-ready').forEach(x=>x.classList.add('is-visible'));
 if(rail){
  if(pos.paused)rail.closest('.moving-section').querySelector('[data-pause]').click();
  if(pos.manual)rail.classList.add('manual-browse');
  rail.scrollLeft=pos.rail||0;
  const animation=rail.querySelector('.moving-track').getAnimations()[0];
  if(animation&&pos.phase!=null)animation.currentTime=pos.phase;
 }
 main.querySelectorAll('.filmrail,.category-heading+.category-grid').forEach((g,i)=>g.scrollLeft=pos.rails?.[i]||0);if(tabs)tabs.scrollLeft=pos.tabs||0;
 const target=document.links[pos.index];
 target?.focus({preventScroll:true});
 const place=()=>scrollTo({top:pos.y,left:pos.x,behavior:'instant'});
 // Reconcile late media layout without fighting the next user interaction.
 const abort=new AbortController();
 const stop=cancelRestore=()=>{abort.abort();if(entry.id===id)restoring=false};
 for(const evt of ['wheel','keydown','pointerdown','touchstart','hashchange'])
   window.addEventListener(evt,stop,{once:true,passive:true,signal:abort.signal});
 const observer=new ResizeObserver(()=>{
   if(entry.id!==id||abort.signal.aborted)return;
   if(target&&pos.width!==innerWidth&&Number.isFinite(pos.anchor)&&!target.closest('#dock,.topbar,.project-back')){
     const delta=target.getBoundingClientRect().top-pos.anchor;
     if(Math.abs(delta)>1)scrollBy({top:delta,behavior:'instant'});
   }else place();
 });
 observer.observe(main);
 abort.signal.addEventListener('abort',()=>observer.disconnect(),{once:true});
 Promise.allSettled(restoreImages.map(i=>i.decode())).then(()=>{
  if(!abort.signal.aborted&&entry.id===id&&pos.width===innerWidth)place();
 });
 setTimeout(stop,3500);
 place();
 requestAnimationFrame(()=>{if(entry.id===id&&!abort.signal.aborted){restoring=false}});
}
document.addEventListener('click',ev=>{
 const link=ev.target.closest('a[href^="#"]');
 if(!link||ev.defaultPrevented||ev.metaKey||ev.ctrlKey||ev.altKey||ev.shiftKey||link.matches('.skip'))return;
 const hash=link.getAttribute('href');
 remember(link);
 if(entry.back&&(link.matches('.project-back,.section-end > a[href="#work"]')||link.matches('.category-section>.back')&&entry.back==='#work')){
  ev.preventDefault();history.back();return;
 }
 if(hash===location.hash){ev.preventDefault();scrollTo(0,0);return}
 pendingOrigin=location.hash||'#home';
});
let generation=0;
window.addEventListener('hashchange',()=>{
 cancelRestore?.();const n=++generation;
 transition(()=>{if(n===generation)arrive()});
});
document.querySelector('.skip').addEventListener('click',ev=>{ev.preventDefault();main.focus();main.scrollIntoView()});
applyBranding();arrive();

