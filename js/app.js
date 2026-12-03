import { PROFILE } from './data/profile.js';
import { PROJECTS } from './data/projects.js';
import { I18N } from './data/i18n.js';

const STORAGE_KEYS = {
  theme: '0x3ns_theme',
  lang: '0x3ns_lang',
};

const state = {
  lang: getInitialLang(),
  theme: getInitialTheme(),
  filter: 'all',
  query: '',
  activeProjectId: null,
  lastFocusedElement: null,
};

const els = {
  langButtons: Array.from(document.querySelectorAll('.lang-btn')),
  themeToggle: document.getElementById('theme-toggle'),
  navGithub: document.getElementById('nav-github-link'),
  heroGithub: document.getElementById('hero-github-link'),
  footerGithub: document.getElementById('footer-github-link'),
  heroTracks: document.getElementById('hero-tracks'),
  filterButtons: Array.from(document.querySelectorAll('.filter-btn')),
  searchInput: document.getElementById('project-search'),
  projectCount: document.getElementById('project-count'),
  projectList: document.getElementById('project-list'),
  focusGrid: document.getElementById('focus-grid'),
  contactGrid: document.getElementById('contact-grid'),
  drawerBackdrop: document.getElementById('drawer-backdrop'),
  drawer: document.getElementById('project-drawer'),
  drawerClose: document.getElementById('drawer-close'),
  drawerCode: document.getElementById('drawer-code'),
  drawerStatus: document.getElementById('drawer-status'),
  drawerBody: document.getElementById('drawer-body'),
  drawerFooter: document.getElementById('drawer-footer'),
};

function getInitialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.lang);
    if (saved === 'en' || saved === 'pt') return saved;
  } catch (_) {}
  return 'en';
}

function getInitialTheme() {
  const attr = document.documentElement.getAttribute('data-theme');
  if (attr === 'light' || attr === 'dark') return attr;
  return 'dark';
}

function getTranslation(key) {
  const parts = key.split('.');
  let current = I18N[state.lang];
  for (const part of parts) {
    if (current && Object.prototype.hasOwnProperty.call(current, part)) {
      current = current[part];
    } else {
      return key;
    }
  }
  return current;
}

function createEl(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function applyProfileStaticLinks() {
  if (PROFILE.links.github) {
    if (els.navGithub) els.navGithub.href = PROFILE.links.github;
    if (els.heroGithub) els.heroGithub.href = PROFILE.links.github;
    if (els.footerGithub) els.footerGithub.href = PROFILE.links.github;
  }
}

function applyTheme(theme, persist = true) {
  state.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch (_) {}
  }
  updateThemeButtonLabel();
}

function updateThemeButtonLabel() {
  const label =
    state.theme === 'dark'
      ? getTranslation('controls.switchThemeToLight')
      : getTranslation('controls.switchThemeToDark');
  els.themeToggle.setAttribute('aria-label', label);
  els.themeToggle.title = label;
}

function applyLanguage(lang, persist = true) {
  state.lang = lang;
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEYS.lang, lang);
    } catch (_) {}
  }

  document.title = getTranslation('metaTitle');
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute('content', getTranslation('metaDescription'));
  }

  els.langButtons.forEach((btn) => {
    const isActive = btn.dataset.lang === lang;
    btn.setAttribute('aria-pressed', String(isActive));
  });

  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.getAttribute('data-i18n');
    const value = getTranslation(key);
    if (typeof value === 'string') {
      node.textContent = value;
    }
  });

  els.searchInput.placeholder = getTranslation('projects.searchPlaceholder');
  els.drawerClose.setAttribute('aria-label', getTranslation('drawer.close'));
  updateThemeButtonLabel();

  renderHeroTracks();
  renderProjects();
  renderFocusGrid();
  renderContactGrid();

  if (state.activeProjectId) {
    const activeProject = PROJECTS.find((p) => p.id === state.activeProjectId);
    if (activeProject) {
      renderDrawerContent(activeProject);
    }
  }
}

function renderHeroTracks() {
  els.heroTracks.replaceChildren();
  PROFILE.heroPillars.forEach((pillar) => {
    els.heroTracks.appendChild(createEl('li', '', pillar));
  });
}

