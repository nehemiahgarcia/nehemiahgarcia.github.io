// The five case studies.
import { page, contact } from './shell.mjs';
import { film, loop, tile, watch } from './work.mjs';
import { experts, vets, world, strip, top, next } from './parts.mjs';
const up = '../../';
const nav = `<a href="${up}#work">Video</a><a href="${up}#experience">Experience</a><a href="${up}archive/#code">Code</a>`;
const make = (key, title, about, body, picture, skin = {}) => ({ file: `work/${key}/index.html`, html: () => page({ up, nav, ...skin, url: `work/${key}/`, title: `${title} · Nehemiah Garcia`, about, picture, body: `<main id="work">\n${body}\n</main>\n${contact(up)}` }) });

/* ---------- The Brandly & Co. ---------- */
const brandly = make('brandly', 'The Brandly & Co.', '41 founder and expert videos for The Brandly &amp; Co., in psychiatry, pharma AI, real estate and tech, with motion graphics timed to each line.', `${top({ h1: 'The Brandly &amp;&nbsp;Co.', bg: '#000', fg: '#F4F1EA', size: '10.2vw', phone: '15.8vw',
  lead: '41 founder and expert videos for a social media and branding agency, with motion graphics timed to each line.',
  rows: [['Role', 'Edit, motion graphics, captions'], ['Fields', 'Psychiatry, pharma AI, real estate, tech'], ['Scope', '41 videos'], ['Year', '2026']], after: `<div class="experts">${experts(up)}</div>` })}
<section class="sec lede" data-tone="light" style="--bg:#000;--fg:#F4F1EA">
  <h2>Built line by line</h2>
  <p class="lead">I find the main idea in each line and design a graphic that explains it.</p>
</section>
<div class="worlds">
  ${['hoaglin', 'reza', 'dave', 'bodhi'].map(k => world(k, up, { credit: true })).join('\n  ')}
</div>
<section class="sec sheet" data-tone="light" style="--bg:#0B0B0C;--fg:#F4F1EA">
  <header class="split"><h2>More from the series</h2><p class="lead">Tap any frame to play from there.</p></header>
  ${['hoaglin-brain', 'reza-legacy', 'bodhi-adoption', 'ghirardo-rental', 'ghirardo-helpers', 'reza-gxp'].map(i => strip(i, up)).join('\n  ')}
</section>
${next('canine-science', up)}`, 'media/open/share.jpg');

/* ---------- Canine Science ---------- */
const scenes = [
  ['0:02', 'Araw-araw, may isang lalaking nag-iiwan ng dilaw na payong sa waiting shed.', 'Every day, a man leaves a yellow umbrella at the waiting shed.'],
  ['0:08', 'Para sa’yo. Baka abutan ka ng ulan.', '“For you. In case you get caught in the rain.”'],
  ['0:14', 'Tuwing alas-singko, bumabalik siya roon. Umuupo. Naghihintay.', 'At five o’clock he comes back. He sits. He waits.'],
  ['0:19', '“Kuya, girlfriend mo ba ang hinihintay mo?”', '“Is it your girlfriend you’re waiting for?”'],
  ['0:33', '“Dati kasi, siya naman ang naghihintay sa akin.”', '“It used to be the other way around.”'],
  ['0:38', '“Kuya, aso mo po ’to?”', '“Is this your dog?”'],
  ['0:52', '“Baka kasi pagbalik niya, ako naman ang wala.”', '“What if he comes back and I’m not here?”'],
  ['0:56', 'Dahil ang pagmamahal, marunong maghintay.', 'Because love knows how to wait.'],
];
const boss = [
  ['0:00', 'Akala ng mga tropa ni Jelo, takot siya sa girlfriend niyang si Jenny.', 'Jelo’s teammates think he’s scared of his girlfriend, Jenny.'],
  ['0:04', 'Kasi isang text lang ni Jenny, uuwi na agad si Jelo.', 'One text from her and he heads straight home.'],
  ['0:08', 'Kahit lamang pa sila sa basketball.', 'Even when they’re winning.'],
  ['0:10', 'Kahit siya pa ang titira ng free throw.', 'Even when it’s his free throw.'],
  ['0:16', '“Pre, si Jenny ba ang boss sa inyo?”', '“Bro, is Jenny the boss at your place?”'],
  ['0:22', '“Pre, pati si Jenny, takot din sa boss namin.”', '“Bro, even Jenny’s scared of our boss.”'],
  ['0:33', 'Si Mimi. Ang tunay na boss ng bahay.', 'Mimi. The real boss of the house.'],
  ['0:50', '“Pre, balik ka pa?” “Hindi na. Ako pa raw ang maghuhugas.”', '“You coming back?” “No. I’m on dishes, too.”'],
];
const secs = t => t.split(':').reduce((a, b) => a * 60 + +b, 0);
const panels = (id, key, title, list) => `<ol class="panels">${list.map(([t, fil, en], i) => `
    <li>${watch(id, up, '', loop('', up, { src: `media/tile/${key}-${i + 1}.mp4`, poster: `media/still/${key}-${i + 1}.webp`, w: 480, h: 624, label: en.replace(/[“”]/g, '') })).replace('<a class=""', `<a data-at="${Math.max(0, secs(t) - .4)}" aria-label="${title}, from ${t}"`)}<i class="tab">${t}</i><p>${en}</p><p class="fil" lang="fil">${fil}</p></li>`).join('')}
  </ol>`;
