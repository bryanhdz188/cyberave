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
  },
  {
    artist: 'AIONOS', title: 'SEED OF LIFE EP', label: 'ED:EN',
    cover: 'assets/seed.png', platforms: {}, tracks: []
  }, {
    artist: 'CYBERAVE', title: 'OVERDRIVE', label: 'OVERDRIVE',
    cover: 'assets/overdrive.png', showcase: true
  }, {
    artist: 'LUNE VEYRA', title: 'ÉTAGE 99 EP', label: 'SÉLECTEUR',
    cover: 'assets/selecteur.png', concept: true,
    tracks: [
      { title: 'Ascenseur Privé', duration: '4:38' },
      { title: 'Velvet Frequency', duration: '6:12' },
      { title: 'Étage 99', duration: '5:54' },
      { title: 'Soleil de Verre', duration: '6:09' }
    ]
  }
, { artist: 'CYBERAVE', title: 'L.A.B', label: 'L.A.B', showcase: true, cover: 'assets/lab.png' },
  { artist: 'CYBERAVE', title: 'N.E.O', label: 'N.E.O', showcase: true, cover: 'assets/neo.png' }
];

const list = document.querySelector('#release-list');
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

function logos(label, names, urls = {}) {
  const group = node('div','brands');
  group.setAttribute('role','group');
  group.setAttribute('aria-label',label);
  for (const name of names) {
    const brand = node(urls[name] ? 'a' : 'span','brand-mark',name);
    if (urls[name]) brand.href = urls[name];
    const icon = node('img');
    icon.alt = '';
    icon.src = 'assets/' + name.toLowerCase().replaceAll(' ','') + '.svg';
    brand.prepend(icon);
    group.append(brand);
  }
  return group;
}

for (const release of releases) {
  const card = node('article','release');
  const art = node('img');
  art.src = release.cover;
  art.alt = 'Portada de ' + release.title;
  const copy = node('div','copy');
  const title = node('h2','',release.title);
  const tracks = node('a','','VER PISTAS ↓');
  tracks.href = '#tracks';
  const next = node('button','','SIGUIENTE EP →');
  next.onclick = () => step(1);
  const stage = node('div','stage');
  stage.style.setProperty('--art', 'url("' + release.cover + '")');
  stage.append(art);
  if (release.concept) {
    next.textContent = 'L.A.B →';
    copy.append(node('p','signature','SÉLECTEUR · SUBSELLO DE CYBERAVE'),
      node('strong','',release.artist),title,
      node('p','genre','MELODIC HOUSE  /  HOUSE FUTURISTA'),
      node('p','fiction','EP ficticio · Presentación del sello'),tracks,next);
    card.append(stage,copy);
    list.append(card);
    continue;
  }
  if (release.showcase) {
    const isLab = release.label === 'L.A.B';
    const isNeo = release.label === 'N.E.O';
    art.alt = isLab ? 'Robots tocando sintetizadores y cajas de ritmos' : isNeo ? 'Cabina de DJ bajo un anillo de luz en un club subterráneo' : 'Piloto con audífonos rojos acelerando junto a una turbina incandescente';
    const submit = node('a','','ENVIAR DEMO ↓');
    submit.href = '#demos';
    next.textContent = isLab ? 'N.E.O →' : isNeo ? 'VOLVER A CYBERAVE →' : 'SÉLECTEUR →';
    if (isLab) copy.append(node('p','hardware','HARDWARE  //  LIVE SETS'));
    if (isNeo) next.onclick = () => showSlide(0);
    copy.append(node('p','signature','SUBSELLO DE CYBERAVE'),title,
      node('strong','',isNeo ? 'TECHNO' : isLab ? 'BREAKS / ELECTRÓNICA EXPERIMENTAL / CYBER' : 'HARD TECHNO / DUBSTEP'),submit,next);
    card.append(stage,copy);
    list.append(card);
    continue;
  }
  if (release.label) {
    copy.append(node('p','signature','ED:EN  /  SUBSELLO DE CYBERAVE'));
    tracks.textContent = 'DESCUBRE ED:EN ↓';
  }
  const offer = node('div','offer');
  const order = node('a','order','PEDIR POR INSTAGRAM ↗');
  order.href = 'https://www.instagram.com/cyb_rv/';
  order.target = '_blank';
  order.rel = 'noopener noreferrer';
  const price = node('div','price','EP COMPLETO · $108 MXN ');
  price.append(node('span','','≈ US$5.44'));
  offer.append(price, logos('Métodos de pago',['PayPal','Mercado Pago','Revolut']),order);
  copy.append(node('strong','',release.artist),title,offer,
    logos('Plataformas de música',['Spotify','Apple Music','Amazon Music','YouTube Music','SoundCloud','Bandcamp'],release.platforms),
    tracks,next);
  card.append(stage,copy);
  list.append(card);
}

