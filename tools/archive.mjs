// Everything that is not on the front page. Nothing from the old site was dropped, and the words are the old site's own.
import { page, contact } from './shell.mjs';
import { films, watch } from './work.mjs';
const up = '../';
const row = (open, img, title, note, end = '') => `<li>${open}<img src="${up}${img}" loading="lazy" decoding="async" width="96" height="128" alt=""><b>${title}</b><span>${note}</span><i class="tab">${end}</i></a></li>`;
const own = (id, note) => { const x = films[id]; return row(watch(id, up, '', '').replace('</a>', ''), id === 'hhf' ? 'media/hhf/poster.jpg' : `media/poster/${id}.webp`, x.title, note || x.did, x.time); };
const tt = (user, id, title, note, end = 'TikTok') => row(`<a href="https://www.tiktok.com/@${user}/video/${id}" target="_blank" rel="noopener">`, `media/tt/${id}.jpg`, title, note, end);
const ig = (id, title) => row(`<a href="https://www.instagram.com/reel/${id}/" target="_blank" rel="noopener">`, `media/ig/${id}.jpg`, title, 'Trixy Castro', 'Instagram Reel');
const group = (title, text, rows, links = [], id = '') => `<section class="log"${id ? ` id="${id}"` : ''}>
    <header><h2>${title}</h2>${text ? `<p>${text}</p>` : ''}${links.length ? `<p class="to">${links.map(([t, h]) => `<a href="${h}" target="_blank" rel="noopener">${t}</a>`).join('')}</p>` : ''}</header>
    <ul>${rows.join('')}</ul>
  </section>`;
