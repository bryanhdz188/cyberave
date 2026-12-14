// Add each verified release here. Platform buttons appear only when a URL is supplied.
// A track can also include an audioUrl later if an audio player is added.
const releases = [
  {
    artist: 'B-I',
    title: 'GRAND PRIX EP',
    type: 'EP',
    cover: 'assets/bi-cover.png',
    platforms: {},
    tracks: [
      { title: 'Formula X1 - Intro', duration: '3:32' },
      { title: 'Player Selection', duration: '6:01' },
      { title: 'Grand Prix', duration: '3:59' },
      { title: 'Xeno Race', duration: '3:01' },
      { title: 'Dominator', duration: '3:36' }
    ]
  },
  {
    artist: 'B-I',
    title: 'SPEEDRUN EP',
    type: 'EP',
    cover: 'assets/bi-speedrun-cover.png',
    platforms: {},
    tracks: [
      { title: 'Persecution', artist: 'Bhyos, B-I', duration: '5:11' },
      { title: 'Black Sunshine', artist: 'Bhyos, B-I', duration: '4:59' },
      { title: 'Speedrun', artist: 'Bhyos, B-I', duration: '2:29' },
      { title: 'Detroit2055', artist: 'Bhyos, B-I', duration: '3:25' }
    ]
  },
  {
    artist: 'B-I',
    title: 'INTRUSER EP',
    type: 'EP',
    cover: 'assets/bi-intruser-cover.png',
    platforms: {},
    tracks: [
      { title: 'Cyberave (Intro)', duration: '2:22' },
      { title: 'Eliminate', duration: '4:58' },
      { title: 'Intruser', duration: '3:50' },
      { title: 'Human Transmission', duration: '5:39' },
      { title: 'Speed Of Light', duration: '3:57' }
    ]
  },
  {
    artist: 'B-I',
    title: 'CYBERMETHOD EP',
    type: 'EP',
    cover: 'assets/bi-cybermethod-cover.png',
    platforms: {},
    tracks: [
      { title: 'Charging Station', duration: '4:17' },
      { title: 'Logic Tech', duration: '5:08' },
      { title: 'Synergic', duration: '5:22' },
      { title: 'Virus', duration: '5:24' }
    ]
  }
];

const list = document.querySelector('#release-list');
document.querySelector('#year').textContent = new Date().getFullYear();
document.querySelector('#release-total').textContent = `${String(releases.length).padStart(2, '0')} ${releases.length === 1 ? 'RELEASE' : 'RELEASES'}`;

function node(tag, className, value) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (value !== undefined) element.textContent = value;
  return element;
}

function waveform(seed) {
  const wave = node('div', 'waveform');
  wave.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 70; i++) {
    const bar = document.createElement('span');
    const value = Math.abs(Math.sin((i + 1) * (seed * .13 + .63)) * Math.cos(i * .27 + seed));
    bar.style.setProperty('--h', `${Math.round(12 + value * 75)}%`);
    wave.append(bar);
  }
  return wave;
}

