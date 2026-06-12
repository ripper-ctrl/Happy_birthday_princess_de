// === CONFIG ===
const CONFIG = {
  names: ['Sweetheart', 'Babe', 'My Love', 'Baby', 'Darling'],
  nameInterval: 3000,
};

// === SPLASH COUNTDOWN ===
(function initSplash() {
  const splash = document.getElementById('splash');
  const countEl = document.getElementById('countdown');
  const starsContainer = document.getElementById('splashStars');
  let count = 10;

  for (let i = 0; i < 80; i++) {
    const star = document.createElement('div');
    star.className = 'splash-star';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.setProperty('--d', (1 + Math.random() * 3) + 's');
    star.style.animationDelay = Math.random() * 3 + 's';
    starsContainer.appendChild(star);
  }

  function tick() {
    countEl.textContent = count;
    if (count <= 0) {
      splash.classList.add('hidden');
      document.getElementById('main').classList.add('visible');
      startConfetti();
      initParticles();
      initBalloons();
      initMusic();
      return;
    }
    count--;
    setTimeout(tick, 1000);
  }
  tick();
})();

// === CONFETTI ===
let confettiActive = false;
const confettiPieces = [];

function startConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  confettiActive = true;

  const colors = ['#d4af37', '#f0d060', '#ff6b9d', '#e8a0bf', '#ff4d6d', '#ffd700', '#fff'];

  for (let i = 0; i < 150; i++) {
    confettiPieces.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      w: 5 + Math.random() * 8,
      h: 3 + Math.random() * 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 2,
      vy: 1 + Math.random() * 3,
      rot: Math.random() * 360,
      rv: (Math.random() - 0.5) * 4,
      opacity: 0.8 + Math.random() * 0.2,
    });
  }

  function animateConfetti() {
    if (!confettiActive) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    for (const p of confettiPieces) {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.rv;
      if (p.y < canvas.height + 20) alive = true;
      if (p.y > canvas.height + 20) { p.y = -20; p.x = Math.random() * canvas.width; }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }
    if (alive) requestAnimationFrame(animateConfetti);
    else confettiActive = false;
  }
  animateConfetti();

  setTimeout(() => { confettiActive = false; }, 6000);
}