function renderTracks(release) {
  const songs = document.querySelector('#songs');
  document.querySelector('#tracks').hidden = !!release.showcase;
  document.querySelector('#demos p').textContent = release.showcase
    ? '¿Produces hard techno o dubstep? Mándanos un enlace privado por Instagram y escribe OVERDRIVE en tu mensaje.'
    : release.label ? 'Compártenos un enlace privado a tu música por mensaje directo.' : 'Buscamos música con sonido cyber. Mándanos un enlace privado a tu demo por Instagram.';
  if (release.label === 'L.A.B') document.querySelector('#demos p').textContent = '¿Haces breaks, electrónica experimental o cyber con hardware? Queremos escuchar tus producciones y sesiones en vivo. Envía un enlace privado por Instagram con L.A.B en el mensaje.';
  if (release.label === 'N.E.O') document.querySelector('#demos p').textContent = '¿Produces techno? Envíanos un enlace privado por Instagram con N.E.O en el mensaje.';
  if (release.showcase) return;
  if (release.concept) document.querySelector('#demos p').textContent = 'Para SÉLECTEUR buscamos melodic house y house futurista. Envíanos un enlace privado con el nombre del sello por Instagram.';
  document.querySelector('#tracks h2').textContent = release.tracks.length ? 'PISTAS' : 'ED:EN';
  if (!release.tracks.length) {
    songs.replaceChildren(node('p','','MELODIC TECHNO  /  PROGRESSIVE HOUSE'),
      node('div','story','ED:EN es el subsello melódico de Cyberave. En Seed of Life, una semilla viaja desde la Tierra hasta un exoplaneta. Animales robóticos dispersan sus semillas y, donde antes solo había roca, crece el primer bosque.'));
    return;
  }
  songs.replaceChildren(node('p','',release.artist + '  /  ' + release.title));
  if (release.concept) songs.prepend(node('div','story','Tierra, 2189. El ascensor no tiene botón para el piso 99. Solo reconoce los implantes de platino de los socios. Arriba, entre terciopelo violeta y cristal, Lune Veyra abre la sesión de SÉLECTEUR. Cuando suena Soleil de Verre, los ventanales proyectan un amanecer que la ciudad de abajo lleva años sin ver.'));
  release.tracks.forEach((track,i) => {
    const row = node('div','track');
    const name = node('div','',track.title);
    if(track.artist) name.append(node('small','',track.artist));
    row.append(node('small','',String(i+1).padStart(2,'0')),name,waveform(i+1+activeSlide*7),node('small','',track.duration));
    songs.append(row);
  });
}
const cards = [...list.querySelectorAll('.release')];
const dots = document.querySelector('#slide-dots');
const position = document.querySelector('#slide-position');
let activeSlide = 0;
const homeSlides = releases.flatMap((item,i) => item.label ? [] : [i]);
const labelSlides = releases.flatMap((item,i) => item.label ? [i] : []);
function currentGroup() {
  return releases[activeSlide].label ? labelSlides : homeSlides;
}
function step(direction) {
  const group = currentGroup();
  showSlide(group[(group.indexOf(activeSlide) + direction + group.length) % group.length]);
}