function getFilteredProjects() {
  const q = state.query.trim().toLowerCase();
  return PROJECTS.filter((project) => {
    const matchesDomain =
      state.filter === 'all' || project.domains.includes(state.filter);
    if (!matchesDomain) return false;

    if (!q) return true;
    const haystack = [
      project.code,
      project.source,
      project.date,
      project.title.en,
      project.title.pt,
      project.summary.en,
      project.summary.pt,
      project.overview.en,
      project.overview.pt,
      ...project.domains,
      ...project.tools,
      ...project.mitre,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(q);
  });
}

function formatDomainLabel(domain) {
  return getTranslation(`projects.filters.${domain}`) || domain;
}

function renderProjects() {
  const filtered = getFilteredProjects();
  const noun =
    filtered.length === 1
      ? getTranslation('projects.entriesSingular')
      : getTranslation('projects.entriesPlural');
  els.projectCount.textContent = `${String(filtered.length).padStart(2, '0')} ${noun}`;

  els.projectList.replaceChildren();

  if (filtered.length === 0) {
    const empty = createEl('div', 'empty-state');
    empty.appendChild(createEl('h3', '', getTranslation('projects.emptyTitle')));
    empty.appendChild(createEl('p', '', getTranslation('projects.emptyBody')));

    const resetBtn = createEl(
      'button',
      'btn btn-secondary',
      getTranslation('projects.resetFilters')
    );
    resetBtn.type = 'button';
    resetBtn.addEventListener('click', () => {
      state.filter = 'all';
      state.query = '';
      els.searchInput.value = '';
      syncFilterButtons();
      renderProjects();
    });
    empty.appendChild(resetBtn);
    els.projectList.appendChild(empty);
    return;
  }

  filtered.forEach((project) => {
    const row = createEl('button', 'project-row');
    row.type = 'button';
    row.setAttribute('role', 'listitem');
    row.dataset.projectId = project.id;

    // Column 1: Index
    row.appendChild(createEl('span', 'row-id', project.code));

    // Column 2: Title, Status & Summary
    const main = createEl('span', 'row-main');
    const titleLine = createEl('span', 'row-title-line');
    titleLine.appendChild(createEl('span', 'row-title', project.title[state.lang]));

    const statusPill = createEl(
      'span',
      `status-pill status-pill--${project.status}`,
      getTranslation(`projects.status.${project.status}`)
    );
    titleLine.appendChild(statusPill);
    main.appendChild(titleLine);
    main.appendChild(createEl('span', 'row-summary', project.summary[state.lang]));
    row.appendChild(main);

    // Column 3: Domains & Top Tools
    const tags = createEl('span', 'row-tags');
    project.domains.forEach((domain) => {
      tags.appendChild(createEl('span', 'tag tag--domain', formatDomainLabel(domain)));
    });
    project.tools.slice(0, 3).forEach((tool) => {
      tags.appendChild(createEl('span', 'tag', tool));
    });
    row.appendChild(tags);

    // Column 4: Source, Date & Arrow
    const meta = createEl('span', 'row-meta');
    const metaTop = createEl('span');
    metaTop.appendChild(createEl('div', 'row-source', project.source));
    metaTop.appendChild(createEl('div', '', project.date));
    meta.appendChild(metaTop);
    meta.appendChild(createEl('span', 'row-arrow', '\u2192'));
    row.appendChild(meta);

    row.addEventListener('click', () => openDrawer(project.id, row));
    els.projectList.appendChild(row);
  });
}

function renderFocusGrid() {
  els.focusGrid.replaceChildren();

  PROFILE.focusColumns.forEach((col) => {
    const card = createEl('article', 'focus-col');

    const head = createEl('div', 'focus-col-head');
    head.appendChild(createEl('span', 'focus-col-index', col.index));
    head.appendChild(createEl('h3', '', col.title[state.lang]));
    card.appendChild(head);

    card.appendChild(createEl('p', 'focus-col-summary', col.summary[state.lang]));

    const ul = createEl('ul', 'focus-items');
    col.items.forEach((item) => {
      ul.appendChild(createEl('li', '', item));
    });
    card.appendChild(ul);

    els.focusGrid.appendChild(card);
  });
}

function renderContactGrid() {
  els.contactGrid.replaceChildren();

  const channels = [];
  if (PROFILE.links.github) {
    channels.push({
      label: 'GitHub',
      value: PROFILE.links.github.replace(/^https?:\/\//, ''),
      desc: getTranslation('contact.githubDesc'),
      href: PROFILE.links.github,
      external: true,
    });
  }
  if (PROFILE.links.linkedin) {
    channels.push({
      label: 'LinkedIn',
      value: PROFILE.links.linkedin.replace(/^https?:\/\//, '').replace(/\/$/, ''),
      desc: getTranslation('contact.linkedinDesc'),
      href: PROFILE.links.linkedin,
      external: true,
    });
  }
  if (PROFILE.links.email) {
    channels.push({
      label: 'Email',
      value: PROFILE.links.email,
      desc: getTranslation('contact.emailDesc'),
      href: `mailto:${PROFILE.links.email}`,
      external: false,
      isEmail: true,
    });
  }
  channels.push({
    label: getTranslation('contact.availabilityLabel'),
    value: getTranslation('contact.availabilityTitle'),
    desc: getTranslation('contact.availabilityDesc'),
    isStatic: true,
  });

  channels.forEach((channel) => {
    if (channel.isStatic) {
      const card = createEl('div', 'contact-card contact-card--static');
      const top = createEl('div', 'contact-card-top');
      top.appendChild(createEl('span', 'contact-label', channel.label));
      top.appendChild(createEl('span', 'eyebrow-dot'));
      card.appendChild(top);

      const bottom = createEl('div');
      bottom.appendChild(createEl('div', 'contact-value', channel.value));
      bottom.appendChild(createEl('p', 'contact-desc', channel.desc));
      card.appendChild(bottom);

      els.contactGrid.appendChild(card);
      return;
    }

    if (channel.isEmail) {
      const card = createEl('div', 'contact-card contact-card--email');
      const top = createEl('div', 'contact-card-top');
      top.appendChild(createEl('span', 'contact-label', channel.label));

      const copyBtn = createEl(
        'button',
        'copy-inline-btn',
        getTranslation('contact.copyEmail')
      );
      copyBtn.type = 'button';
      copyBtn.addEventListener('click', () => {
        copyText(channel.value).then((ok) => {
          if (!ok) return;
          copyBtn.textContent = getTranslation('contact.emailCopied');
          window.setTimeout(() => {
            copyBtn.textContent = getTranslation('contact.copyEmail');
          }, 1800);
        });
      });
      top.appendChild(copyBtn);
      card.appendChild(top);

      const bottom = createEl('div');
      const mailLink = createEl('a', 'contact-value', channel.value);
      mailLink.href = channel.href;
      bottom.appendChild(mailLink);
      bottom.appendChild(createEl('p', 'contact-desc', channel.desc));
      card.appendChild(bottom);

      els.contactGrid.appendChild(card);
      return;
    }

    const link = createEl('a', 'contact-card');
    link.href = channel.href;
    if (channel.external) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }

    const top = createEl('div', 'contact-card-top');
    top.appendChild(createEl('span', 'contact-label', channel.label));
    top.appendChild(createEl('span', 'contact-arrow', '\u2197'));
    link.appendChild(top);

    const bottom = createEl('div');
    bottom.appendChild(createEl('div', 'contact-value', channel.value));
    bottom.appendChild(createEl('p', 'contact-desc', channel.desc));
    link.appendChild(bottom);

    els.contactGrid.appendChild(link);
  });
}

function renderDrawerContent(project) {
  els.drawerCode.textContent = `ENTRY // ${project.code}`;
  els.drawerStatus.className = `status-pill status-pill--${project.status}`;
  els.drawerStatus.textContent = getTranslation(`projects.status.${project.status}`);

  els.drawerBody.replaceChildren();

  // Title
  const title = createEl('h2', 'drawer-title', project.title[state.lang]);
  title.id = 'drawer-title';
  els.drawerBody.appendChild(title);

  // Meta grid
  const metaGrid = createEl('div', 'drawer-meta-grid');
  const metaCells = [
    { label: getTranslation('drawer.source'), value: project.source },
    { label: getTranslation('drawer.date'), value: project.date },
    { label: getTranslation('drawer.scope'), value: project.effort[state.lang] },
    {
      label: getTranslation('drawer.status'),
      value: getTranslation(`projects.status.${project.status}`),
    },
  ];
  metaCells.forEach((item) => {
    const cell = createEl('div', 'drawer-meta-cell');
    cell.appendChild(createEl('span', 'drawer-meta-label', item.label));
    cell.appendChild(createEl('span', 'drawer-meta-value', item.value));
    metaGrid.appendChild(cell);
  });
  els.drawerBody.appendChild(metaGrid);

  // Overview
  const overviewBlock = createEl('section');
  overviewBlock.appendChild(
    createEl('h3', 'drawer-block-label', getTranslation('drawer.overview'))
  );
  overviewBlock.appendChild(
    createEl('p', 'drawer-prose', project.overview[state.lang])
  );
  els.drawerBody.appendChild(overviewBlock);

  // SOC Relevance Callout
  const socBlock = createEl('section', 'soc-callout');
  socBlock.appendChild(
    createEl('h3', 'drawer-block-label', getTranslation('drawer.socRelevance'))
  );
  socBlock.appendChild(
    createEl('p', 'drawer-prose', project.socRelevance[state.lang])
  );
  els.drawerBody.appendChild(socBlock);

  // Key Takeaways
  const takeawayBlock = createEl('section');
  takeawayBlock.appendChild(
    createEl('h3', 'drawer-block-label', getTranslation('drawer.takeaways'))
  );
  const takeawayList = createEl('ul', 'takeaway-list');
  project.takeaways[state.lang].forEach((point) => {
    takeawayList.appendChild(createEl('li', '', point));
  });
  takeawayBlock.appendChild(takeawayList);
  els.drawerBody.appendChild(takeawayBlock);

  // Tools & Artifacts
  const toolsBlock = createEl('section');
  toolsBlock.appendChild(
    createEl('h3', 'drawer-block-label', getTranslation('drawer.tools'))
  );
  const tagWrap = createEl('div', 'drawer-tags');
  project.domains.forEach((domain) => {
    tagWrap.appendChild(createEl('span', 'tag tag--domain', formatDomainLabel(domain)));
  });
  project.tools.forEach((tool) => {
    tagWrap.appendChild(createEl('span', 'tag', tool));
  });
  toolsBlock.appendChild(tagWrap);
  els.drawerBody.appendChild(toolsBlock);

  // MITRE ATT&CK Mapping
  if (project.mitre && project.mitre.length > 0) {
    const mitreBlock = createEl('section');
    mitreBlock.appendChild(
      createEl('h3', 'drawer-block-label', getTranslation('drawer.mitre'))
    );
    const mitreList = createEl('ul', 'mitre-list');
    project.mitre.forEach((technique) => {
      mitreList.appendChild(createEl('li', '', technique));
    });
    mitreBlock.appendChild(mitreList);
    els.drawerBody.appendChild(mitreBlock);
  }

  // Footer Actions
  els.drawerFooter.replaceChildren();
  const actions = createEl('div', 'drawer-actions');

  if (project.links.writeup) {
    const isExternal = /^https?:\/\//i.test(project.links.writeup);
    const writeupLink = createEl('a', 'btn btn-primary');
    writeupLink.href = project.links.writeup;
    if (isExternal) {
      writeupLink.target = '_blank';
      writeupLink.rel = 'noopener noreferrer';
    }
    writeupLink.appendChild(createEl('span', '', getTranslation('drawer.readWriteup')));
    writeupLink.appendChild(createEl('span', '', isExternal ? '\u2197' : '\u2192'));
    actions.appendChild(writeupLink);
  }

  if (project.links.repo) {
    const repoLink = createEl('a', 'btn btn-secondary');
    repoLink.href = project.links.repo;
    repoLink.target = '_blank';
    repoLink.rel = 'noopener noreferrer';
    repoLink.appendChild(createEl('span', '', getTranslation('drawer.viewRepo')));
    repoLink.appendChild(createEl('span', '', '\u2197'));
    actions.appendChild(repoLink);
  }

  if (!project.links.writeup && !project.links.repo) {
    actions.appendChild(
      createEl('p', 'drawer-note', getTranslation('drawer.inProgressNote'))
    );
  }

  els.drawerFooter.appendChild(actions);

  const copyLinkBtn = createEl(
    'button',
    'btn btn-secondary',
    getTranslation('drawer.copyLink')
  );
  copyLinkBtn.type = 'button';
  copyLinkBtn.addEventListener('click', () => {
    const url = `${window.location.origin}${window.location.pathname}#project/${project.id}`;
    copyText(url).then((ok) => {
      if (!ok) return;
      copyLinkBtn.textContent = getTranslation('drawer.copied');
      window.setTimeout(() => {
        copyLinkBtn.textContent = getTranslation('drawer.copyLink');
      }, 1800);
    });
  });
  els.drawerFooter.appendChild(copyLinkBtn);
}

function openDrawer(projectId, triggerEl = null, updateHash = true) {
  const project = PROJECTS.find((item) => item.id === projectId);
  if (!project) return;

  state.activeProjectId = projectId;
  state.lastFocusedElement = triggerEl || document.activeElement;

  renderDrawerContent(project);
  els.drawerBody.scrollTop = 0;

  els.drawerBackdrop.hidden = false;
  document.body.classList.add('drawer-open');
  els.drawer.setAttribute('aria-hidden', 'false');

  window.requestAnimationFrame(() => {
    els.drawerBackdrop.classList.add('is-open');
    els.drawer.classList.add('is-open');
  });

  if (updateHash) {
    const targetHash = `#project/${projectId}`;
    if (window.location.hash !== targetHash) {
      history.replaceState(null, '', targetHash);
    }
  }

  els.drawerClose.focus({ preventScroll: true });
}

function closeDrawer(updateHash = true) {
  if (!state.activeProjectId) return;

  state.activeProjectId = null;
  els.drawerBackdrop.classList.remove('is-open');
  els.drawer.classList.remove('is-open');
  els.drawer.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('drawer-open');

  window.setTimeout(() => {
    if (!state.activeProjectId) {
      els.drawerBackdrop.hidden = true;
    }
  }, 290);

  if (updateHash && window.location.hash.startsWith('#project/')) {
    history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
  }

  if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === 'function') {
    state.lastFocusedElement.focus({ preventScroll: true });
  }
  state.lastFocusedElement = null;
}

function syncFilterButtons() {
  els.filterButtons.forEach((btn) => {
    const isActive = btn.dataset.filter === state.filter;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-selected', String(isActive));
  });
}

async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (_) {}

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch (_) {
    return false;
  }
}

