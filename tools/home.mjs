import { page, contact } from './shell.mjs';
import { clips, film, loop, watch } from './work.mjs';
import { experts, mimi } from './parts.mjs';
// The opening reel: how long each part runs (frames), who is on screen, and what they are known for.
const reel = [
  ['maggio', 202, 'Mason Maggio', 'NASCAR driver'],
  ['trixy', 96, 'Trixy Castro', 'Success Unlocked'],
  ['dominique', 86, 'Dominique Wilkins', 'NBA Hall of Famer'],
  ['jimmy', 72, 'Jimmy May', 'Former Navy SEAL'],
  ['escuela', 92, 'La Escuela Nueva', 'In Spanish'],
  ['brandly', 126, 'Doctors and founders', 'The Brandly &amp; Co.'],
  ['nick', 84, 'Nick Dahlberg', 'Jung Labs'],
];
const opening = `<header class="open" id="top" data-tone="light">
  <video class="reel" id="reel" muted playsinline loop preload="auto" data-wide="media/open/people-wide.mp4" data-phone="media/open/people-phone.mp4" data-still-wide="media/open/people-wide.webp" data-still-phone="media/open/people-phone.webp" aria-label="A reel of the people Nehemiah has edited for. No sound."></video><noscript><style>#reel { display: none; } noscript, noscript picture { display: contents; }</style><picture><source media="(max-width: 860px) and (max-aspect-ratio: 1/1), (max-aspect-ratio: 9/10)" srcset="media/open/people-phone.webp"><img class="reel" src="media/open/people-wide.webp" alt=""></picture></noscript>
  <div class="who">
    <div class="top-line">
      <p class="role">Short-form video editor &amp; motion designer <span><i>·</i> Remote from Manila</span></p>
      <h1><span><i>Nehemiah Garcia</i></span></h1>
      <p class="views"><span><i>21M+ views</i></span></p>
    </div>
    <div class="offer">
      <p class="pitch">I turn long podcasts, interviews and talking-head footage into <b>short clips and ads people watch to the end</b>, for founders, coaches and brands in the US and Spanish-speaking markets. I&nbsp;have a <b>Computer Science degree</b> and build my own motion graphics in code.</p>
      <div class="act"><a class="solid" href="#work">See the work</a><a class="ghost" href="#contact">Book an edit</a></div>
    </div>
  </div>
  <div class="line">
    <button class="hold" type="button" aria-pressed="false" aria-label="Pause the reel"><svg class="stop" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1h4v14H3zM9 1h4v14H9z"/></svg><svg class="go" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1l12 7-12 7z"/></svg></button>
    <ol class="cuts">${reel.map(([k, n, who, known]) => `
      <li><button type="button" data-n="${n}"><span class="film" style="background-image:url(media/open/cut-${k}.webp)"></span><b>${who}</b><em>${known}</em></button></li>`).join('')}
    </ol>
    <i class="head" aria-hidden="true"></i>
  </div>
</header>`;

/* ---------- one client, one screen: the lead film fills the left edge, the rest of their films run along the bottom ---------- */
// lead: [film, loop, caption on phones]. tiles: [film, name, note]. wide: landscape films, in a row of their own.
const client = ({ id, name, text, lead: [first, reel, cap], tiles, more, tone = 'light', bg, fg, cls = '', extra = '', wide = [] }) => `<section class="sec six ${cls}" id="${id}" data-tone="${tone}" style="--bg:${bg};--fg:${fg}">
  ${film(first, '', { cls: 'lead-film', play: reel, cap: false })}
  <div class="rest">
    <h2>${name}</h2>
    <p class="lead">${text}</p>
    <div class="shelf">${film(first, '', { cls: 'first', play: `${reel}-phone`, cap })}${tiles.map(([f, ...own]) => film(f, '', { play: true, cap: own.length ? own : true })).join('')}</div>
    ${more ? `<p class="more">${more}</p>` : ''}${extra}
  </div>${wide.length ? `
  <div class="wides">${wide.map(i => film(i, '', { play: true })).join('')}</div>` : ''}
</section>`;
const link = (href, text) => `<a href="${href}"${href.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${text}</a>`;

const trixy = client({ id: 'trixy', name: 'Trixy Castro', bg: '#EFDDE2', fg: '#350A20', tone: 'dark',
  text: 'Talking-head reels, English + Español, for the founder and host of Success Unlocked.',
  lead: ['trixy-teller', 'lead-trixy', ['I was the world’s worst teller', 'Talking head']],
  tiles: [['trixy-fearless'], ['trixy-leverage'], ['trixy-austin'], ['hhf', 'The Human Highlight Film', 'With Dominique Wilkins'], ['trixy-desk']],
  more: link('archive/#trixy', 'More reels') });

