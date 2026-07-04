/* ============================================================
   script.js — Cacao Personal Website
   ============================================================ */

// ── Introduction: bilingual text content ──────────────────────
const EN_TEXT = `Thank you for visiting my website. I'm Cacao. I work as an AI consultant for disaster mitigation. In parallel with that, I'm developing personal projects in my free time outside of work on weekdays and on weekends. I became interested in jobs that utilize IT and AI technologies during my student days, and I've been continuously improving myself ever since. In graduate school, I researched RAG, and at a national research institute, I implemented AI chatbots and open-source image recognition using LLM. In the future, I aim to be active in the field of generative AI, and I want to continue growing through my main job and self-improvement.`;

const JA_TEXT = `WEBサイトをご覧いただきありがとうございます。カカオです。現在はAIコンサルタントとして、仕事をしています。それと並行し、平日の業務外や休日の時間を使って個人開発しております。学生時代にITやAIの技術を活用する仕事に興味を持ち、そこから日々自己研鑽を重ねてきました。大学院ではRAGの研究や、国立研究所にて、AIチャットボットや、LLMを活用した画像判定OSSを実装していました。今後は生成AIの領域で活躍することを目指し、本業や自己研鑽を通じて成長し続けたいと考えています。`;

// ── Introduction: language toggle ─────────────────────────────
function initIntroToggle() {
  const introText   = document.getElementById('intro-text');
  const translateBtn = document.getElementById('translate-btn');
  if (!introText || !translateBtn) return;

  let isJapanese = false;

  translateBtn.addEventListener('click', () => {
    introText.classList.add('fade-out');

    setTimeout(() => {
      isJapanese = !isJapanese;
      introText.textContent = isJapanese ? JA_TEXT : EN_TEXT;

      // Update button label text node (skip pure-whitespace nodes, preserve the SVG icon)
      const textNode = [...translateBtn.childNodes].find(
        n => n.nodeType === Node.TEXT_NODE && n.textContent.trim().length > 0
      );
      if (textNode) {
        textNode.textContent = isJapanese ? ' Translate into English' : ' Translate into Japanese';
      }

      introText.classList.remove('fade-out');
    }, 300);
  });
}

// ── Fix translate button text node after render ────────────────
function patchTranslateButtonLabel() {
  const btn = document.getElementById('translate-btn');
  if (!btn) return;
  const svg = btn.querySelector('svg');
  if (svg && !btn.lastChild.textContent.trim()) {
    btn.appendChild(document.createTextNode(' Translate into Japanese'));
  }
}

