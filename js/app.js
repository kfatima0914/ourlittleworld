/* ============================================================
   js/app.js  — Our Little World
   Scroll navigation · Scroll-spy · Calligraphy preloader
   Lightbox · Counters · Music · Floating hearts
   ============================================================ */

'use strict';

/* ── Wait for DOM + data.js ────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  const D = window.SITE_DATA;
  if (!D) { console.error('data.js not loaded'); return; }

  /* ── Passcode gate ───────────────────────────────────────── */
  initPasscode(D.config);

  /* ── Site title ──────────────────────────────────────────── */
  document.title = D.config.siteTitle + ' \u2661';

  /* ── Calligraphy name image preload ──────────────────────── */
  initCalligraphyName(D.config);

  /* ── Music ───────────────────────────────────────────────── */
  initMusic(D.config.musicSrc);

  /* ── Floating hearts ─────────────────────────────────────── */
  initFloatingHearts();

  /* ── Render all sections from data.js ───────────────────── */
  renderHome(D);
  renderNames(D.nicknames);
  renderMemories(D.photos);
  renderNotes(D.notes);
  renderMessages(D.messages);
  renderMoments(D.moments);
  renderHistory(D.config, D.history);
  renderWedding(D.wedding);

  /* ── Scroll-based navigation ─────────────────────────────── */
  initNavigation();

  /* ── Scroll-spy (highlight active nav section) ───────────── */
  initScrollSpy();

  /* ── Back-to-top button ──────────────────────────────────── */
  initBackToTop();

  /* ── Lightbox ────────────────────────────────────────────── */
  initLightbox();

  /* ── Fade-in on scroll for static elements ───────────────── */
  observeFadeIn(document.querySelectorAll('.fade-in'));

  /* ── Handle initial URL hash — scroll there on load ─────── */
  const hash = location.hash.replace('#', '');
  if (hash) {
    const target = document.getElementById(hash);
    if (target) {
      setTimeout(() => target.scrollIntoView({ behavior: 'instant' }), 120);
    }
  }
});

/* ============================================================
   PASSCODE
   ============================================================ */
function initPasscode(cfg) {
  const screen = document.getElementById('passcode-screen');
  if (!cfg.passcode || !screen) {
    if (screen) screen.remove();
    return;
  }
  screen.style.display = 'flex';

  document.getElementById('passcode-btn').addEventListener('click', checkPasscode);
  document.getElementById('passcode-input').addEventListener('keydown', e => {
    if (e.key === 'Enter') checkPasscode();
  });

  function checkPasscode() {
    const val = document.getElementById('passcode-input').value;
    const err = document.getElementById('passcode-error');
    if (val === cfg.passcode) {
      screen.style.opacity = '0';
      screen.style.transition = 'opacity 0.5s';
      setTimeout(() => screen.remove(), 500);
    } else {
      err.style.display = 'block';
      document.getElementById('passcode-input').value = '';
    }
  }
}

/* ============================================================
   CALLIGRAPHY NAME — Image preload + CSS mask application
   Falls back to the text <div> if image is missing or errors.
   ============================================================ */
function initCalligraphyName(cfg) {
  const maskEl   = document.getElementById('hero-calligraphy');
  const fallback = document.getElementById('hero-name-fallback');
  if (!maskEl) return;

  const src      = cfg.nameImage || 'assets/fatima-calligraphy.png';
  const style    = cfg.nameStyle || 'gold';

  // Apply colour theme class before we know if image exists
  maskEl.classList.add('name-style-' + style);

  const probe = new Image();

  probe.onload = () => {
    // Image confirmed — apply mask, show artwork
    maskEl.style.webkitMaskImage = "url('" + src + "')";
    maskEl.style.maskImage       = "url('" + src + "')";
    maskEl.classList.add('loaded');
    maskEl.style.display = 'block';
    if (fallback) fallback.style.display = 'none';
  };

  probe.onerror = () => {
    // Image missing — show text fallback
    maskEl.style.display = 'none';
    if (fallback) {
      fallback.style.display = 'block';
      fallback.setAttribute('aria-hidden', 'false');
    }
  };

  probe.src = src;
}