const tiktok = id => `<a class="ghost" href="https://www.tiktok.com/@caninescience/video/${id}" target="_blank" rel="noopener">View on TikTok</a>`;
const canine = make('canine-science', 'Canine Science', 'Vet explainers, animated ads and product demos for a pet supplement brand. One animated ad has 1.3 million views on TikTok.', `${top({ h1: 'Canine Science', bg: '#D3E3F8', fg: '#0A2350', tone: 'dark', size: '12.4vw', phone: '22.4vw',
  lead: 'Vet explainers, animated ads and product demos for a pet supplement brand.',
  rows: [['Role', 'Edit, motion graphics, sound design'], ['Scope', '95 cuts, including alternate hooks'], ['Language', 'Filipino'], ['Year', '2026']], after: `<div class="experts">${vets(up)}</div>` })}
<section class="sec sheet" data-tone="light" style="--bg:#0C2F72;--fg:#F3F7FF">
  <header class="split"><h2>Vet explainers and product ads</h2><p class="lead">Veterinary advice cut into short, visual ads on digestion, teeth, joints, coat and calm. Tap any frame to play from there.</p></header>
  ${['canine-good-bacteria', 'canine-new-pet', 'canine-hip-joint', 'canine-natural-calm', 'canine-omega', 'canine-dental'].map(i => strip(i, up)).join('\n  ')}
</section>
<section class="sec tale" data-tone="dark" style="--bg:#F8D5B5;--fg:#3A1626">
  <header class="split"><h2>The Boss of the House</h2><p class="lead">Animated story ad for Feline Science, their cat food line. 1.3M views on TikTok.</p></header>
  ${panels('canine-boss', 'boss', 'The Boss of the House', boss)}
  <div class="act in">${watch('canine-boss', up, 'solid', 'Watch the film <i class="tab">1:00</i>')}${tiktok('7719437553501277461')}</div>
</section>
<section class="sec tale" id="umbrella" data-tone="light" style="--bg:#141A2C;--fg:#F6EFDC">
  <header class="split"><h2>The Yellow Umbrella</h2><p class="lead">Animated story ad for their dog supplements. A man waits at the same shed every day, and the story holds back who he’s waiting for until a child finds the poster.</p></header>
  ${panels('canine-yellow-umbrella', 'payong', 'The Yellow Umbrella', scenes)}
  <div class="act in">${watch('canine-yellow-umbrella', up, 'solid', 'Watch the film <i class="tab">1:00</i>')}${tiktok('7719435587110980865')}</div>
</section>
${next('tennis', up)}`, 'media/open/share.jpg', { ground: '#D3E3F8', tone: 'dark' });

