import {projects, categories, email} from './archive.mjs';

const esc = value => String(value).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function renderPage(route, root = '/', portable = false) {
  const link = path => root + path + (portable ? (path ? '/' : '') + 'index.html' : '');
  const art = (kind, n) => root + 'art/' + kind + '-' + n + '.webp';
  const projectLink = p => link('projects/' + p.slug);
  const thumb = (p, eager = false) => `<img src="${art('cover',p.cover)}" alt="${esc(p.boards.find(b=>b.page===p.cover)?.caption||p.title)}" loading="${eager?'eager':'lazy'}" decoding="async">`;
  const mark = '<span class="flower" aria-hidden="true">✳</span>';
  const nav = `<a class="skip" href="#main">Skip to content</a><header><a class="signature" href="${link('')}" aria-label="Erin, home">erin<span>✳</span></a><nav aria-label="Main navigation">${[['work','Work'],['about','About'],['contact','Contact ↗']].map(([path,label])=>`<a href="${link(path)}" ${route===path?'aria-current="page"':''}>${label}</a>`).join('')}</nav></header>`;
  const card = (p, eager=false) => `<article class="piece" data-category="${esc(p.category)}"><a href="${projectLink(p)}"><div class="frame">${thumb(p,eager)}</div><div class="caption"><h3>${p.title}</h3><span>${p.category}</span></div></a><p>${p.subtitle}</p></article>`;
  const footer = `<footer><span>Palae Thwe · Graphic design</span><a href="${link('contact')}">Get in touch ↗</a><a href="#top">Back to top ↑</a></footer>`;
  let body='';
  if (!route) {
    const p=projects[1], other=projects[2];
    body=`<section class="hero"><div class="hero-type"><p class="eyebrow">Palae Thwe <i></i> Graphic designer</p><h1>Erin’s<br><em>portfolio</em><span>.</span></h1><p class="intro">I turn the things I notice into identities, illustrated worlds and objects you can hold.</p><a class="underline" href="#selected">Explore selected work ↓</a></div><div class="assemblage"><a class="print print-back" href="${projectLink(other)}">${thumb(other,true)}<span>View from Beyond</span></a><a class="print print-front" href="${projectLink(p)}">${thumb(p,true)}<span>Choco Cherish <b>↗</b></span></a></div></section>
    <section id="selected" class="section"><div class="section-head"><div><p class="eyebrow">From the portfolio</p><h2>Selected <em>work.</em></h2></div><a class="underline" href="${link('work')}">All projects ↗</a></div><div class="selected">${[projects[0],projects[3],other,projects[4]].map(p=>card(p)).join('')}</div></section>
    <aside class="postscript">${mark}<div><p class="eyebrow">A note from Erin</p><p>Design is where I put a feeling into colour, a story into an object, or a little personality into a letter.</p><a class="underline" href="${link('about')}">More about me ↗</a></div></aside>`;
  } else if(route==='work'){
    body=`<section class="section archive"><p class="eyebrow">Portfolio index</p><h1>The work<em>.</em></h1><p class="dek">Packaging, identities, images and experiments.</p><div class="filters" aria-label="Filter projects">${['All',...categories].map((c,i)=>`<button type="button" data-filter="${c}" aria-pressed="${!i}">${c}</button>`).join('')}</div><p class="count" aria-live="polite">${projects.length} projects</p><div class="catalogue">${projects.map((p,i)=>card(p,i<2)).join('')}</div></section>`;
  } else if(route==='about'){
    body=`<section class="section"><p class="eyebrow">About the designer</p><div class="bio"><div><h1>Hello, I’m<br><em>Erin.</em></h1><p class="dek">My name is Palae Thwe. I’m a graphic designer and a graduate of Assumption University’s Creative Communication Design programme.</p><p>I like observing the world around me and turning what I notice into visual ideas. I’m drawn to romantic colours, expressive lettering and the small imperfections that make an image feel personal.</p></div><figure class="portrait"><img src="${art('cover',3)}" alt="Palae Thwe" /><figcaption>Palae Thwe / Erin</figcaption></figure></div><div class="facts"><section><h2>Education</h2><p>Bachelor of Fine Arts in Creative Communication Design<br>Assumption University · 2022–2026</p><p>University scholarship recipient.</p></section><section><h2>Practice</h2><p>Freelance graphic designer since 2025. Graphic design intern at Binance TH. PR and media roles with AU Myanmar Students Community and AU International Students Community.</p></section><section><h2>Tools & languages</h2><p>Illustrator, Photoshop, InDesign, Procreate, SketchUp, Figma and Wix.</p><p>Burmese and English.</p></section></div><h2 class="small-title">Community & leadership</h2><div class="boards">${[60,61,62].map((n,i)=>board(n,['AU Myanmar Students Community','AU International Students Community','Unmasked, scholarship and university T-shirt campaign'][i])).join('')}</div></section>`;
  } else if(route==='contact'){
    body=`<section class="section letter"><p class="eyebrow">Correspondence</p><h1>Dear <em>Erin,</em></h1><p class="dek">Have a project in mind? I’d love to hear what you’re making.</p><a class="email" href="mailto:${email}">${email} ↗</a><div class="signoff">With love,<br><b>Erin</b> ${mark}</div></section>`;
  } else {
    const i=projects.findIndex(p=>route==='projects/'+p.slug),p=projects[i];
    if(!p) throw Error('Unknown page: '+route);
    const prev=projects[(i+projects.length-1)%projects.length],next=projects[(i+1)%projects.length];
    body=`<article class="section case"><a class="underline" href="${link('work')}">← Work index</a><div class="case-intro"><div><p class="eyebrow">${p.category}</p><h1>${p.title}</h1><p class="dek">${p.subtitle}</p></div><p>${p.overview}</p></div><div class="boards ${p.category==='Illustration'?'painting':''}">${p.boards.map(b=>board(b.page,b.caption)).join('')}</div><nav class="neighbors" aria-label="Other projects"><a href="${projectLink(prev)}"><small>← Previous</small>${prev.title}</a><a href="${projectLink(next)}"><small>Next →</small>${next.title}</a></nav></article>`;
  }
  function board(n,caption){return `<figure class="board"><a data-enlarge href="${art('board',n)}" aria-label="Enlarge: ${esc(caption)}"><img src="${art('board',n)}" width="2063" height="1459" loading="lazy" decoding="async" alt="${esc(caption)}"></a><figcaption>${esc(caption)} <span aria-hidden="true">⤢</span></figcaption></figure>`;}
  return `<div id="top">${nav}<main id="main" tabindex="-1">${body}</main>${footer}<dialog aria-label="Enlarged artwork"><button type="button" data-close autofocus>Close ×</button><img alt=""><p></p></dialog></div>`;
}