/* ============================================================
   NAVIGATION — Anchor-based smooth scroll
   ============================================================ */
function initNavigation() {

  function smoothScrollTo(id) {
    const target = document.getElementById(id);
    if (!target) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth' });
  }

  /* Bottom nav buttons (data-section = section id) */
  document.querySelectorAll('.nav-item[data-section]').forEach(btn => {
    btn.addEventListener('click', () => {
      closeBottomSheet();
      smoothScrollTo(btn.dataset.section);
    });
  });

  /* "More" button → open bottom sheet */
  document.getElementById('nav-more')?.addEventListener('click', openBottomSheet);

  /* Sheet items → close sheet + scroll */
  document.querySelectorAll('.sheet-item[data-section]').forEach(btn => {
    btn.addEventListener('click', () => {
      closeBottomSheet();
      smoothScrollTo(btn.dataset.section);
    });
  });

  /* Overlay tap → close sheet */
  document.getElementById('bottom-sheet-overlay')?.addEventListener('click', closeBottomSheet);
}

function openBottomSheet() {
  document.getElementById('bottom-sheet-overlay').classList.add('open');
  document.getElementById('bottom-sheet').classList.add('open');
  document.getElementById('bottom-sheet').setAttribute('aria-hidden', 'false');
}
function closeBottomSheet() {
  document.getElementById('bottom-sheet-overlay').classList.remove('open');
  document.getElementById('bottom-sheet').classList.remove('open');
  document.getElementById('bottom-sheet').setAttribute('aria-hidden', 'true');
}

/* ============================================================
   SCROLL-SPY
   Highlights the matching nav button as sections enter view.
   Updates the URL hash without triggering a jump.
   ============================================================ */
function initScrollSpy() {
  // Which section ID maps to which nav data-section value
  const SECTION_TO_NAV = {
    home:     'home',
    memories: 'memories',
    notes:    'notes',
    foryou:   'foryou',
    // These all belong to the "More" group
    names:    'more',
    moments:  'more',
    history:  'more',
    wedding:  'more',
  };

  const allSections = document.querySelectorAll('section[id]');
  if (!allSections.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const id     = entry.target.id;
      const navKey = SECTION_TO_NAV[id] || 'home';

      // Update URL without jumping
      history.replaceState(null, '', '#' + id);

      // Highlight matching nav button
      document.querySelectorAll('.nav-item').forEach(btn => {
        const isActive = btn.dataset.section === navKey ||
                         btn.id === 'nav-more' && navKey === 'more';
        btn.classList.toggle('active', isActive);
        if (isActive) btn.setAttribute('aria-current', 'page');
        else          btn.removeAttribute('aria-current');
      });
    });
  }, {
    // Trigger when the top ~30% of a section enters the viewport
    threshold:  0,
    rootMargin: '-10% 0px -65% 0px',
  });

  allSections.forEach(s => observer.observe(s));
}

/* ============================================================
   BACK-TO-TOP BUTTON
   Appears after scrolling past the hero section.
   ============================================================ */
function initBackToTop() {
  const btn  = document.getElementById('back-to-top');
  const hero = document.getElementById('home');
  if (!btn || !hero) return;

  btn.addEventListener('click', () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' });
  });

  // Show/hide based on hero visibility
  const heroObserver = new IntersectionObserver((entries) => {
    btn.classList.toggle('visible', !entries[0].isIntersecting);
  }, { threshold: 0.1 });
  heroObserver.observe(hero);
}

/* ============================================================
   MUSIC
   ============================================================ */