// === PARTICLES ===
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = [];
  for (let i = 0; i < 60; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 0.5 + Math.random() * 2,
      dx: (Math.random() - 0.5) * 0.3,
      dy: (Math.random() - 0.5) * 0.3,
      opacity: 0.2 + Math.random() * 0.5,
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of particles) {
      p.x += p.dx;
      p.y += p.dy;
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${p.opacity})`;
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  draw();
}

// === BALLOONS ===
function initBalloons() {
  const container = document.getElementById('balloonContainer');
  const colors = ['#ff6b9d', '#e8a0bf', '#d4af37', '#ff4d6d', '#f0d060', '#ff9eb5', '#c9a0dc'];
  let count = 0;
  function addBalloon() {
    if (count > 12) return;
    const b = document.createElement('div');
    b.className = 'balloon';
    const color = colors[Math.floor(Math.random() * colors.length)];
    b.style.background = `radial-gradient(circle at 35% 35%, ${color}, ${color}dd)`;
    b.style.left = Math.random() * 85 + 5 + '%';
    b.style.width = (28 + Math.random() * 20) + 'px';
    b.style.height = (35 + Math.random() * 25) + 'px';
    b.style.animationDuration = (6 + Math.random() * 6) + 's';
    b.style.animationDelay = Math.random() * 2 + 's';
    container.appendChild(b);
    count++;
  }
  for (let i = 0; i < 8; i++) setTimeout(addBalloon, i * 200);
  setInterval(() => { if (count < 15) addBalloon(); }, 4000);
}

// === ROTATING NAMES ===
(function rotateNames() {
  const el = document.getElementById('heroName');
  let idx = 0;
  setInterval(() => {
    idx = (idx + 1) % CONFIG.names.length;
    el.style.opacity = '0';
    setTimeout(() => {
      el.textContent = '\u2665 ' + CONFIG.names[idx] + ' \u2665';
      el.style.opacity = '1';
    }, 300);
  }, CONFIG.nameInterval);
})();

// === TYPEWRITER LOVE LETTER ===
(function typewriter() {
  const el = document.getElementById('typewriter');
  const text = "From the moment you came into my life, everything became brighter. Your smile lights up my darkest days, your laughter is my favorite melody, and your love is the greatest gift I have ever received. On this special day, I celebrate not just your birthday, but the incredible person you are. You're kind, beautiful, strong, and so full of light. Thank you for being you — my Sweetheart, my best friend, my everything. Happy birthday, my love. Here's to many more beautiful years together.";

  let i = 0;
  function type() {
    if (i < text.length) {
      el.textContent += text[i];
      i++;
      const delay = text[i-1] === '.' || text[i-1] === ',' ? 40 : 20;
      setTimeout(type, delay);
    }
  }
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        setTimeout(type, 500);
        observer.disconnect();
      }
    }
  }, { threshold: 0.3 });
  observer.observe(document.getElementById('letter'));
})();

// === TIMELINE ===
(function buildTimeline() {
  const container = document.getElementById('timelineContainer');
  const memories = [
    { date: 'The Beginning', title: 'When It All Started', desc: 'The day our paths crossed and everything changed forever.', img: 'photos/PQMV9448.JPG' },
    { date: 'Our First Adventure', title: 'Making Memories', desc: 'Laughing, exploring, and falling deeper in love with every moment.', img: 'photos/HQDG7511.JPG' },
    { date: 'Sweet Moments', title: 'Every Day With You', desc: 'The little things — your smile, your laugh, the way you look at me.', img: 'photos/GKJG7397.JPG' },
    { date: 'Here & Now', title: 'Celebrating You', desc: 'Another year around the sun, and my love for you only grows stronger.', img: '' },
  ];

  for (let i = 0; i < memories.length; i++) {
    const m = memories[i];
    const item = document.createElement('div');
    item.className = 'timeline-item';
    const photoHtml = m.img
      ? `<img src="${m.img}" alt="${m.title}" style="width:100%;height:100%;object-fit:cover;display:block;">`
      : `<span style="font-size:2rem;opacity:0.3;">&#10084;</span>`;
    item.innerHTML = `
      <div class="timeline-date">${m.date}</div>
      <div class="timeline-title">${m.title}</div>
      <div class="timeline-desc">${m.desc}</div>
      <div class="timeline-photo" style="${m.img ? 'padding:0;overflow:hidden;' : ''}">${photoHtml}</div>
    `;
    container.appendChild(item);
  }

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    }
  }, { threshold: 0.2 });

  document.querySelectorAll('.timeline-item').forEach(el => observer.observe(el));
})();

// === GALLERY (Photos + Videos) ===
(function buildGallery() {
  const grid = document.getElementById('galleryGrid');

  const items = [
    { type: 'photo', src: 'photos/PQMV9448.JPG', label: 'Our Moment' },
    { type: 'photo', src: 'photos/HQDG7511.JPG', label: 'Sweet You' },
    { type: 'photo', src: 'photos/GKJG7397.JPG', label: 'Beautiful' },
    { type: 'video', src: 'photos/CDWK0980.MP4', label: 'Our Moment' },
    { type: 'video', src: 'photos/PAKM7008.MP4', label: 'You & Me' },
    { type: 'video', src: 'photos/BTWP5574.MP4', label: 'My Favorite' },
  ];

  for (let i = 0; i < items.length; i++) {
    const entry = items[i];
    const item = document.createElement('div');
    item.className = 'gallery-item ' + entry.type;

    if (entry.type === 'photo') {
      const img = document.createElement('img');
      img.src = entry.src;
      img.alt = entry.label;
      img.loading = 'lazy';
      item.appendChild(img);
      item.addEventListener('click', () => openLightbox(entry.src));
    } else {
      const vid = document.createElement('video');
      vid.src = entry.src;
      vid.preload = 'metadata';
      vid.playsinline = true;
      vid.controls = true;
      item.appendChild(vid);
    }

    grid.appendChild(item);
  }

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'scale(1)';
      }
    }
  }, { threshold: 0.1 });

  document.querySelectorAll('.gallery-item').forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'scale(0.8)';
    el.style.transition = `all 0.5s ease ${i * 0.1}s`;
    observer.observe(el);
  });
})();

// === LIGHTBOX ===
function openLightbox(src) {
  const lightbox = document.getElementById('lightbox');
  const img = document.getElementById('lightboxImg');
  img.src = src;
  img.style.display = 'block';
  img.style.width = 'auto';
  img.style.height = 'auto';
  img.style.maxWidth = '90vw';
  img.style.maxHeight = '85vh';
  img.style.borderRadius = '8px';
  img.style.background = 'none';
  lightbox.classList.add('active');
}