for (const [index, release] of releases.entries()) {
  const card = node('article', 'release');
  const visual = node('div', 'release-visual');
  const cover = node('div', 'cover-wrap');
  const image = document.createElement('img');
  image.src = release.cover;
  image.alt = `Portada de ${release.artist} - ${release.title}`;
  image.loading = index === 0 ? 'eager' : 'lazy';
  cover.append(image, node('span', 'cover-corner', 'CYBERAVE / RELEASE'));
  const visualMeta = node('div', 'visual-meta');
  visualMeta.append(node('span', '', `CR-${String(index + 1).padStart(3, '0')}`), node('span', '', 'SONIDO DEL FUTURO'));
  visual.append(cover, visualMeta);

  const content = node('div', 'release-content');
  const top = node('div', 'release-top');
  top.append(node('span', 'release-number', `[ ${String(index + 1).padStart(3, '0')} ]`), node('span', 'release-type', release.type || 'RELEASE'));
  content.append(top, node('p', 'release-artist', release.artist), node('h2', 'release-title', release.title));
  if (release.tracks.length) content.append(node('p', 'release-sub', `${release.tracks.length} pistas · ${release.artist}`));
  else content.append(node('p', 'release-sub', 'Tracklist próximamente'));

  if (release.tracks.length) {
    const trackHead = node('div', 'track-head');
    trackHead.append(node('span', '', '#'), node('span', '', 'TÍTULO'), node('span', '', 'SOUNDWAVE'), node('span', '', '◷'));
    content.append(trackHead);
  }
  release.tracks.forEach((track, trackIndex) => {
    const row = node('div', 'track');
    const title = node('div', 'track-title', track.title);
    title.append(node('small', '', track.artist || release.artist));
    row.append(node('span', 'track-no', String(trackIndex + 1).padStart(2, '0')), title, waveform(trackIndex + index * 7 + 1), node('span', 'track-time', track.duration));
    content.append(row);
  });

  const platforms = node('div', 'platforms');
  platforms.append(node('span', 'platform-label', 'ESCUCHA EN TU PLATAFORMA'));
  const links = node('div', 'platform-list');
  const available = Object.entries(release.platforms).filter(([, url]) => url);
  if (available.length) {
    for (const [name, url] of available) {
      const link = node('a', 'platform-link', `${name.toUpperCase()} ↗`);
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      links.append(link);
    }
  } else {
    links.append(node('span', 'pending-links', 'ENLACES PRÓXIMAMENTE'));
  }
  platforms.append(links);
  content.append(platforms);
  card.append(visual, content);
  list.append(card);
}

const cards = [...list.querySelectorAll('.release')];
const dots = document.querySelector('#slide-dots');
const position = document.querySelector('#slide-position');
let activeSlide = 0;

function showSlide(next) {
  activeSlide = (next + cards.length) % cards.length;
  cards.forEach((card, index) => {
    const selected = index === activeSlide;
    card.classList.toggle('is-active', selected);
    card.setAttribute('aria-hidden', String(!selected));
  });
  [...dots.children].forEach((dot, index) => {
    const selected = index === activeSlide;
    dot.classList.toggle('is-active', selected);
    dot.setAttribute('aria-current', selected ? 'true' : 'false');
  });
  position.textContent = `${String(activeSlide + 1).padStart(2, '0')} / ${String(cards.length).padStart(2, '0')}`;
}

if (cards.length) {
  cards.forEach((_, index) => {
    const dot = node('button', '', '');
    dot.type = 'button';
    dot.setAttribute('aria-label', `Ver release ${index + 1}: ${releases[index].artist} - ${releases[index].title}`);
    dot.addEventListener('click', () => showSlide(index));
    dots.append(dot);
  });
  document.querySelector('#slide-prev').addEventListener('click', () => showSlide(activeSlide - 1));
  document.querySelector('#slide-next').addEventListener('click', () => showSlide(activeSlide + 1));
  document.querySelector('.catalog').classList.add('catalog--ready');
  showSlide(0);

  let startX = 0;
  let startY = 0;
  list.addEventListener('touchstart', (event) => {
    startX = event.changedTouches[0].screenX;
    startY = event.changedTouches[0].screenY;
  }, { passive: true });
  list.addEventListener('touchend', (event) => {
    const deltaX = event.changedTouches[0].screenX - startX;
    const deltaY = event.changedTouches[0].screenY - startY;
    if (Math.abs(deltaX) > 55 && Math.abs(deltaX) > Math.abs(deltaY) * 1.5) {
      showSlide(activeSlide + (deltaX < 0 ? 1 : -1));
    }
  }, { passive: true });

  document.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.target.closest('input, textarea, select')) return;
    if (event.key === 'ArrowLeft') showSlide(activeSlide - 1);
    if (event.key === 'ArrowRight') showSlide(activeSlide + 1);
  });
}