// ── Hamburger menu (mobile nav) ───────────────────────────────
function initHamburgerMenu() {
  const hamburger = document.getElementById('nav-hamburger');
  const nav       = document.getElementById('nav');
  const navLinks  = nav ? nav.querySelector('.nav__links') : null;
  if (!hamburger || !nav || !navLinks) return;

  hamburger.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('nav-open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  // Close the dropdown after a link is tapped (navigation itself is handled by initFullpage)
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('nav-open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768) {
      nav.classList.remove('nav-open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });
}

// ── Full-page fade transitions ────────────────────────────────
// Sections are stacked full-screen panels. Moving between them does NOT scroll
// the page vertically: instead the current panel fades to white (via the curtain,
// which also shows only the next section's title), then the next panel emerges.
function initFullpage() {
  const panels       = [...document.querySelectorAll('.section')];
  const curtain      = document.getElementById('curtain');
  const curtainTitle = document.getElementById('curtain-title');
  const nav          = document.getElementById('nav');
  const navLinks     = [...document.querySelectorAll('.nav__links a[data-section]')];
  if (panels.length < 2 || !curtain || !curtainTitle) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Curtain timing (ms): fade-to-white → swap underneath → hold title → reveal next.
  const WHITEN_MS = 560;   // current screen has faded to white; safe to swap
  const HOLD_MS   = 1700;  // how long the title screen stays before revealing
  const UNLOCK_MS = 2300;  // input re-enabled after the reveal fade completes

  // The user must accumulate this much scroll before the screen switches,
  // so a single flick no longer advances — it takes a bit more scrolling.
  const WHEEL_THRESHOLD = 450;  // accumulated |deltaY|
  const ACCUM_DECAY_MS  = 400;  // pause longer than this and the accumulator resets
  const TOUCH_THRESHOLD = 110;  // swipe distance (px) needed to advance

  let index     = 0;
  let animating = false;

  function setActive(i) {
    panels.forEach((p, idx) => {
      const on = idx === i;
      p.classList.toggle('section--active', on);
      p.classList.toggle('visible', on);   // re-triggers the .reveal rise-in animation
      if (on) p.scrollTop = 0;
    });
    if (nav) nav.classList.toggle('nav--hidden', i === 0);   // hidden only on the hero
    const id = panels[i].id;
    navLinks.forEach(l => l.classList.toggle('active', l.dataset.section === id));
  }

  function go(next) {
    if (animating || next < 0 || next >= panels.length || next === index) return;
    animating = true;

    if (reduceMotion) {
      setActive(next);
      index = next;
      animating = false;
      return;
    }

    curtainTitle.textContent = panels[next].dataset.title || '';
    curtain.classList.add('curtain--active');          // current screen gradually turns white

    setTimeout(() => {                                 // swap panels while fully white
      setActive(next);
      index = next;
    }, WHITEN_MS);

    setTimeout(() => {                                 // reveal — next screen emerges
      curtain.classList.remove('curtain--active');
    }, HOLD_MS);

    setTimeout(() => { animating = false; }, UNLOCK_MS);
  }

  // Does the active panel still have room to scroll internally in this direction?
  function canScrollWithin(el, dir) {
    if (el.scrollHeight <= el.clientHeight + 1) return false;
    return dir > 0
      ? el.scrollTop + el.clientHeight < el.scrollHeight - 1
      : el.scrollTop > 1;
  }

  // Mouse wheel / trackpad — accumulate scroll and only switch past a threshold
  let wheelAccum = 0;
  let accumTimer = null;
  window.addEventListener('wheel', (e) => {
    const dir = e.deltaY > 0 ? 1 : -1;
    if (canScrollWithin(panels[index], dir)) { wheelAccum = 0; return; }  // let tall content scroll natively
    e.preventDefault();
    if (animating) { wheelAccum = 0; return; }

    // Reset when the scroll direction flips
    if (wheelAccum !== 0 && Math.sign(e.deltaY) !== Math.sign(wheelAccum)) wheelAccum = 0;
    wheelAccum += e.deltaY;

    // Decay: if the user stops scrolling, the built-up amount fades away
    clearTimeout(accumTimer);
    accumTimer = setTimeout(() => { wheelAccum = 0; }, ACCUM_DECAY_MS);

    if (Math.abs(wheelAccum) >= WHEEL_THRESHOLD) {
      const d = wheelAccum > 0 ? 1 : -1;
      wheelAccum = 0;
      go(index + d);
    }
  }, { passive: false });

  // Keyboard
  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'PageDown') { e.preventDefault(); go(index + 1); }
    else if (e.key === 'ArrowUp' || e.key === 'PageUp') { e.preventDefault(); go(index - 1); }
  });

  // Touch (swipe up = next, swipe down = previous)
  let touchY = null;
  window.addEventListener('touchstart', (e) => { touchY = e.touches[0].clientY; }, { passive: true });
  window.addEventListener('touchmove', (e) => {
    if (touchY === null) return;
    const dy  = touchY - e.touches[0].clientY;
    const dir = dy > 0 ? 1 : -1;
    if (canScrollWithin(panels[index], dir)) return;   // allow native scroll of tall content
    if (Math.abs(dy) < TOUCH_THRESHOLD) return;
    e.preventDefault();
    touchY = null;
    if (!animating) go(index + dir);
  }, { passive: false });
  window.addEventListener('touchend', () => { touchY = null; }, { passive: true });

  // Nav links + logo jump directly to a section (still via the white transition)
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = panels.findIndex(p => p.id === link.dataset.section);
      if (target >= 0) go(target);
    });
  });
  const logo = document.querySelector('.nav__logo');
  if (logo) logo.addEventListener('click', (e) => { e.preventDefault(); go(0); });

  setActive(0);
}

// ── Boot ──────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  patchTranslateButtonLabel();
  initIntroToggle();
  initHamburgerMenu();
  initFullpage();
});