/* ---------- Tennis ---------- */
const stops = [[46, 'Opening', '#17181B'], [50, 'Melbourne', '#1F6DB5'], [36, 'Indian Wells and Miami', '#5B3F8C'], [77, 'Monte Carlo, Barcelona, Madrid and Rome', '#B4532A'], [62, 'Paris', '#9E4220'], [70, 'Wimbledon', '#4F7A2E'], [84, 'New York', '#2A4F9E'], [71, 'Tokyo, Vienna, Paris and Turin', '#23303F']];
const mmss = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
let run = 0; const court = `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M9 6H91V94H9ZM20 6V94M80 6V94M20 28H80M20 72H80M50 28V72M4 50H96"/></svg>`;
const season = `<ol class="season">${stops.map(([n, name, c]) => { const a = run; run += n; return `<li style="--t:${n};--c:${c}"><i class="tab">${mmss(a)}</i>${court}<b>${name}</b></li>`; }).join('')}</ol>`;
const tennis = make('tennis', '2026 Tennis Season Recap', 'A full edit for Haren Alpay: structure, pacing, motion graphics and sound mix. It recaps the 2026 tennis season in 8:16.', `${top({ h1: 'The 2026 <br>tennis season', bg: '#2C4A35', fg: '#FAFBF5', size: '12.4vw', phone: '13.6vw', cls: 'grounds',
  lead: 'A full edit that recaps the year in 8:16, from Melbourne to Turin: structure, pacing, motion graphics and sound mix.',
  rows: [['Role', 'Edit, motion graphics, sound mix'], ['Client', 'Haren Alpay'], ['Length', '8:16'], ['Year', '2026']], after: `
  <div class="play" data-marks="0,1.68,3.96,6.24" data-ground="#2C4A35,#6A2C17,#3C4A15,#2B4B3C">
    ${loop('court-wide', up, { w: 1920, h: 1010, phone: 'court-phone.mp4', by: 'width', label: 'Four matches on hard court, clay and grass, lined up so the court never moves' })}
    <ol><li>Indian Wells</li><li>Roland Garros</li><li>Wimbledon</li><li>US Open</li></ol>
  </div>` })}
<section class="sec length" data-tone="light" style="--bg:#0F1512;--fg:#FAFBF5">
  <header class="split"><h2>The season to scale</h2><p class="lead">Each block is a chapter, sized by its running time and colored by its surface.</p></header>
  ${season}
  <ul class="three">
    <li><img src="${up}media/still/tennis-majors.webp" width="1100" height="619" loading="lazy" alt="Four small courts in blue, clay, green and blue, titled All 4 majors"><p><i class="tab">1:30</i> The four majors, drawn as their courts.</p></li>
    <li><img src="${up}media/still/tennis-thirty.webp" width="1100" height="619" loading="lazy" alt="Thirty tennis balls in three rows, titled 30 straight"><p><i class="tab">3:26</i> Thirty straight wins, counted in tennis balls.</p></li>
    <li><img src="${up}media/still/tennis-hundred.webp" width="1100" height="619" loading="lazy" alt="A flip scoreboard reading 100, titled Grand Slam match wins"><p><i class="tab">5:34</i> A hundredth win, on a flip scoreboard.</p></li>
  </ul>
</section>
<section class="sec chapter" data-tone="light" style="--bg:#143E6B;--fg:#F5FAFF">
  <h2 class="in">Watch the Melbourne chapter</h2>
  ${film('season-australia', up, { cap: false, cls: 'big' })}
  <p class="after">Also for Haren Alpay: an 8:26 profile of Elina Svitolina and Gaël Monfils. <span>Match footage belongs to its respective broadcasters.</span></p>
</section>
${next('anemation', up)}`, 'media/open/share.jpg', { ground: '#2C4A35' });

