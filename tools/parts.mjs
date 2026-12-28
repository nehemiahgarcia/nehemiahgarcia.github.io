// Pieces used on more than one page.
import { films, loop, watch } from './work.mjs';
const clock = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

/** A sentence from a video, and the picture made from it. `say` is when each word is spoken in the loop. */
export const speakers = {
  hoaglin: { art: 'receptor', bg: '#000000', fg: '#EAF6F4', field: 'Psychiatry', said: 'It blocks a receptor in your brain.', say: [.03, .26, .81, 1.13, 1.87, 2.26, 2.42], who: 'Dr. Mike Hoaglin', what: 'Interventional psychiatrist', count: 'Edit and motion graphics, 8 videos', film: 'hoaglin-neurons', time: '0:59', label: 'A receptor drawn in points of light, blocked by a glowing particle' },
  reza: { art: 'stack', bg: '#201E57', fg: '#EEF0FF', field: 'Pharma AI', said: 'You have compute, you have data, and you have tools.', say: [.3, .51, .77, 1.81, 1.95, 2.09, 2.98, 3.07, 3.14, 3.35], who: 'Reza Farahani', what: 'Co-founder and CEO, Katalyze', count: 'Edit and motion graphics, 13 videos', film: 'reza-ai-models', time: '0:59', label: 'Three chips stack up, labelled compute, data and tools' },
  dave: { art: 'door', bg: '#1B382A', fg: '#F3EBD6', field: 'Rentals', said: 'Someone copies a real listing, sends you to the real open house.', say: [1.7, 1.88, 2.22, 2.44, 2.54, 3.08, 3.4, 3.72, 3.84, 3.98, 4.1, 4.34], who: 'Dave Chesnosky', what: 'Founder and broker, Rentals Inc.', count: 'Motion graphics', film: 'dave-open-houses', time: '0:44', label: 'A house, a copied rental listing and a door that opens' },
  bodhi: { art: 'pyramid', bg: '#DCDDE2', fg: '#16181C', light: true, field: 'AI and product', said: 'There are 5 levels and almost everyone is stuck on level 1.', say: [.1, .32, .44, 1, 1.32, 1.58, 1.9, 2.38, 2.68, 2.9, 3.18, 3.36], who: 'Bodhi Koin', what: 'Product manager and founder', count: 'Edit and motion graphics, 8 videos', film: 'bodhi-ai-stages', time: '1:11', label: 'A hand-drawn pyramid of AI levels fills in from the bottom' },
};
export const world = (key, up = '', { credit = false } = {}) => { const o = speakers[key], w = `“${o.said}”`.split(' ');
  return `<article class="sec world${o.light ? ' paper' : ''}" id="${key}" data-tone="${o.light ? 'dark' : 'light'}" style="--bg:${o.bg};--fg:${o.fg}">
    <div class="art">${loop(o.art, up, { label: o.label })}</div>
    <div class="say">
      <h3 data-say="${o.say.join(',')}">${w.map(x => `<span>${x}</span>`).join(' ')}</h3>
      <p><b>${o.who}</b>${o.what}${credit ? `<br>${o.count}` : ''}</p>
      <div class="act">${watch(o.film, up, 'solid', `Watch the video <i class="tab">${o.time}</i>`)}</div>
    </div>
  </article>`; };