function initMusic(src) {
  const btn = document.getElementById('music-btn');
  if (!btn) return;
  if (!src) { btn.style.display = 'none'; return; }

  const audio = new Audio();
  audio.loop = true;
  audio.volume = 0.5;
  let loaded  = false;
  let playing = false;

  btn.addEventListener('click', () => {
    if (!loaded) { audio.src = src; audio.load(); loaded = true; }

    if (playing) {
      audio.pause();
      playing = false;
      btn.classList.remove('playing');
      btn.innerHTML = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="5,3 19,12 5,21"/></svg> Love is playing\u2026 \u2661`;
    } else {
      audio.play().then(() => {
        playing = true;
        btn.classList.add('playing');
        btn.innerHTML = `<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg> Pause \u2661`;
      }).catch(() => btn.style.display = 'none');
    }
  });

  audio.addEventListener('error', () => btn.style.display = 'none');
}

/* ============================================================
   FLOATING HEARTS
   ============================================================ */
const HEART_CHARS = ['\u2665', '\u2661', '\uD83D\uDC95', '\uD83D\uDC96', '\uD83D\uDC97', '\uD83D\uDC93'];

function initFloatingHearts() {
  const container = document.getElementById('hearts-container');
  if (!container) return;

  function spawnHeart() {
    if (document.hidden || container.childElementCount >= 8) return;
    const h = document.createElement('span');
    h.className   = 'floating-heart';
    h.setAttribute('aria-hidden', 'true');
    h.textContent = HEART_CHARS[Math.floor(Math.random() * HEART_CHARS.length)];
    h.style.left              = Math.random() * 100 + 'vw';
    h.style.fontSize          = (0.7 + Math.random() * 1.0) + 'rem';
    h.style.animationDuration = (6 + Math.random() * 6) + 's';
    h.style.animationDelay    = (Math.random() * 2) + 's';
    container.appendChild(h);
    setTimeout(() => h.remove(), 14000);
  }

  for (let i = 0; i < 3; i++) spawnHeart();
  setInterval(spawnHeart, 3500);
}

/* ============================================================
   LIGHTBOX
   ============================================================ */
let lightboxItems = [];
let lightboxIndex = 0;

function initLightbox() {
  const lb    = document.getElementById('lightbox');
  const close = document.getElementById('lightbox-close');
  const prev  = document.getElementById('lightbox-prev');
  const next  = document.getElementById('lightbox-next');
  if (!lb) return;

  close.addEventListener('click', closeLightbox);
  prev.addEventListener('click',  () => showLightbox(lightboxIndex - 1));
  next.addEventListener('click',  () => showLightbox(lightboxIndex + 1));
  lb.addEventListener('click', e => { if (e.target === lb) closeLightbox(); });

  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape')     closeLightbox();
    if (e.key === 'ArrowLeft')  showLightbox(lightboxIndex - 1);
    if (e.key === 'ArrowRight') showLightbox(lightboxIndex + 1);
  });

  // Touch swipe
  let touchStartX = 0;
  lb.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend',   e => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) showLightbox(lightboxIndex + (dx < 0 ? 1 : -1));
  }, { passive: true });
}

function openLightbox(items, index) {
  lightboxItems = items;
  lightboxIndex = index;
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
  showLightbox(index);
}

function showLightbox(index) {
  if (!lightboxItems.length) return;
  lightboxIndex = (index + lightboxItems.length) % lightboxItems.length;
  const item    = lightboxItems[lightboxIndex];

  const img  = document.getElementById('lightbox-img');
  const ph   = document.getElementById('lightbox-placeholder');
  const cap  = document.getElementById('lightbox-caption');
  const date = document.getElementById('lightbox-date');

  if (item.src) {
    img.src = item.src; img.alt = item.caption || 'Memory';
    img.style.display = 'block'; ph.style.display = 'none';
    img.onerror = () => { img.style.display = 'none'; ph.style.display = 'flex'; };
  } else {
    img.style.display = 'none'; ph.style.display = 'flex';
  }

  cap.textContent  = item.caption || '';
  date.textContent = formatDateTime(item.date, item.time);
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

/* ============================================================
   RENDER: HOME
   ============================================================ */
function renderHome(D) {
  const cfg = D.config;

  // Live together counter
  const counterEl = document.getElementById('live-counter');
  if (counterEl && cfg.startDate) {
    function updateCounter() {
      const e = getElapsed(cfg.startDate);
      counterEl.innerHTML = `
        <span class="counter-unit"><span class="counter-num">${e.years}</span><span class="counter-name">Years</span></span>
        <span class="counter-sep">\u2022</span>
        <span class="counter-unit"><span class="counter-num">${e.months}</span><span class="counter-name">Months</span></span>
        <span class="counter-sep">\u2022</span>
        <span class="counter-unit"><span class="counter-num">${pad(e.days)}</span><span class="counter-name">Days</span></span>
        <span class="counter-sep">\u2022</span>
        <span class="counter-unit"><span class="counter-num">${pad(e.hours)}</span><span class="counter-name">Hrs</span></span>
        <span class="counter-sep">\u2022</span>
        <span class="counter-unit"><span class="counter-num">${pad(e.minutes)}</span><span class="counter-name">Min</span></span>
        <span class="counter-sep">\u2022</span>
        <span class="counter-unit"><span class="counter-num">${pad(e.seconds)}</span><span class="counter-name">Sec</span></span>`;
    }
    updateCounter();
    setInterval(updateCounter, 1000);
  }

  // Meet countdown
  const meetCard = document.getElementById('meet-card');
  if (meetCard) {
    const days = getDaysUntil(cfg.meetDate);
    if (days !== null) {
      document.getElementById('meet-days').textContent = days;
      meetCard.style.display = 'block';
    } else {
      meetCard.style.display = 'none';
    }
  }
}

/* ============================================================
   RENDER: HER NAMES
   ============================================================ */
function renderNames(nicknames) {
  const container = document.getElementById('nicknames-container');
  if (!container) return;

  nicknames.forEach((n, i) => {
    const isFav   = n.tag === 'my fav';
    const isLoved = n.tag === 'my loved one';
    const colors  = ['pink', 'lavender', 'cream'];
    const color   = colors[i % colors.length];
    const rot     = randomRotation(3);

    const card = document.createElement('div');
    card.className = `nickname-card sticky-note ${color} fade-in ${isFav ? 'fav' : ''}`;
    card.style.transform = `rotate(${rot}deg)`;
    card.style.transitionDelay = `${i * 0.08}s`;

    let badgeHtml = '';
    if (isFav)   badgeHtml = `<span class="nickname-badge fav" role="img" aria-label="my favourite">\u2665 my fav</span>`;
    if (isLoved) badgeHtml = `<span class="nickname-badge" role="img" aria-label="my loved one">\uD83D\uDC8D my loved one</span>`;

    card.innerHTML = `
      <p><span class="nickname-word">${n.name}</span>${badgeHtml}</p>
      <p style="margin-top:.5rem;font-size:${isFav ? '1.05rem' : '0.95rem'}">${n.note}</p>
      <span class="sticky-heart" aria-hidden="true">\u2665</span>`;

    container.appendChild(card);
  });

  observeFadeIn(container.querySelectorAll('.fade-in'));
}

/* ============================================================
   RENDER: MEMORIES
   ============================================================ */
function renderMemories(photos) {
  const grid = document.getElementById('memories-grid');
  if (!grid) return;

  const lightboxData = photos.map(p => ({ src: p.src, caption: p.caption, date: p.date, time: p.time }));

  photos.forEach((photo, i) => {
    const card = document.createElement('div');
    card.className = 'polaroid fade-in';
    card.style.transform = `rotate(${randomRotation(4)}deg)`;
    card.style.transitionDelay = `${(i % 6) * 0.07}s`;
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', photo.caption || 'Memory photo ' + (i + 1));

    const imgWrap = document.createElement('div');
    imgWrap.className = 'polaroid-img';

    if (photo.src) {
      const img = document.createElement('img');
      img.src = photo.src; img.alt = photo.caption || ''; img.loading = 'lazy'; img.decoding = 'async';
      img.style.cssText = 'width:100%;height:100%;object-fit:cover;';
      img.onerror = () => { imgWrap.innerHTML = buildPhotoPlaceholder(photo.caption).innerHTML; };
      imgWrap.appendChild(img);
    } else {
      imgWrap.innerHTML = buildPhotoPlaceholder(photo.caption || 'Photo placeholder').innerHTML;
    }

    const capEl  = document.createElement('div');
    capEl.className = 'polaroid-caption'; capEl.textContent = photo.caption || '';
    const dateEl = document.createElement('div');
    dateEl.className = 'polaroid-date'; dateEl.textContent = formatDateTime(photo.date, photo.time);

    card.appendChild(imgWrap); card.appendChild(capEl); card.appendChild(dateEl);

    const openLb = () => openLightbox(lightboxData, i);
    card.addEventListener('click', openLb);
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') openLb(); });

    grid.appendChild(card);
  });

  observeFadeIn(grid.querySelectorAll('.fade-in'));
}

/* ============================================================
   RENDER: VIDEOS
   ============================================================ */
function renderVideos(videos) {
  const container = document.getElementById('videos-container');
  if (!container) return;

  videos.forEach((v, i) => {
    const card = document.createElement('div');
    card.className = 'video-card polaroid fade-in';
    card.style.transform = `rotate(${randomRotation(2)}deg)`;
    card.style.transitionDelay = `${i * 0.1}s`;

    const playerWrap = document.createElement('div');
    playerWrap.className = 'video-player-wrap';

    if (v.youtube) {
      playerWrap.innerHTML = `
        <div class="video-placeholder-icon" style="cursor:pointer" role="button" tabindex="0" aria-label="Play ${v.title}">
          <div class="video-play-btn">
            <svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="5,3 19,12 5,21" fill="var(--pink)"/></svg>
          </div>
          <span style="font-family:var(--font-script);font-size:.75rem;color:rgba(244,182,194,.6)">Tap to watch</span>
        </div>
        <div class="yt-iframe-wrap" id="yt-${i}">
          <iframe src="https://www.youtube-nocookie.com/embed/${v.youtube}?autoplay=1&playsinline=1"
            allow="autoplay;encrypted-media" allowfullscreen title="${v.title}"></iframe>
        </div>`;
      playerWrap.querySelector('[role=button]').addEventListener('click', () => {
        document.getElementById('yt-' + i).classList.add('loaded');
      });

    } else if (v.src) {
      const video = document.createElement('video');
      video.controls = true; video.playsInline = true; video.preload = 'metadata';
      video.src = v.src; if (v.poster) video.poster = v.poster;
      video.setAttribute('aria-label', v.title);
      video.onerror = () => {
        playerWrap.innerHTML = ''; playerWrap.appendChild(buildVideoPlaceholder(v.title));
      };
      playerWrap.appendChild(video);

    } else {
      playerWrap.appendChild(buildVideoPlaceholder(v.title || 'Video placeholder'));
    }

    const titleEl = document.createElement('div');
    titleEl.className = 'video-card-title';
    titleEl.innerHTML = `${v.title || 'Video'}<br><span class="video-card-date">${formatDateTime(v.date, v.time)}</span>`;

    card.appendChild(playerWrap); card.appendChild(titleEl);
    container.appendChild(card);
  });

  observeFadeIn(container.querySelectorAll('.fade-in'));
}

/* ============================================================
   RENDER: NOTES
   ============================================================ */
function renderNotes(notes) {
  const container = document.getElementById('notes-container');
  if (!container) return;

  notes.forEach((note, i) => {
    const card = document.createElement('div');
    card.className = `sticky-note ${note.color || 'pink'} fade-in`;
    card.style.transform = `rotate(${randomRotation(3.5)}deg)`;
    card.style.transitionDelay = `${i * 0.09}s`;

    if (note.type === 'checklist') {
      const items = (note.items || []).map(it => `<li class="checklist-item">${it}</li>`).join('');
      card.innerHTML = `
        <div class="note-title">${note.title || ''}</div>
        <ul style="padding:0">${items}</ul>
        <span class="sticky-date">${formatDateTime(note.date, note.time)}</span>
        <span class="sticky-heart" aria-hidden="true">\u2665</span>`;
    } else {
      card.innerHTML = `
        <p>${note.text || ''}</p>
        <span class="sticky-date">${formatDateTime(note.date, note.time)}</span>
        <span class="sticky-heart" aria-hidden="true">\u2665</span>`;
    }

    container.appendChild(card);
  });

  observeFadeIn(container.querySelectorAll('.fade-in'));
}

/* ============================================================
   RENDER: MESSAGES (For You)
   ============================================================ */
function renderMessages(messages) {
  const container = document.getElementById('messages-container');
  if (!container) return;

  messages.forEach((msg, i) => {
    const bubble = document.createElement('div');
    bubble.className = 'message-bubble fade-in';
    bubble.setAttribute('tabindex', '0');
    bubble.setAttribute('role', 'button');
    bubble.setAttribute('aria-label', 'Tap to reveal message ' + (i + 1));
    bubble.style.transitionDelay = `${i * 0.08}s`;
    bubble.innerHTML = `
      <p class="message-text blurred">${msg.text}</p>
      <span class="tap-hint">tap to reveal \u2661</span>
      <div class="message-footer">
        <span class="message-date">${formatDateTime(msg.date, msg.time)}</span>
        <span class="message-heart" aria-hidden="true">\u2665</span>
      </div>`;

    const reveal = () => {
      bubble.classList.add('revealed');
      bubble.querySelector('.message-text').classList.remove('blurred');
      const hint = bubble.querySelector('.tap-hint');
      if (hint) hint.remove();
      bubble.setAttribute('aria-label', 'Message ' + (i + 1));
    };
    bubble.addEventListener('click', reveal);
    bubble.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') reveal(); });

    container.appendChild(bubble);
  });

  observeFadeIn(container.querySelectorAll('.fade-in'));
}

/* ============================================================
   RENDER: SPECIAL MOMENTS
   ============================================================ */
function renderMoments(moments) {
  const container = document.getElementById('moments-container');
  if (!container) return;

  moments.forEach((m, i) => {
    const card = document.createElement('div');
    card.className = 'moment-card fade-in';
    card.style.transitionDelay = `${i * 0.1}s`;

    const photoDiv = document.createElement('div');
    photoDiv.className = 'moment-photo';

    if (m.photo) {
      const img = document.createElement('img');
      img.src = m.photo; img.alt = m.title || ''; img.loading = 'lazy'; img.decoding = 'async';
      img.style.cssText = 'width:100%;height:100%;object-fit:cover;';
      img.onerror = () => { photoDiv.innerHTML = buildPlaceholderIcon(); };
      photoDiv.appendChild(img);
    } else {
      photoDiv.innerHTML = buildPlaceholderIcon();
    }

    const body = document.createElement('div');
    body.className = 'moment-body';
    body.innerHTML = `
      <div class="moment-title">${m.title || ''}</div>
      <div class="moment-desc">${m.description || ''}</div>
      <div class="moment-date">${formatDateTime(m.date, m.time)}</div>`;

    card.appendChild(photoDiv); card.appendChild(body);
    container.appendChild(card);
  });

  observeFadeIn(container.querySelectorAll('.fade-in'));
}

function buildPlaceholderIcon() {
  return `<div class="placeholder-icon" style="color:rgba(244,182,194,.3)">
    <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor" aria-hidden="true">
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
      <circle cx="12" cy="13" r="4" fill="rgba(244,182,194,.35)"/>
    </svg>
  </div>`;
}

/* ============================================================
   RENDER: HISTORY TIMELINE
   ============================================================ */
function renderHistory(cfg, history) {
  const container = document.getElementById('history-container');
  if (!container) return;

  // Live counter at top of history section
  const counterEl = document.getElementById('history-counter');
  if (counterEl && cfg.startDate) {
    function updateHistoryCounter() {
      const e = getElapsed(cfg.startDate);
      counterEl.textContent =
        `${e.years}y ${e.months}m ${pad(e.days)}d ${pad(e.hours)}h ${pad(e.minutes)}m ${pad(e.seconds)}s together \u2661`;
    }
    updateHistoryCounter();
    setInterval(updateHistoryCounter, 1000);
  }

  const timeline = document.createElement('div');
  timeline.className = 'timeline';

  const lineDiv  = document.createElement('div'); lineDiv.className = 'timeline-line';
  const lineFill = document.createElement('div'); lineFill.className = 'timeline-line-fill';
  lineDiv.appendChild(lineFill);
  timeline.appendChild(lineDiv);

  history.forEach((item, i) => {
    const el = document.createElement('div');
    el.className = 'timeline-item fade-in';
    el.style.transitionDelay = `${i * 0.1}s`;
    el.innerHTML = `
      <div class="timeline-dot" aria-hidden="true">\u2665</div>
      <div class="timeline-title">${item.title}</div>
      <div class="timeline-desc">${item.description}</div>
      <div class="timeline-date">${formatDateTime(item.date, item.time)}</div>`;
    timeline.appendChild(el);
  });

  container.appendChild(timeline);
  observeFadeIn(container.querySelectorAll('.fade-in'));

  // Animate the timeline line as it scrolls into view
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        lineFill.classList.add('animating');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  observer.observe(timeline);
}

/* ============================================================
   RENDER: WEDDING GALLERY
   ============================================================ */
function renderWedding(wedding) {
  const container = document.getElementById('wedding-container');
  if (!container) return;

  const lightboxData = wedding.map(w => ({ src: w.src, caption: w.caption, date: w.date, time: w.time }));

  wedding.forEach((item, i) => {
    const card = document.createElement('div');
    card.className = 'wedding-card fade-in';
    card.style.transform = `rotate(${randomRotation(2.5)}deg)`;
    card.style.transitionDelay = `${(i % 4) * 0.08}s`;
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', item.caption || 'Wedding photo ' + (i + 1));

    const imgWrap = document.createElement('div');
    imgWrap.className = 'wedding-card-img';

    if (item.src) {
      const img = document.createElement('img');
      img.src = item.src; img.alt = item.caption || ''; img.loading = 'lazy'; img.decoding = 'async';
      img.style.cssText = 'width:100%;height:100%;object-fit:cover;';
      img.onerror = () => { imgWrap.innerHTML = buildWeddingPlaceholder(item.caption).innerHTML; };
      imgWrap.appendChild(img);
    } else {
      imgWrap.innerHTML = buildWeddingPlaceholder(item.caption || 'Photo placeholder').innerHTML;
    }

    const badge = document.createElement('span');
    badge.className = 'ai-badge'; badge.textContent = '\u2728 AI created';
    imgWrap.appendChild(badge);

    const capDiv = document.createElement('div');
    capDiv.className = 'wedding-caption';
    capDiv.innerHTML = `${item.caption || ''}<br><span class="wedding-date">${formatDateTime(item.date, item.time)}</span>`;

    card.appendChild(imgWrap); card.appendChild(capDiv);

    const openLb = () => openLightbox(lightboxData, i);
    card.addEventListener('click', openLb);
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') openLb(); });

    container.appendChild(card);
  });

  observeFadeIn(container.querySelectorAll('.fade-in'));
}