const unlocked = client({ id: 'success-unlocked', name: 'Success Unlocked', bg: '#0B0A0D', fg: '#F6F1F4',
  text: 'Short-form clips from full interview episodes: hook first, subtitled, key words in the brand’s colors. Guests include NASCAR driver Mason Maggio and NBA Hall of Famer Dominique Wilkins.',
  lead: ['mason-maggio', 'lead-mason', ['Mason Maggio', 'NASCAR driver']],
  tiles: [['dominique-house', 'Dominique Wilkins', 'NBA Hall of Famer'], ['andy-levine', 'Andy Levine', 'Founder, Sixthman'], ['adam-dorfman', 'Adam Dorfman', 'ShortBarrel Whiskey'], ['su-docuseries', 'Docu-series explainer', 'UI animation'], ['door-is-open', 'The Door Is Open', '2.5D launch film']],
  more: link('archive/#success-unlocked', 'More clips') });

const escuela = client({ id: 'escuela', name: 'La Escuela Nueva', bg: '#0C3B38', fg: '#EAF6F2',
  text: 'Spanish-language TikTok on branding, pricing and running a business. Cut, captioned and titled in Spanish.',
  lead: ['la-loba', 'lead-loba', ['La Loba', 'AI for beginners']],
  tiles: [['yaritza', 'Yaritza', 'Busy vs. profitable'], ['arvin-saenz', 'Arvin Sáenz', 'Attorney'], ['loba-ganas', 'La Loba', 'Starting out'], ['yaritza-precio', 'Yaritza', 'Defending your price'], ['escuela-explainer', 'Platform explainer', 'Character animation']],
  more: link('archive/#escuela', 'More clips') });

/* ---------- The Brandly & Co.: each founder talking, then the graphic made for that line ---------- */
const brandly = `<section class="sec experts" id="brandly" data-tone="dark" style="--bg:#DFE0E5;--fg:#16181C">
  <header class="split">
    <h2>The Brandly &amp;&nbsp;Co.</h2>
    <div><p class="lead">41 founder and expert videos for a social media and branding agency, in psychiatry, pharma AI, real estate and tech, with motion graphics timed to each line.</p><p class="more"><a href="work/brandly/">View project</a></p></div>
  </header>
  ${experts('')}
</section>`;

const jung = client({ id: 'jung', name: 'Jung Labs', bg: '#14110D', fg: '#F6EBDD',
  text: 'Reels and paid ad creatives for Nick Dahlberg, an <span class="nb">e-commerce</span> mentor with 58K+ followers. Every ad gets its own concept and signature graphic, built to his brand book.',
  lead: ['jl-vox-bad-day', 'nick', ['Nick Dahlberg', 'Newspaper-collage ad']],
  tiles: ['jl-collage', 'jl-research-board', 'jl-dm-thread', 'jl-brand-ad', 'jl-vox-ledger'].map(i => [i]),
  more: link('work/jung-labs/', 'View project') });

/* ---------- 29 view counts, set like an eye chart. Each one opens its public post. ---------- */
const counts = [
  ['https://www.facebook.com/reel/1041841692299258/', '8.1M', 'Si Mark, Tahimik Lang, on aNEMation', 'own'],
  ...clips.map(([id, v, t]) => [`https://www.tiktok.com/@thevlogbites/video/${id}`, v, `${t}, on The Vlog Bites`]),
];
counts.splice(2, 0, ['https://www.tiktok.com/@caninescience/video/7719437553501277461', '1.3M', 'The Boss of the House, for Canine Science', 'cat']);
let at = 0; const rows = [1, 2, 3, 4, 5, 7, 7].map((n, i) => `<div class="r${i + 1}">${counts.slice(at, at += n).map(([href, v, t, c]) => `<a${c ? ` class="${c}"` : ''} href="${href}" target="_blank" rel="noopener" aria-label="${v} views: ${t.replace(/"/g, '')}">${v}</a>`).join('')}</div>`).join('\n      ');
const results = `<section class="sec chart" id="results" data-tone="dark" style="--bg:#fff;--fg:#0c0c0c">
  <div class="told">
    <h2>29 videos, <br>21 million views</h2>
    <dl class="facts">
      <div class="own"><dt>8.1M</dt><dd><b>aNEMation</b> One 12-second short from my original animated series</dd></div>
      <div class="cat"><dt>1.3M</dt><dd><b>Canine Science</b> One animated ad</dd></div>
      <div><dt>11.9M</dt><dd><b>The Vlog Bites</b> 27 clips on my independent clipping account. First 60 days: 7.2M post views, 238.8K likes, 13.6K shares.</dd></div>
    </dl>
  </div>
  <div class="eye"><div class="letters">
      ${rows}
  </div></div>
</section>`;