const logs = [
  group('The Vlog Bites', 'My independent clipping account, where I test hooks and formats on Filipino pop culture. It has also landed paid campaigns with brands and artists.', [
    tt('thevlogbites', '7664796552904461586', 'Del Monte × Vice Ganda', 'Paid campaign via Whop', '422K views'),
    tt('thevlogbites', '7672738782604512530', 'Sienna Spiro × Stell', 'Artist campaign'),
    tt('thevlogbites', '7673078462298688775', 'Toni on years of rejections', 'Featured edit'),
  ], [['@thevlogbites', 'https://www.tiktok.com/@thevlogbites']]),
  group('Success Unlocked', 'Short-form clips from full interview episodes: hook first, subtitled, key words in the brand’s pink. The first three play right here.', [
    own('andy-levine', 'Andy Levine'), own('mason-maggio', 'Mason Maggio'), own('adam-dorfman', 'Adam Dorfman'),
    tt('successunlocked_official', '7662812579152022798', 'They stole from him and lied', 'Dominique Wilkins'),
    tt('successunlocked_official', '7686512100138552590', 'Leadership goes beyond titles', 'Trixy Castro'),
    tt('successunlocked_official', '7679461218611957006', 'Nobody can give you confidence', 'Dominique Wilkins'),
    tt('successunlocked_official', '7686241726826122510', 'Ideas mean nothing without execution', 'Trixy Castro'),
  ], [['TikTok', 'https://www.tiktok.com/@successunlocked_official'], ['TikTok (Español)', 'https://www.tiktok.com/@successunlockedenespanol'], ['Instagram (Español)', 'https://www.instagram.com/successunlockedenespanol']], 'success-unlocked'),
  group('La Escuela Nueva', 'Spanish-language TikTok', [
    own('la-loba', 'La Loba'), own('yaritza', 'Yaritza'), own('arvin-saenz', 'Arvin Sáenz'),
    tt('laescuelanueva_', '7680598130332601614', 'Tu marca no es solo un logotipo', 'Español'),
    tt('laescuelanueva_', '7679051446091894030', 'Evento en vivo con La Loba', 'Español'),
    tt('laescuelanueva_', '7678024678006377741', '¿Autoempleo o negocio?', 'Español'),
  ], [['@laescuelanueva_', 'https://www.tiktok.com/@laescuelanueva_']], 'escuela'),
  group('Trixy Castro', 'Talking-head reels, English + Español', [
    ig('DekTTvQiAzA', 'If your clients don’t make money'), ig('DdZYogzlCLh', 'Dolly Parton didn’t wait on good luck'),
    ig('DcmSHbElEgn', 'Shift your mindset, shift your reality'), ig('DcliQjjDBa9', 'Alone in NYC, no meetings'),
  ], [['Instagram', 'https://www.instagram.com/trixycastro'], ['TikTok (Español)', 'https://www.tiktok.com/@trixycastroespanol']], 'trixy'),
  group('Long-form', 'Full edits: structure, pacing, cleanup, captions and graphics.', [
    own('hhf'),
    // Hidden until the Drive file is open to anyone with the link (it asks visitors to sign in):
    // row('<a href="https://drive.google.com/file/d/1uGTfAcfpKbQROjZL7s5LegiO92qqmpMl/view" target="_blank" rel="noopener">', 'media/adam-dorfman.jpg', 'Adam Dorfman: Built From the Ground Up', 'Full Success Unlocked episode', 'Google Drive'),
  ]),
  group('Motion graphics', 'Built in code with Remotion (React): animations, cards and transitions.', ['su-docuseries', 'door-is-open', 'su-explainer', 'escuela-explainer', 'no-digas'].map(i => own(i)), [], 'motion'),
];
const cards = [['mason-99', 'Mason Maggio', 'NASCAR’s Next Rookie of the Year'], ['trixy-3b', 'Trixy Castro', 'From a Guest House to $3 Billion'], ['adam-fire', 'Adam Dorfman', 'Built From the Ground Up'], ['andy-life', 'Andy Levine', 'Built on Belonging'], ['flora-110', 'Flora Amiri', 'Built Beyond Sacrifice'], ['daniel-numbers', 'Daniel Dorfman', 'The Truth About Building Wealth'], ['mason-planb', 'Mason Maggio', 'NASCAR’s Next Rookie of the Year'], ['trixy-two', 'Trixy Castro', 'From a Guest House to $3 Billion']];
const shots = n => [1, 2, 3, 4].map(i => `<img src="${up}media/personal/${n}-${i}.jpg" width="420" height="560" loading="lazy" alt="">`).join('');
const list = (h, items) => `<div><h3>${h}</h3><ul>${items.map(([a, b]) => `<li><b>${a}</b>${b ? `<span>${b}</span>` : ''}</li>`).join('')}</ul></div>`;
const beyond = [
  ['Remotion explainers', 'A platform explainer for Success Unlocked and La Escuela Nueva, with the motion graphics written in code.'],
  ['2.5D motion &amp; announcements', 'Announcement videos with 2.5D motion graphics, plus countdown and promo assets.'],
  ['YouTube &amp; webinars', 'Full-length edits covering structure, cleanup, captions and graphics. Zoom webinars and podcasts cut into clip series.'],
  ['Thumbnails &amp; quote cards', 'YouTube thumbnails, including Spanish long-form. Quote cards made from hooks I found while reviewing footage.'],
  ['HTML email creative', 'Email designs for Success Unlocked and La Escuela Nueva, written in HTML.'],
  ['Giveaway wheel website', 'A spinning winner-picker site built for a Glam Day giveaway.'],
];
export const archive = { file: 'archive/index.html', html: () => page({ up, url: 'archive/', tone: 'dark', ground: '#ffffff', title: 'Archive · Nehemiah Garcia', about: 'More short-form clips, long-form edits, motion graphics, photography and code by Nehemiah Garcia.',
  nav: `<a href="${up}#work">Video</a><a href="${up}#experience">Experience</a><a href="#code">Code</a>`,
  body: `<main id="work">
<header class="sec case" data-tone="dark" style="--bg:#fff;--fg:#0c0c0c;--h1:19vw;--h1p:25.5vw">
  <h1>Archive</h1>
  <div class="brief"><p class="lead">I create and manage short-form content on TikTok, Instagram, YouTube and Facebook. Most of my work is cutting long-form videos, podcasts, webinars and interviews into clips: I find the hook, trim for retention, add captions and fix the pacing. I also edit full long-form videos for YouTube.</p></div>
</header>
<div class="sec logs" data-tone="dark" style="--bg:#fff;--fg:#0c0c0c">
  ${logs.join('\n  ')}
</div>
<section class="sec cards" data-tone="light" style="--bg:#17070F;--fg:#FBEFF4">
  <header class="split"><h2>Quote cards</h2><p class="lead">Lines I pulled while reviewing full episodes, built as two-frame cards for carousels.</p></header>
  <div class="reelrow">${cards.map(([f, n, e]) => `<figure><img src="${up}media/quotes/${f}.jpg" width="720" height="814" loading="lazy" alt="Quote card for ${n}"><figcaption><b>${n}</b> ${e}</figcaption></figure>`).join('')}</div>
</section>
<section class="sec quiapo" data-tone="light" style="--bg:#2A0E08;--fg:#FFEBDD">
  <header class="split"><h2>Solving Batang Quiapo’s Problem</h2><div><p class="lead">An AI edit that puts me inside scenes from Batang Quiapo, stepping in to settle the show’s drama my own way. It’s a fan edit that took off, with 594K views.</p><div class="act"><a class="solid" href="https://www.tiktok.com/@garcianehemiah_/video/7660476607655578888" target="_blank" rel="noopener">Watch on TikTok</a></div></div></header>
  <div class="trio">${[1, 2, 3].map(i => `<img src="${up}media/personal/bq-${i}.jpg" width="720" height="404" loading="lazy" alt="">`).join('')}</div>
</section>
<section class="sec photos" data-tone="dark" style="--bg:#D9DEE2;--fg:#0E1316">
  <header class="split"><h2>Photography</h2></header>
  <div class="sets">
    <a href="https://www.tiktok.com/@garcianehemiah_/photo/7463426522825624840" target="_blank" rel="noopener"><span>${shots('campus')}</span><b>A day in 3rd-year CompSci</b> <em>Photo set · 26 photos</em></a>
    <a href="https://www.tiktok.com/@garcianehemiah_/photo/7462961802192620808" target="_blank" rel="noopener"><span>${shots('street')}</span><b>Street photography</b> <em>Photo set · 15 photos</em></a>
  </div>
</section>
<section class="sec also-did" id="more-clients" data-tone="dark" style="--bg:#fff;--fg:#0c0c0c">
  <header class="split"><h2>Beyond the cut</h2></header>
  <div class="lists plain">${beyond.map(([h, t]) => `<div><h3>${h}</h3><p>${t}</p></div>`).join('')}</div>
  <div class="lists">
    ${list('Festival credits', [['6th Navotas Film Festival', 'Main Editor · Nominee, Best Editing'], ['POPCOM-NCR Documentary Festival', 'Main Editor']])}
    ${list('Edited for', [['The Brandly &amp; Co., Canine Science, Jung Labs, Success Unlocked, Trixy Castro, Homey PH, Kiri &amp; Sons, La Escuela Nueva, Haren Alpay, Del Monte × Vice Ganda, Sienna Spiro × Stell']])}
    ${list('Tools', [['DaVinci Resolve, CapCut, Camtasia, Remotion, Claude, Codex']])}
  </div>
</section>
<section class="sec code" id="code" data-tone="light" style="--bg:#101316;--fg:#EEF1EC">
  <header class="split"><h2>Computer science</h2><p class="lead">I have a BS in Computer Science and I’m a DOST-SEI scholar. I’ve built Android and Wear OS apps and React frontends, and my thesis project won 2nd place at the CSS Research Exhibit.</p></header>
  <figure class="filter">
    <canvas data-filter role="img" aria-label="A jeep’s jittery GPS dots, and the smooth line a Kalman filter makes from them"></canvas>
    <figcaption><b>Abang PH</b><span>An app that shows where e-jeepneys are right now. GPS readings are passed through a Kalman filter to smooth out the noise, so the jeep on the map stays on the road.</span><span>2nd Place, Best Thesis, CSS Research Exhibit 2025<br>Kotlin, Firebase, Google Maps API, Kalman filter</span></figcaption>
  </figure>
  <div class="lists">
    ${list('Projects', [['FatiMAX', 'A personalized 2D arcade game prototype designed for round smartwatch screens. Wear OS, Kotlin'], ['Computational Physics App', 'An Android app that automates fluid mechanics and thermodynamics calculations.'], ['Gizmoverse', 'A tech blog platform with a responsive UI that makes complex tech topics easier to read. HTML, CSS, JavaScript'], ['Glam Day Giveaway Wheel', 'A spinning wheel website for picking giveaway winners live. A web build that came out of my video role.']])}
    ${list('Education and internship', [['BS Computer Science', 'Aug 2022 – Jul 2026 · Cum Laude, DOST-SEI Scholar, Dean’s Lister'], ['Software Developer, DOST Project LODI', 'Mar – May 2026 · 500 hours. Built responsive interfaces with React 19, Tailwind CSS and Vite. Turned OpenProject user stories, acceptance criteria and Figma mockups into working features during Agile sprints.']])}
    ${list('Stack', [['Mobile', 'Kotlin, Jetpack Compose, React Native, Wear OS, Swift, SwiftUI, Firebase, Retrofit'], ['Web', 'React, Tailwind CSS, Vite, Node.js, Express, HTML/CSS'], ['Languages', 'TypeScript, JavaScript, Java, Python, C'], ['Data', 'PostgreSQL, Memcached, Google Maps API'], ['Tools', 'Git, Android Studio, VS Code, Figma'], ['Motion', 'DaVinci Resolve, CapCut, Camtasia, Remotion']])}
    ${list('Certifications &amp; awards', [['2nd Place, Thesis Category', 'CSS Research Exhibit, 2025'], ['1st Place', 'Division Robotics Fair'], ['Modern Android Development', 'Google'], ['Android Jetpack Compose Bootcamp', 'Udemy'], ['PCAP: Python Essentials &amp; OS Basics', 'Cisco NetAcad'], ['Fundamentals of Programming in C', 'CodeChum']])}
    ${list('Member', [['JPCS Valenzuela'], ['Saliksik: Young Researchers’ Society'], ['ARISE E-Sports Organization']])}
  </div>
  <p class="more in"><a href="https://github.com/nehemiahgarcia" target="_blank" rel="noopener">github.com/nehemiahgarcia</a></p>
</section>
</main>
${contact(up)}` }) };