function showSlide(next) {
  activeSlide = (next + cards.length) % cards.length;
  const eden = releases[activeSlide].label === 'ED:EN';
  document.body.classList.toggle('eden',eden);
  const over = releases[activeSlide].label === 'OVERDRIVE';
  document.body.classList.toggle('overdrive',over);
  const club = releases[activeSlide].label === 'SÉLECTEUR';
  document.body.classList.toggle('selecteur',club);
  document.querySelector('#selecteur-label').setAttribute('aria-pressed',String(club));
  const lab = releases[activeSlide].label === 'L.A.B';
  document.body.classList.toggle('lab',lab);
  document.querySelector('#lab-label').setAttribute('aria-pressed',String(lab));
  const neo = releases[activeSlide].label === 'N.E.O';
  document.body.classList.toggle('neo',neo);
  document.querySelector('#neo-label').setAttribute('aria-pressed',String(neo));
  const hash = neo ? '#neo' : lab ? '#lab' : club ? '#selecteur' : over ? '#overdrive' : eden ? '#eden' : '#inicio';
  if (neo || lab || club || over || eden || ['#neo','#lab','#eden','#overdrive','#selecteur'].includes(location.hash)) history.replaceState(null,'',hash);
  document.querySelector('#overdrive-label').setAttribute('aria-pressed',String(over));
  document.querySelector('nav [href="#inicio"]').setAttribute('aria-current',hash === '#inicio' ? 'page' : 'false');
  document.querySelector('#eden-label').setAttribute('aria-pressed',String(eden));
  document.querySelector('meta[name="theme-color"]').content = (lab || neo) ? '#000000' : club ? '#180e25' : over ? '#ff392a' : eden ? '#99f6dc' : '#fff824';
  cards.forEach((card, index) => {
    const selected = index === activeSlide;
    card.classList.toggle('is-active', selected);
    card.setAttribute('aria-hidden', String(!selected));
  });
  const group = currentGroup();
  [...dots.children].forEach((dot, index) => {
    dot.hidden = !group.includes(index);
    const selected = index === activeSlide;
    dot.classList.toggle('is-active', selected);
    dot.setAttribute('aria-current', selected ? 'true' : 'false');
  });
  renderTracks(releases[activeSlide]);
  position.textContent = `${String(group.indexOf(activeSlide) + 1).padStart(2, '0')} / ${String(group.length).padStart(2, '0')}`;
}

if (cards.length) {
  cards.forEach((_, index) => {
    const dot = node('button', '', '');
    dot.type = 'button';
    dot.setAttribute('aria-label', `Ver release ${index + 1}: ${releases[index].artist} - ${releases[index].title}`);
    dot.addEventListener('click', () => showSlide(index));
    dots.append(dot);
  });
  document.querySelector('#slide-prev').addEventListener('click', () => step(-1));
  document.querySelector('#slide-next').addEventListener('click', () => step(1));

  const edenIndex = releases.findIndex(item => item.label === 'ED:EN');
  document.querySelectorAll('header [href="#inicio"]').forEach(link => {
    link.onclick = () => { showSlide(0); window.scrollTo(0,0); };
  });
  document.querySelector('#eden-label').onclick = () => showSlide(edenIndex);
  const overIndex = releases.findIndex(item => item.label === 'OVERDRIVE');
  document.querySelector('#overdrive-label').onclick = () => showSlide(overIndex);
  document.querySelector('header [href="#tracks"]').addEventListener('click', () => {
    if (releases[activeSlide].showcase) showSlide(0);
  });
  const clubIndex = releases.findIndex(item => item.label === 'SÉLECTEUR');
  document.querySelector('#selecteur-label').onclick = () => showSlide(clubIndex);
  const labIndex = releases.findIndex(item => item.label === 'L.A.B');
  document.querySelector('#lab-label').onclick = () => showSlide(labIndex);
  const neoIndex = releases.findIndex(item => item.label === 'N.E.O');
  document.querySelector('#neo-label').onclick = () => showSlide(neoIndex);
  showSlide(location.hash === '#neo' ? neoIndex : location.hash === '#lab' ? labIndex : location.hash === '#selecteur' ? clubIndex : location.hash === '#overdrive' ? overIndex : location.hash === '#eden' ? edenIndex : 0);
  window.addEventListener('hashchange', () => {
    if (location.hash === '#inicio') showSlide(0);
    if (location.hash === '#neo') showSlide(neoIndex);
    if (location.hash === '#lab') showSlide(labIndex);
    if (location.hash === '#selecteur') showSlide(clubIndex);
    if (location.hash === '#eden') showSlide(edenIndex);
    if (location.hash === '#overdrive') showSlide(overIndex);
  });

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
      step(deltaX < 0 ? 1 : -1);
    }
  }, { passive: true });

  document.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.target.closest('input, textarea, select')) return;
    if (event.key === 'ArrowLeft') step(-1);
    if (event.key === 'ArrowRight') step(1);
  });
}