/* ---------- Canine Science: the vets first, then the animated films. Mimi sits on the one with 1.3 million views. ---------- */
const canine = client({ id: 'canine', name: 'Canine Science', bg: '#D3E3F8', fg: '#0A2350', tone: 'dark', cls: 'perched',
  text: 'Vet explainers, animated ads and product demos for a pet supplement brand. 95 cuts, including alternate hooks.',
  lead: ['canine-good-bacteria', 'lead-vets', ['Dr. Aubrey Garcia', 'Veterinarian']],
  tiles: [['canine-new-pet', 'New Pet Tips', 'Vet Q&amp;A with Doc Merl'], ['canine-natural-calm', 'Natural Calm', 'Vet-led product ad'], ['canine-doc-merl', 'Doc Merl on Probiotics', 'Meta ad'], ['canine-yellow-umbrella', 'The Yellow Umbrella', 'Animated story ad'], ['canine-boss', 'The Boss of the House', '1.3M views on TikTok']],
  extra: `
    ${watch('canine-boss', '', 'seat', mimi('')).replace('<a ', '<a tabindex="-1" aria-hidden="true" ')}`,
  more: link('work/canine-science/', 'View project') });

/* ---------- Homey PH: three films, set like magazine covers ---------- */
const homey = `<section class="sec covers" id="homey" data-tone="dark" style="--bg:#ECE4D8;--fg:#2B2015">
  <header>
    <h2>Homey PH</h2>
    <p class="lead">More than 120 short-form product videos for a bedding and home-scent brand. These three open like magazine covers, with the headline behind the presenter.</p>
  </header>
  <div class="row">${['homey-2027', 'homey-payday', 'homey-scents'].map(i => film(i, '', { play: i })).join('')}</div>
</section>`;

/* ---------- Kiri & Sons: AI product ads and UGC, tall for Meta on the shelf, wide for Amazon underneath ---------- */
const kiri = client({ id: 'kiri', name: 'Kiri &amp; Sons', bg: '#6E1220', fg: '#FDEFE0',
  text: 'AI-generated product ads and UGC for a New York gift company: vertical for Meta, landscape for Amazon. More than 180 ads, from concept and footage to captions and sound.',
  lead: ['kiri-popcorn', 'lead-kiri', ['Soccer Popcorn Trophy', 'Product focus']],
  tiles: [['kiri-olive-oil', 'Olive Oil Gift Set', 'AI UGC'], ['kiri-marshmallow', 'Marshmallow Drink Pops', 'Feature focus'], ['kiri-bbq', 'Smokehouse BBQ Set', 'Product focus'], ['kiri-gingerbread', 'Gingerbread Man Kit', 'AI UGC'], ['kiri-teas', 'Teas of the World', 'Feature focus']],
  wide: ['kiri-christmas-glasses', 'kiri-venus', 'kiri-tequila', 'kiri-easel'] });

/* ---------- three more projects, each a door to its own page ---------- */
const door = (href, name, text, tone, ground, inside) => `<a class="door" href="${href}" style="--bg:${ground}">${inside}<span><b>${name}</b> ${text}</span></a>`;
const doors = `<section class="sec doors" id="projects" data-tone="light" style="--bg:#191A1D;--fg:#F6F3EC">
  <h2>More projects</h2>
  ${door('work/tennis/', 'Tennis documentaries', 'Full edits for Haren Alpay: structure, pacing, motion graphics and sound mix', 'light', '#2C4A35', loop('court-wide', '', { w: 1920, h: 1010, label: 'Four matches on hard court, clay and grass, lined up so the court never moves' }))}
  ${door('work/anemation/', 'aNEMation', 'My own animated series, turning Filipino news and pop culture into satire', 'light', '#1B0D2A', loop('hall-phone', '', { w: 1070, h: 1370, label: 'A cartoon man in a wine robe walks down a chamber past rows of staring faces' }))}
  ${door('archive/#motion', 'Motion graphics', 'Built in code with Remotion (React), for Success Unlocked and La Escuela Nueva', 'light', '#0B0B0C', loop('motion', '', { w: 1200, h: 900, label: 'The words Watch, Learn, Connect and Grow over tilting cards, from a launch film' }))}
</section>`;