document.getElementById('lightbox').addEventListener('click', function(e) {
  if (e.target === this || e.target.classList.contains('lightbox-close')) {
    this.classList.remove('active');
  }
});

// === BIRTHDAY CAKE ===
(function buildCake() {
  const container = document.getElementById('candles');
  const messageEl = document.getElementById('cakeMessage');
  let blownCount = 0;
  const total = 19;

  for (let i = 0; i < total; i++) {
    const candle = document.createElement('div');
    candle.className = 'candle';
    const hue = 340 + Math.random() * 30;
    candle.style.background = `linear-gradient(to right, hsl(${hue}, 100%, 70%), hsl(${hue}, 100%, 60%))`;
    candle.addEventListener('click', function() {
      if (this.classList.contains('blown')) return;
      this.classList.add('blown');
      blownCount++;
      if (blownCount === total) {
        messageEl.textContent = '\u2764\ufe0f Happy Birthday, my love! I love you! \u2764\ufe0f';
        messageEl.classList.add('revealed');
        startConfetti();
      } else {
        messageEl.textContent = `${total - blownCount} more to go...`;
      }
    });
    container.appendChild(candle);
  }
})();

// === FLOATING HEARTS IN FINALE ===
(function initHearts() {
  const container = document.getElementById('finaleHearts');
  const symbols = ['\u2764', '\u{1F49C}', '\u{1F49B}', '\u{1F49A}', '\u{1F5A4}'];
  function spawnHeart() {
    const h = document.createElement('div');
    h.className = 'floating-heart';
    h.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    h.style.left = Math.random() * 90 + '%';
    h.style.bottom = '0';
    h.style.fontSize = (1 + Math.random() * 2) + 'rem';
    h.style.animationDuration = (3 + Math.random() * 3) + 's';
    h.style.animationDelay = Math.random() * 0.5 + 's';
    container.appendChild(h);
    setTimeout(() => h.remove(), 5000);
  }
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        setInterval(spawnHeart, 600);
        observer.disconnect();
      }
    }
  }, { threshold: 0.3 });
  observer.observe(document.getElementById('finale'));
})();

// === MUSIC (Native Audio) ===
const audio = document.getElementById('bg-music');
let musicStarted = false;
const musicBtn = document.getElementById('musicToggle');

function initMusic() {
  audio.volume = 0.4;
  musicBtn.textContent = '\u266B Play Music';
  musicBtn.addEventListener('click', toggleMusic);

  audio.addEventListener('error', function() {
    musicBtn.textContent = '\u266B Download MP3';
    musicBtn.title = 'Click to download the song, then place music.mp3 in the same folder';
    musicBtn.onclick = function() {
      window.open('https://drive.google.com/uc?export=download&id=1GIBuTdSjZhUjKnt6-VGiL5bKEGkHpLAf', '_blank');
    };
  });

  // Auto-play when countdown ends
  setTimeout(function() {
    audio.play().then(function() {
      musicStarted = true;
      musicBtn.textContent = '\u266B Pause Music';
    }).catch(function() {
      // Autoplay blocked — user click will trigger it
    });
  }, 500);
}

function toggleMusic() {
  if (musicStarted) {
    audio.pause();
    musicBtn.textContent = '\u266B Play Music';
    musicStarted = false;
  } else {
    audio.play().then(() => {
      musicBtn.textContent = '\u266B Pause Music';
      musicStarted = true;
    }).catch(function() {
      musicBtn.textContent = '\u266B Click to Play';
    });
  }
}

document.addEventListener('click', function autoPlayMusic() {
  if (!musicStarted && audio.readyState > 0) {
    audio.play().then(() => {
      musicStarted = true;
      musicBtn.textContent = '\u266B Pause Music';
    }).catch(() => {});
  }
  document.removeEventListener('click', autoPlayMusic);
}, { once: true });

// === SCROLL REVEAL ===
(function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    }
  }, { threshold: 0.15 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();

// === WINDOW RESIZE ===
window.addEventListener('resize', () => {
  const canvas = document.getElementById('confetti-canvas');
  if (canvas) { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
  const pCanvas = document.getElementById('particles-canvas');
  if (pCanvas) { pCanvas.width = window.innerWidth; pCanvas.height = window.innerHeight; }
});