/* ---------- aNEMation ---------- */
const shots = [
  [0, 2.3, 'He walks in.', 'Mark’s just quiet…', 'Si Mark, tahimik lang…'],
  [2.3, 3, 'A hand on the lectern.', '', ''],
  [3, 3.77, 'He leans in.', 'My vote is', ''],
  [3.77, 5, 'The verdict.', 'Guilty.', ''],
  [5, 5.53, 'He turns.', 'But', 'Pero'],
  [5.53, 11.7, 'He walks out.', 'That was it?!', '’Yun na ’yon?!'],
];
const anemation = make('anemation', 'aNEMation', 'My own animated series, where I turn Filipino news and pop culture into satire. One 12-second short has 8.1 million views on Facebook.', `${top({ h1: 'aNEMation', bg: '#1B0D2A', fg: '#FFF1D8', size: '17.4vw', phone: '17.2vw',
  lead: 'My own animated series, where I turn Filipino news and pop culture into satire. I write, animate and edit every short.',
  rows: [['Role', 'Concept, animation, edit'], ['Top short', '8.1 million views'], ['Series', '8.5 million views in the first week'], ['Followers', '7,600 as of December 2026']], after: `
  <div class="stage">
    ${loop('hall-wide', up, { cls: 'house', w: 2560, h: 1188, phone: 'hall-phone.mp4', by: 'shape', label: 'A cartoon man in a wine robe walks down a chamber past rows of staring faces' })}
    <div class="score"><p>views on one <span class="nb">12-second</span> animated short</p><h2>8.1M</h2><p>on Facebook</p></div>
  </div>` })}
<section class="sec cutlist" data-tone="light" style="--bg:#1B0D2A;--fg:#FFF1D8">
  <header class="split"><h2>8.1 million views, shot by shot</h2><p class="lead">Five shots in five and a half seconds, then one long hold for the punchline.</p></header>
  <div class="cut" data-marks="${shots.map(s => s[0]).join(',')}" data-end="11.7">
    <div class="bars" aria-hidden="true">${shots.map(([a, b], i) => `<span style="--t:${(b - a).toFixed(2)};background-image:url(${up}media/still/mark-${i + 1}.webp)"></span>`).join('')}<i class="head"></i></div>
    <div class="pair">
      ${watch('si-mark', up, 'pic', loop('', up, { w: 720, h: 1280, src: 'media/film/anemation/si-mark.mp4', poster: 'media/poster/si-mark.webp', label: 'Si Mark, playing without sound' }))}
      <ol>${shots.map(([a, b, what, en, fil]) => `<li><i class="tab">${a.toFixed(1)}</i><p><b>${what}</b>${en ? ` “${en}”` : ''}${fil ? ` <span class="fil" lang="fil">${fil}</span>` : ''}</p><i class="tab len">${(b - a).toFixed(1)} s</i></li>`).join('')}</ol>
    </div>
  </div>
  <div class="act in">${watch('si-mark', up, 'solid', 'Watch with sound <i class="tab">0:12</i>')}<a class="ghost" href="https://www.facebook.com/reel/1041841692299258/">View on Facebook</a></div>
</section>
${next('jung-labs', up)}`, 'media/open/share.jpg', { ground: '#1B0D2A' });

/* ---------- Jung Labs ---------- */
const jung = make('jung-labs', 'Jung Labs', 'Reels and paid ad creatives for Nick Dahlberg, an e-commerce mentor with 58K+ followers. Every ad gets its own concept and signature graphic.', `${top({ h1: 'Jung Labs', bg: '#D9D0B7', fg: '#1A160F', tone: 'dark', size: '17vw', phone: '19.5vw',
  lead: 'Reels and paid ad creatives for Nick Dahlberg, an <span class="nb">e-commerce</span> mentor with 58K+ followers. Every ad gets its own concept and signature graphic, built to his brand book.',
  rows: [['Role', 'Edit, motion graphics, captions'], ['Scope', 'Six ads and two reels'], ['Year', '2026'], ['Live', '<a href="https://www.instagram.com/jung.labs/" target="_blank" rel="noopener">@jung.labs</a>']], after: `
  <div class="wall">${['jl-vox-bad-day', 'jl-collage', 'jl-research-board', 'jl-dm-thread', 'jl-brand-ad', 'jl-vox-ledger'].map(i => watch(i, up, '', tile(i, up))).join('')}</div>` })}
<section class="sec sheet" data-tone="dark" style="--bg:#D9D0B7;--fg:#1A160F">
  ${['jl-vox-bad-day', 'jl-vox-ledger'].map(i => strip(i, up)).join('\n  ')}
</section>
<section class="sec sheet first" data-tone="light" style="--bg:#14110D;--fg:#F6EBDD">
  ${['jl-collage', 'jl-research-board', 'jl-dm-thread', 'jl-brand-ad'].map(i => strip(i, up)).join('\n  ')}
</section>
<section class="sec live" data-tone="dark" style="--bg:#E8833A;--fg:#160B03">
  <h2>Live on Instagram</h2>
  <ul>${[['Deogqr6SQng', 'If we haven’t met, I’m Nick', 'Oct 18, 2026'], ['DerVltfS8OR', 'The most common beginner pattern', 'Oct 19, 2026']].map(([id, t, d]) => `<li><a href="https://www.instagram.com/reel/${id}/"><img src="${up}media/ig/${id}.jpg" loading="lazy" alt=""><b>${t}</b><span class="bits"><i>Instagram Reel</i> <i>${d}</i></span></a></li>`).join('')}</ul>
</section>
${next('brandly', up)}`, 'media/open/share.jpg', { tone: 'dark', ground: '#D9D0B7' });

export const cases = [brandly, canine, tennis, anemation, jung];