/** Mimi, the cat from the 1.3M film, rebuilt from the film's own drawing: she sways and blinks the way she does there, and her eyes follow you. */
export const mimi = up => `<span class="mimi" aria-hidden="true">
      <svg class="tail" viewBox="0 40 1210 1024"><path d="M880 905C897 901 916 898 930 893C944 888 954 884 965 877C976 870 985 862 993 853C1001 844 1007 834 1012 823C1017 812 1020 799 1023 785C1026 771 1027 754 1028 740C1028 726 1028 713 1027 700C1026 687 1025 672 1024 660C1024 648 1022 636 1022 625C1023 614 1023 603 1026 592C1029 581 1032 570 1038 560C1044 550 1051 540 1060 533C1069 526 1079 521 1090 517C1101 513 1113 512 1125 511C1137 510 1149 510 1160 511C1171 512 1182 515 1190 520C1198 525 1204 535 1208 542C1212 549 1211 556 1211 563C1211 570 1210 578 1206 585C1202 592 1196 600 1188 605C1180 610 1168 612 1160 614C1152 616 1147 614 1140 614L1124 615C1124 623 1124 632 1124 640C1125 648 1126 650 1126 660C1127 670 1128 687 1129 700C1130 713 1130 727 1130 740C1129 753 1128 767 1127 780C1126 793 1124 806 1120 820C1117 834 1112 849 1107 862C1102 875 1095 888 1088 900C1080 912 1070 922 1060 932C1050 942 1038 952 1026 960C1014 968 1000 975 985 981C970 987 952 992 935 995C918 998 898 999 880 1001Z"/></svg>
      <img src="${up}media/boss/body.webp" width="1210" height="1024" loading="lazy" decoding="async" alt="">
      <span class="bob"><span class="nod"><img src="${up}media/boss/head.webp" width="1210" height="1024" loading="lazy" decoding="async" alt="">
        <svg viewBox="0 40 1210 1024"><clipPath id="iris"><ellipse cx="455.3" cy="424.5" rx="68" ry="74"/><ellipse cx="727.3" cy="422.5" rx="68" ry="74"/></clipPath>
          <g class="eyes"><g class="ring"><ellipse cx="455.3" cy="424.5" rx="71.3" ry="77"/><ellipse cx="727.3" cy="422.5" rx="71.3" ry="77"/></g><g clip-path="url(#iris)"><g class="look"><ellipse cx="445.5" cy="424.5" rx="39" ry="67.5"/><ellipse cx="717.5" cy="422.5" rx="39" ry="67.5"/><g fill="#fff"><ellipse cx="429.1" cy="386.3" rx="16" ry="19.6"/><circle cx="465" cy="441" r="6.4"/><ellipse cx="701.2" cy="384" rx="16" ry="19.6"/><circle cx="737.2" cy="438.8" r="6.4"/></g></g></g></g>
          <g class="mew"><ellipse cx="593" cy="580" rx="34.5" ry="49"/><path d="M524 563C534 573 544 577 553 577C574 577 586 556 593 538C601 556 613 577 634 577C644 577 655 572 664 562"/></g>
        </svg></span></span>
    </span>`;

/** Seven frames of a film. Press one and the film starts there. */
const at = {
  'hoaglin-brain': [3, 11.9, 17.3, 19.6, 22.64, 27.4, 44.1], 'reza-legacy': [1.15, 10.36, 15.73, 19.57, 24.56, 31.85, 35.69], 'bodhi-adoption': [5.37, 16.5, 24.56, 26.48, 40.29, 50.65, 54.87],
  'ghirardo-helpers': [1, 6.7, 18.2, 26.8, 29.7, 32.5, 36.6], 'ghirardo-rental': [4.6, 14.9, 18.35, 21.8, 28.9, 46.98, 53], 'reza-gxp': [45.2, 107.1, 367.5, 509.7],
  'canine-good-bacteria': [2.4, 8, 16.4, 20.8, 29.2, 34.8, 44], 'canine-omega': [4, 10.8, 23.6, 27.2, 35.6, 46.8, 50.4], 'canine-hip-joint': [2.4, 12, 22.4, 29.2, 36.8, 42, 51.6],
  'canine-natural-calm': [.8, 12.8, 14, 19.6, 32.4, 36, 44.8], 'canine-dental': [.4, 8, 12, 23.6, 26.4, 34.4, 42], 'canine-new-pet': [5.6, 21.6, 41.6, 51.6, 70.8, 79.6, 101.2],
  'jl-vox-bad-day': [9.2, 24, 33.2, 39.6, 56.6, 62.8, 75.2], 'jl-vox-ledger': [6.8, 22.4, 62.4, 67.2, 112.8, 124.8, 133.6], 'jl-collage': [12.4, 20.4, 57.2, 68.8, 98, 109.4, 128.4],
  'jl-research-board': [8, 26, 58.4, 83.2, 94.4, 114.8, 146.8], 'jl-dm-thread': [3.6, 16.4, 23.6, 27.2, 33.2, 41.6, 49.6], 'jl-brand-ad': [4.66, 12.4, 21.7, 58.5, 70.24, 82.66, 121.46],
};
export const strip = (id, up) => { const x = films[id], t = at[id], wide = x.r === '16/9';
  return `<figure class="strip${wide ? ' wide' : ''}" style="--n:${t.length};--r:${x.r}">
    <figcaption><h3>${watch(id, up, '', x.title)}</h3><p>${x.did}</p><span>${x.who}<i class="tab">${x.time}</i></span></figcaption>
    <div class="frames">${t.map((s, i) => watch(id, up, '', `<span><img src="${up}media/strip/${id}.webp" width="${wide ? 560 : 324}" height="${wide ? 315 : 576}" loading="lazy" decoding="async" alt="" style="--i:${i}"></span><i class="tab">${clock(s)}</i>`).replace('<a class=""', `<a data-at="${s}" aria-label="${x.title.replace(/"/g, '&quot;')}, from ${clock(s)}"`)).join('')}</div>
  </figure>`.replace('<a class=""', '<a'); };

export const bill = rows => `<dl class="bill">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
export const top = ({ h1, lead, rows, bg, fg, tone = 'light', size = '11vw', phone = '15vw', after = '', cls = '' }) => `<header class="sec case ${cls}" data-tone="${tone}" style="--bg:${bg};--fg:${fg};--h1:${size};--h1p:${phone}">
  <h1>${h1}</h1>
  <div class="brief"><p class="lead">${lead}</p>${bill(rows)}</div>${after}
</header>`;
const doors = {
  brandly: ['The Brandly <br>&amp; Co.', '#000000', '#F4F1EA', 'light', 'media/loop/receptor.webp', 960, 960],
  'canine-science': ['Canine <br>Science', '#D3E3F8', '#0A2350', 'dark', 'media/loop/lead-vets.webp', 720, 1280],
  tennis: ['The 2026 <br>tennis season', '#2C4A35', '#FAFBF5', 'light', 'media/loop/court-wide.webp', 1920, 1010],
  anemation: ['aNEMation', '#1B0D2A', '#FFF1D8', 'light', 'media/loop/hall-phone.webp', 1070, 1370],
  'jung-labs': ['Jung <br>Labs', '#D9D0B7', '#1A160F', 'dark', 'media/loop/ledger.webp', 720, 1280],
};
export const next = (key, up) => { const [name, bg, fg, tone, pic, w, h] = doors[key]; return `<a class="sec next ${key}" href="../${key}/" data-tone="${tone}" style="--bg:${bg};--fg:${fg}"><img src="${up}${pic}" width="${w}" height="${h}" loading="lazy" alt=""><span>Next</span> <b>${name}</b></a>`; };

