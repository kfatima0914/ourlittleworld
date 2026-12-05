/* ============================================================
   js/utils.js  — Our Little World
   Date formatting · Placeholder helpers · Rotation
   ============================================================ */

'use strict';

/**
 * Format a date string and time string into a friendly label.
 * Input:  date = "12 March 2024", time = "09:30 PM"
 * Output: "12 March 2024 · 9:30 PM"
 */
function formatDateTime(date, time) {
  if (!date) return '';
  const t = time ? ' \u00B7 ' + time : '';
  return date + t;
}

/**
 * Returns a random CSS rotation value between -deg and +deg (degrees).
 * Used for scrapbook tilt effects.
 */
function randomRotation(maxDeg = 4) {
  const sign = Math.random() > 0.5 ? 1 : -1;
  return sign * (Math.random() * maxDeg).toFixed(2);
}

/**
 * Apply a random tilt to an element using inline style.
 */
function applyTilt(el, maxDeg = 4) {
  el.style.transform = `rotate(${randomRotation(maxDeg)}deg)`;
}

/**
 * Build a CSS/SVG placeholder element for a photo slot.
 * Returns a <div> element that looks like a camera placeholder.
 */
function buildPhotoPlaceholder(label = 'Photo placeholder') {
  const wrap = document.createElement('div');
  wrap.className = 'polaroid-img';
  wrap.setAttribute('aria-label', label);
  wrap.innerHTML = `
    <div class="placeholder-icon">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
        <circle cx="12" cy="13" r="4"/>
      </svg>
      <span>${label}</span>
    </div>`;
  return wrap;
}

/**
 * Build a placeholder element for a video slot.
 */
function buildVideoPlaceholder(label = 'Video placeholder') {
  const wrap = document.createElement('div');
  wrap.className = 'video-player-wrap';
  wrap.setAttribute('aria-label', label);
  wrap.innerHTML = `
    <div class="video-placeholder-icon">
      <div class="video-play-btn">
        <svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="5,3 19,12 5,21"/></svg>
      </div>
      <span style="font-family:var(--font-script);font-size:.7rem;color:rgba(244,182,194,.45)">${label}</span>
    </div>`;
  return wrap;
}

/**
 * Build a placeholder element for a wedding / full photo slot.
 * Uses a slightly more romantic gradient.
 */
function buildWeddingPlaceholder(label = 'Photo placeholder') {
  const wrap = document.createElement('div');
  wrap.className = 'wedding-card-img';
  wrap.setAttribute('aria-label', label);
  wrap.innerHTML = `
    <div class="placeholder-icon">
      <svg viewBox="0 0 24 24" style="width:36px;height:36px;fill:rgba(212,169,106,0.4)" aria-hidden="true">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
      </svg>
      <span style="font-family:var(--font-script);font-size:.7rem;color:rgba(212,169,106,.5)">${label}</span>
    </div>`;
  return wrap;
}

/**
 * Create an <img> element that falls back to a placeholder on error.
 * If src is empty, immediately shows placeholder.
 */
function buildImage(src, alt, placeholderFn) {
  if (!src) return placeholderFn(alt);

  const img = document.createElement('img');
  img.src = src;
  img.alt = alt || '';
  img.loading = 'lazy';
  img.decoding = 'async';
  img.style.cssText = 'width:100%;height:100%;object-fit:cover;display:block;';

  const wrap = document.createElement('div');
  wrap.className = 'polaroid-img';

  img.onerror = () => {
    wrap.innerHTML = '';
    wrap.appendChild(placeholderFn(alt).querySelector('.placeholder-icon') || placeholderFn(alt));
  };
  wrap.appendChild(img);
  return wrap;
}

/**
 * Compute time elapsed between startDate and now.
 * Returns { years, months, days, hours, minutes, seconds }
 */
function getElapsed(startDate) {
  const now  = new Date();
  let years  = now.getFullYear()  - startDate.getFullYear();
  let months = now.getMonth()     - startDate.getMonth();
  let days   = now.getDate()      - startDate.getDate();
  let hours  = now.getHours()     - startDate.getHours();
  let mins   = now.getMinutes()   - startDate.getMinutes();
  let secs   = now.getSeconds()   - startDate.getSeconds();

  if (secs   < 0) { secs   += 60; mins--; }
  if (mins   < 0) { mins   += 60; hours--; }
  if (hours  < 0) { hours  += 24; days--; }
  if (days   < 0) {
    const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
    days += prevMonth.getDate();
    months--;
  }
  if (months < 0) { months += 12; years--; }

  return { years, months, days, hours, minutes: mins, seconds: secs };
}

/**
 * Compute days remaining to a future date.
 * Returns null if date is in the past or null.
 */
function getDaysUntil(targetDate) {
  if (!targetDate) return null;
  const now  = new Date();
  const diff = targetDate - now;
  if (diff <= 0) return null;
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

/**
 * Pad a number with leading zero.
 */
function pad(n) { return String(n).padStart(2, '0'); }

/**
 * Register an IntersectionObserver for fade-in-on-scroll.
 * Adds .visible class when element enters viewport.
 */
function observeFadeIn(els) {
  if (typeof IntersectionObserver === 'undefined') {
    els.forEach(el => el.classList.add('visible'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => observer.observe(el));
}
