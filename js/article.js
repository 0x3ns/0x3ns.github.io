/**
 * Shared interactions for unified write-up pages under /posts/*.html
 * - Theme toggle (persisted with the same 0x3ns_theme key as index.html)
 * - Reading progress bar
 * - Active TOC link tracking via IntersectionObserver
 * - Copy buttons for code blocks
 * - Minimal click-to-zoom image lightbox
 */

const THEME_KEY = '0x3ns_theme';
const LANG_KEY = '0x3ns_lang';

const ARTICLE_UI = {
  en: {
    backToProjects: 'Back to projects',
    navProjects: 'Projects',
    navFocus: 'Focus',
    navContact: 'Contact',
    contents: 'Contents',
    copy: 'Copy',
    copied: 'Copied',
    backTop: 'Back to top',
    allProjects: 'All projects & labs',
    toLight: 'Switch to light theme',
    toDark: 'Switch to dark theme',
  },
  pt: {
    backToProjects: 'Voltar aos projetos',
    navProjects: 'Projetos',
    navFocus: 'Foco',
    navContact: 'Contato',
    contents: 'Sumário',
    copy: 'Copiar',
    copied: 'Copiado',
    backTop: 'Voltar ao topo',
    allProjects: 'Todos os projetos & labs',
    toLight: 'Alternar para tema claro',
    toDark: 'Alternar para tema escuro',
  },
};

function getLang() {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'pt' || saved === 'en') return saved;
  } catch (_) {}
  return 'en';
}

function getTheme() {
  const attr = document.documentElement.getAttribute('data-theme');
  return attr === 'light' ? 'light' : 'dark';
}

let currentLang = getLang();
let currentTheme = getTheme();

const themeBtn = document.getElementById('theme-toggle');
const langBtns = Array.from(document.querySelectorAll('.lang-btn'));
const progressBar = document.getElementById('reading-progress-bar');

function updateThemeUI(theme, persist = true) {
  currentTheme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  if (persist) {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (_) {}
  }
  if (themeBtn) {
    const label = theme === 'dark' ? ARTICLE_UI[currentLang].toLight : ARTICLE_UI[currentLang].toDark;
    themeBtn.setAttribute('aria-label', label);
    themeBtn.title = label;
  }
}

function updateLangChrome(lang, persist = true) {
  currentLang = lang;
  if (persist) {
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch (_) {}
  }
  langBtns.forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
  });
  document.querySelectorAll('[data-ui]').forEach((el) => {
    const key = el.getAttribute('data-ui');
    if (ARTICLE_UI[lang][key]) {
      el.textContent = ARTICLE_UI[lang][key];
    }
  });
  updateThemeUI(currentTheme, false);
}

function initReadingProgress() {
  if (!progressBar) return;
  const update = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    progressBar.style.width = `${pct.toFixed(1)}%`;
  };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  update();
}

function initTocObserver() {
  const tocLinks = Array.from(document.querySelectorAll('.article-toc a[href^="#"]'));
  if (!tocLinks.length) return;

  const map = new Map();
  tocLinks.forEach((link) => {
    const id = link.getAttribute('href').slice(1);
    const heading = document.getElementById(id);
    if (heading) map.set(heading, link);
  });

  const setActive = (activeLink) => {
    tocLinks.forEach((l) => l.classList.toggle('is-active', l === activeLink));
  };

  setActive(tocLinks[0]);

  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible.length > 0) {
        const link = map.get(visible[0].target);
        if (link) setActive(link);
      }
    },
    {
      rootMargin: '-80px 0px -68% 0px',
      threshold: 0,
    }
  );

  map.forEach((_, heading) => observer.observe(heading));
}

function initCopyButtons() {
  document.querySelectorAll('.code-copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const block = btn.closest('.code-block');
      const code = block?.querySelector('pre code')?.textContent || '';
      if (!code) return;
      try {
        await navigator.clipboard.writeText(code);
        btn.textContent = ARTICLE_UI[currentLang].copied;
        window.setTimeout(() => {
          btn.textContent = ARTICLE_UI[currentLang].copy;
        }, 1600);
      } catch (_) {}
    });
  });
}

function initLightbox() {
  const figures = Array.from(document.querySelectorAll('.prose figure img'));
  if (!figures.length) return;

  const overlay = document.createElement('div');
  overlay.className = 'lightbox';
  overlay.hidden = true;
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');

  const zoomImg = document.createElement('img');
  const captionEl = document.createElement('div');
  captionEl.className = 'lightbox-caption';

  overlay.appendChild(zoomImg);
  overlay.appendChild(captionEl);
  document.body.appendChild(overlay);

  const close = () => {
    overlay.hidden = true;
    document.body.classList.remove('drawer-open');
  };

  figures.forEach((img) => {
    img.addEventListener('click', () => {
      zoomImg.src = img.currentSrc || img.src;
      zoomImg.alt = img.alt;
      const figCaption = img.closest('figure')?.querySelector('figcaption')?.textContent || img.alt;
      captionEl.textContent = figCaption;
      overlay.hidden = false;
      document.body.classList.add('drawer-open');
    });
  });

  overlay.addEventListener('click', close);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !overlay.hidden) close();
  });
}

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    updateThemeUI(currentTheme === 'dark' ? 'light' : 'dark');
  });
}

langBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    if (btn.dataset.lang !== currentLang) {
      updateLangChrome(btn.dataset.lang);
    }
  });
});

function initBackToTop() {
  document.querySelectorAll('a[href="#top"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
      if (window.location.hash) {
        history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
      }
    });
  });
}

updateLangChrome(currentLang, false);
initReadingProgress();
initTocObserver();
initCopyButtons();
initLightbox();
initBackToTop();
