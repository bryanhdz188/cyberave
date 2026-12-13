// Add verified releases here. Each item can include title, artist, date,
// url and artwork. Example: { title: '...', artist: '...', date: '2026-01-01', url: 'https://...', artwork: 'https://...' }
const releases = [];

const grid = document.querySelector('#release-grid');
const empty = document.querySelector('#catalog-empty');
document.querySelector('#year').textContent = new Date().getFullYear();
document.querySelector('#release-count').textContent = String(releases.length).padStart(2, '0');

const sorted = [...releases].sort((a, b) => (b.date || '').localeCompare(a.date || ''));
if (sorted.length) {
  empty.hidden = true;
  for (const release of sorted) {
    const card = document.createElement('a');
    card.className = 'release-card';
    card.href = release.url || '#releases';
    if (release.url) { card.target = '_blank'; card.rel = 'noopener noreferrer'; }
    const art = document.createElement('div');
    art.className = 'release-art';
    if (release.artwork) {
      const img = document.createElement('img');
      img.src = release.artwork;
      img.alt = `Portada de ${release.title}`;
      img.loading = 'lazy';
      art.append(img);
    } else {
      const fallback = document.createElement('span');
      fallback.className = 'release-art-fallback';
      fallback.textContent = '✳';
      art.append(fallback);
    }
    const info = document.createElement('div');
    info.className = 'release-info';
    const copy = document.createElement('div');
    const title = document.createElement('h3');
    title.textContent = release.title;
    const details = document.createElement('p');
    details.textContent = [release.artist, release.date?.slice(0, 4)].filter(Boolean).join(' · ');
    copy.append(title, details);
    const arrow = document.createElement('span');
    arrow.className = 'release-arrow';
    arrow.textContent = '↗';
    info.append(copy, arrow);
    card.append(art, info);
    grid.append(card);
  }
}