// The five steps, over one episode's timeline: what is kept at each step.
const steps = [
  ['Watch it all', 'I go through the full podcast, webinar or interview myself.'],
  ['Find the hook', 'I pull moments that make sense on their own and put the strongest line in the first few seconds.'],
  ['Trim for retention', 'I cut dead air and tangents, and tighten the pacing.'],
  ['Caption &amp; polish', 'I add captions, hook titles, graphics, color and sound, in English or Spanish.'],
  ['Format &amp; revise', 'I export per platform, then apply the team’s feedback to the next batch of clips.'],
];
const process = `<section class="sec made" id="process" data-tone="dark" style="--bg:#ECE7DB;--fg:#16130D">
  <h2 class="in">How a clip gets made</h2>
  <ol>${steps.map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>
</section>`;

/* ---------- experience ---------- */
const jobs = [
  ['Clients', [
    ['The Brandly &amp; Co.', 'Motion graphics and editing, 41 founder and expert videos', 'work/brandly/'],
    ['Success Unlocked', 'Short-form clips from full interview episodes, trailers and motion graphics', 'archive/#success-unlocked'],
    ['Trixy Castro', 'Talking-head reels, English + Español', 'archive/#trixy'],
    ['La Escuela Nueva', 'Spanish-language TikTok and explainer', 'archive/#escuela'],
    ['Jung Labs · Nick Dahlberg', 'Reels and paid ad creatives', 'work/jung-labs/'],
    ['Canine Science', 'Vet explainers, animated ads and product demos', 'work/canine-science/'],
    ['Homey PH', 'Short-form product videos', '#homey'],
    ['Kiri &amp; Sons', 'AI-generated ads for Meta and Amazon', '#kiri'],
    ['Haren Alpay', 'Full-length tennis documentaries', 'work/tennis/'],
    ['Del Monte × Vice Ganda', 'Paid clipping campaign via Whop', 'https://www.tiktok.com/@thevlogbites/video/7664796552904461586'],
    ['Stell Ajero × Sienna Spiro', 'Artist campaign', 'https://www.tiktok.com/@thevlogbites/video/7672738782604512530'],
  ]],
  ['Film festivals', [
    ['6th Navotas Film Festival', 'Main Editor. Nominee, Best Editing'],
    ['POPCOM-NCR Documentary Festival', 'Main Editor'],
  ]],
  ['Computer science', [
    ['DOST Project LODI', 'Software Developer. Mar – May 2026, 500 hours', 'archive/#code'],
    ['BS Computer Science', 'Cum Laude, DOST-SEI Scholar, Dean’s Lister. Aug 2022 – Jul 2026', 'archive/#code'],
  ]],
];
const about = `<section class="sec cv" id="experience" data-tone="dark" style="--bg:#D3CFDF;--fg:#15131C">
  <div class="face"><img src="media/nehemiah.jpg" width="720" height="900" loading="lazy" alt="Nehemiah Garcia"></div>
  <div class="jobs">
    <h2>Experience</h2>
    ${jobs.map(([h, list]) => `<div><h3>${h}</h3><ul>${list.map(([a, b, href]) => { const out = href?.startsWith('http') ? ' target="_blank" rel="noopener"' : ''; return `<li>${href ? `<a href="${href}"${out}>` : '<p>'}<b>${a}</b> <span>${b}</span>${href ? '</a>' : '</p>'}</li>`; }).join('')}</ul></div>`).join('\n    ')}
    <div class="craft"><h3>Where the edit meets the code</h3><p>Remotion videos are built in React. HTML emails and a giveaway wheel are web development. My CS background lets me handle both. I also use AI tools like Claude and Codex to speed up the repetitive parts of editing.</p><p>DaVinci Resolve, CapCut, Camtasia, Remotion, Claude, Codex</p></div>
  </div>
</section>`;

export const home = { file: 'index.html', html: () => page({
  title: 'Nehemiah Garcia · Video Editor × Developer',
  about: 'Nehemiah Garcia: short-form video editor and Computer Science graduate. Clips, long-form edits, motion graphics and web builds.',
  nav: '<a href="#work">Video</a><a href="#experience">Experience</a><a href="archive/#code">Code</a>',
  body: `${opening}
<main id="work">
${[trixy, unlocked, escuela, brandly, jung, results, canine, homey, kiri, doors, process, about].join('\n')}
</main>
${contact('')}`,
}) };