/* the five Brandly experts: each one talking, then the graphic made for that line */
const five = [
  ['hoaglin', 'hoaglin-neurons', 'Dr. Mike Hoaglin', 'Interventional psychiatrist'],
  ['reza', 'reza-ai-models', 'Reza Farahani', 'Co-founder and CEO, Katalyze'],
  ['dave', 'dave-open-houses', 'Dave Chesnosky', 'Founder and broker, Rentals Inc.'],
  ['bodhi', 'bodhi-ai-stages', 'Bodhi Koin', 'Product manager and founder'],
  ['ghirardo', 'ghirardo-rental', 'Mike Ghirardo', 'President, 1031 Investment Strategies'],
];
const talking = (list, up) => `<ul>${list.map(([tile, film, name, note]) => `<li>${watch(film, up, 'pic', loop('', up, { src: `media/tile/${tile}.mp4`, poster: `media/${tile.startsWith('brandly') ? 'tile' : 'poster'}/${tile}.webp`, w: 540, h: 960, label: `${name}, ${note}` })).replace('<a ', `<a aria-label="Watch ${name}" `)}<p><b>${name}</b> ${note}</p></li>`).join('')}</ul>`;
export const experts = up => talking(five.map(([k, ...rest]) => [`brandly-${k}`, ...rest]), up);

/* the Canine Science vets, on camera */
export const vets = up => talking([
  ['canine-good-bacteria', 'canine-good-bacteria', 'Good Bacteria', 'Dr. Aubrey Garcia, veterinarian'],
  ['canine-new-pet', 'canine-new-pet', 'New Pet Tips', 'Doc Merl, veterinarian'],
  ['canine-natural-calm', 'canine-natural-calm', 'Natural Calm', 'Dr. Aubrey Garcia, veterinarian'],
  ['canine-doc-merl', 'canine-doc-merl', 'Doc Merl on Probiotics', 'Doc Merl, veterinarian'],
  ['canine-hip-joint', 'canine-hip-joint', 'Hip and Joint Care', 'Dr. Aubrey Garcia, veterinarian'],
], up);