function checkHashRoute() {
  const hash = window.location.hash || '';
  if (hash.startsWith('#project/')) {
    const slug = decodeURIComponent(hash.slice('#project/'.length));
    if (PROJECTS.some((p) => p.id === slug)) {
      openDrawer(slug, null, false);
    }
  } else if (state.activeProjectId) {
    closeDrawer(false);
  }
}

function bindEvents() {
  els.langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextLang = btn.dataset.lang;
      if (nextLang !== state.lang) {
        applyLanguage(nextLang);
      }
    });
  });

  els.themeToggle.addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  });

  els.filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.filter = btn.dataset.filter;
      syncFilterButtons();
      renderProjects();
    });
  });

  els.searchInput.addEventListener('input', (event) => {
    state.query = event.target.value;
    renderProjects();
  });

  els.drawerClose.addEventListener('click', () => closeDrawer(true));
  els.drawerBackdrop.addEventListener('click', () => closeDrawer(true));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (state.activeProjectId) {
        closeDrawer(true);
      } else if (document.activeElement === els.searchInput && state.query) {
        state.query = '';
        els.searchInput.value = '';
        renderProjects();
      }
      return;
    }

    if (
      event.key === '/' &&
      !state.activeProjectId &&
      !event.ctrlKey &&
      !event.metaKey &&
      !event.altKey
    ) {
      const tag = document.activeElement?.tagName;
      if (tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') {
        event.preventDefault();
        els.searchInput.focus();
      }
    }
  });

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

  window.addEventListener('hashchange', checkHashRoute);
}

function init() {
  applyProfileStaticLinks();
  applyTheme(state.theme, false);
  applyLanguage(state.lang, false);
  bindEvents();
  checkHashRoute();
}

init();
