(() => {
  const canvas = document.querySelector('#glitch-screen');
  if (!canvas) return;
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let width = 0;
  let height = 0;
  let frame = 0;
  let raf = 0;
  let last = 0;
  let running = false;
  let inView = true;

  const random = (min, max) => min + Math.random() * (max - min);

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
    width = Math.max(1, Math.floor(rect.width * pixelRatio));
    height = Math.max(1, Math.floor(rect.height * pixelRatio));
    canvas.width = width;
    canvas.height = height;
    draw();
  }

  function draw() {
    frame++;
    if (document.body.classList.contains('neo')) {
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, width, height);
      const size = Math.max(14, Math.round(width / 88));
      ctx.font = size + 'px monospace';
      const glyphs = '01ABCDEF<>/+=';
      const rows = Math.ceil(height / size) + 12;
      for (let x = 0; x * size < width; x++) {
        const head = (x * 37 + Math.floor(frame / (3 + x % 5))) % rows;
        for (let i = 0; i < 12; i++) {
          const y = head - i;
          if (y < 0) continue;
          ctx.fillStyle = i ? 'rgba(0,255,95,' + (12-i)/18 + ')' : '#91ffb2';
          ctx.fillText(glyphs[(x*17 + y*7 + head) % glyphs.length], x*size, y*size);
        }
      }
      return;
    }
    ctx.fillStyle = '#090610';
    ctx.fillRect(0, 0, width, height);

    const glow = ctx.createRadialGradient(width * .72, height * .5, 0, width * .72, height * .5, width * .66);
    glow.addColorStop(0, '#66235c');
    glow.addColorStop(.45, '#291139');
    glow.addColorStop(1, '#090610');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);

    const horizon = height * (.56 + Math.sin(frame * .012) * .018);
    ctx.save();
    ctx.translate(width * .73, horizon);
    ctx.rotate(-.25);
    for (let i = 0; i < 14; i++) {
      const radius = width * (.14 + i * .038);
      ctx.beginPath();
      ctx.ellipse(0, 0, radius, radius * .29, 0, 0, Math.PI * 2);
      ctx.strokeStyle = i % 3 === 0 ? '#ff3b9145' : '#c5ff181c';
      ctx.lineWidth = Math.max(1, width / 1000);
      ctx.stroke();
    }
    ctx.restore();

    for (let i = 0; i < 55; i++) {
      const y = (i / 55) * height;
      const wave = Math.sin(i * .83 + frame * .035) * width * .015;
      ctx.fillStyle = i % 6 === 0 ? '#ff3b911e' : '#ddd4ff0a';
      ctx.fillRect(width * .37 + wave, y, width * .7, Math.max(1, height / 600));
    }

    if (!reduceMotion.matches) {
      const burst = Math.random() < .13;
      const strips = burst ? 12 : 3;
      for (let i = 0; i < strips; i++) {
        const y = random(0, height);
        const h = random(2, burst ? 34 : 11) * (width / 1400);
        const x = random(width * .25, width * .86);
        ctx.fillStyle = Math.random() < .55 ? '#ff3b9180' : '#c5ff1860';
        ctx.fillRect(x, y, random(width * .04, width * .28), Math.max(1, h));
        ctx.fillStyle = '#f6f0ff66';
        ctx.fillRect(x + random(-20, 20), y + h + 2, random(width * .01, width * .09), 1);
      }
      if (burst) {
        const y = random(height * .18, height * .82);
        ctx.fillStyle = '#f0e8ff1a';
        ctx.fillRect(0, y, width, random(8, 24));
      }
    }

    ctx.fillStyle = '#00000026';
    for (let y = 0; y < height; y += 5) ctx.fillRect(0, y, width, 2);
  }

  function tick(now) {
    if (!running) return;
    raf = requestAnimationFrame(tick);
    if (now - last < 1000 / 24) return;
    last = now;
    draw();
  }

  function syncMotion() {
    running = !reduceMotion.matches && !document.hidden && inView;
    cancelAnimationFrame(raf);
    if (running) raf = requestAnimationFrame(tick);
    else draw();
  }

  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(canvas);
  else window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', syncMotion);
  new MutationObserver(syncMotion).observe(document.body, {attributes:true,attributeFilter:['class']});
  reduceMotion.addEventListener('change', syncMotion);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncMotion();
    });
    observer.observe(canvas);
  }
  resize();
  syncMotion();
})();
