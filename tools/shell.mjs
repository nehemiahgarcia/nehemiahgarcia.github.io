// What every page shares: head, top bar, end card, player.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import crypto from 'node:crypto';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const v = f => crypto.createHash('md5').update(fs.readFileSync(path.join(root, f))).digest('hex').slice(0, 8);
export const site = 'https://nehemiahgarcia.github.io/';
// The mark: N and G share one stem, and the hole of the G is a play button. Every slant is 30 or 60 degrees.
export const mark = `<svg class="ng" viewBox="0 0 146 100" aria-hidden="true"><path class="n" d="M0 0H30L58 46V0H88V100H54L26 54V100H0Z"/><path class="g" d="M84 0H146V27H88V73L128 50L112.3 41H146V100H84Z"/><path class="p" d="M88 27L128 50L88 73Z"/></svg>`;
export const contact = up => `<footer class="sec end" id="contact" data-tone="amber" style="--bg:#FFB547;--fg:#0F0B04">
  <div>
    <p class="open-now">Taking on new clients · January 2027</p>
    <h2>Send me one episode. I’ll show you the clips.</h2>
    <p class="lead">Podcasts, interviews, talking-head reels, paid ads or custom motion graphics, in English or Spanish. Tell me what you’re posting and I’ll send back a sample edit, fast.</p>
  </div>
  <p class="mail"><a href="mailto:garcianehemiah0@gmail.com">garcianehemiah0@gmail.com</a><button type="button" data-copy="garcianehemiah0@gmail.com">Copy email</button><a class="chat" href="https://wa.me/639615331817" target="_blank" rel="noopener">WhatsApp</a>${mark}</p>
  <div class="last">
    <ul>
      <li><a href="https://www.upwork.com/freelancers/~015ed7709691039124">Hire me on Upwork</a></li>
      <li><a href="https://www.instagram.com/garcianehemiah_">Instagram</a></li>
      <li><a href="https://www.facebook.com/share/1JFXnVkTrm/">Facebook</a></li>
      <li><a href="https://www.tiktok.com/@thevlogbites">TikTok</a></li>
      <li><a href="https://github.com/nehemiahgarcia">GitHub</a></li>
      <li><a href="${up}archive/">Archive</a></li>
    </ul>
    <p class="bits"><i>© 2026 Nehemiah J. Garcia</i> <i>Cut in Resolve. Built in code.</i></p>
  </div>
</footer>`;
export const page = ({ up = '', title, about, url = '', picture = 'media/open/share.jpg', body, nav, tone = 'light', ground = '#000000' }) => `<!doctype html>
<!-- Written by tools/build.mjs. Change the text there, then run: node tools/build.mjs -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${about}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${about}">
<meta property="og:image" content="${site}${picture}">
<meta property="og:url" content="${site}${url}">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="${site}${url}">
<meta name="theme-color" content="${ground}">
<link rel="icon" type="image/png" sizes="32x32" href="${up}media/mark-32.png">
<link rel="icon" type="image/png" sizes="64x64" href="${up}media/mark-64.png">
<link rel="icon" type="image/svg+xml" sizes="any" href="${up}media/mark.svg">
<link rel="apple-touch-icon" href="${up}media/mark-180.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mona+Sans:wdth,wght@100..112,400..700&display=swap">
<link rel="stylesheet" href="${up}assets/site.css?v=${v('assets/site.css')}">
<noscript><style>.bar{position:absolute}</style></noscript>
</head>
<body>
<a class="skip" href="#work">Skip to the work</a>
<div class="bar" style="--tone:${tone === 'light' ? '#F4F1EA' : '#111'}">
  <a class="mark" href="${up || '#top'}">${mark}<span>Nehemiah <br>Garcia</span></a>
  <nav aria-label="Main">${nav}<a class="hire" href="${up ? up + '#contact' : '#contact'}">Hire me</a></nav>
</div>
${body}
<script type="module" src="${up}assets/site.js?v=${v('assets/site.js')}"></script>
</body>
</html>
`;
