/**
 * Bilingual UI strings (EN / PT-BR).
 * All security and technical terms remain in English in both locales.
 */

export const I18N = {
  en: {
    metaTitle: '0x3ns — Security Projects & SOC Lab Archive',
    metaDescription:
      'Offensive and defensive security projects, lab investigations, and technical write-ups with a Security Analyst (SOC) focus.',
    skipToContent: 'Skip to main content',
    nav: {
      projects: 'Projects',
      focus: 'Focus',
      contact: 'Contact',
      writeups: 'Write-ups',
    },
    controls: {
      switchThemeToLight: 'Switch to light theme',
      switchThemeToDark: 'Switch to dark theme',
      switchLanguage: 'Switch language',
    },
    hero: {
      eyebrow: 'SECURITY ANALYST (SOC) FOCUS · OFFENSIVE & DEFENSIVE',
      headline:
        'Hands-on security labs, packet investigations, and Active Directory architecture notes.',
      lead:
        'Studying how offensive TTPs work under the hood to improve alert triage, network forensics, and defensive detection engineering.',
      primaryCta: 'Explore Projects',
      secondaryCta: 'GitHub Profile',
      focusLabel: 'Active Tracks',
    },
    projects: {
      index: '01',
      title: 'Projects & Lab Archive',
      subtitle:
        'Select any entry to inspect scope, tools, MITRE ATT&CK context, and SOC defensive takeaways.',
      searchPlaceholder: 'Search tool, topic, or ATT&CK',
      searchLabel: 'Filter projects',
      entriesSingular: 'entry',
      entriesPlural: 'entries',
      filters: {
        all: 'All',
        defensive: 'Defensive / SOC',
        offensive: 'Offensive',
        network: 'Network / Forensics',
      },
      status: {
        published: 'Published',
        in_progress: 'Write-up Incoming',
      },
      columns: {
        id: 'ID',
        project: 'Project / Lab',
        domain: 'Domain & Tools',
        meta: 'Source',
      },
      emptyTitle: 'No matching entries',
      emptyBody: 'Try clearing the search query or switching the active domain filter.',
      resetFilters: 'Reset filters',
    },
    drawer: {
      close: 'Close dossier',
      overview: 'Technical Overview',
      socRelevance: 'SOC & Defensive Relevance',
      takeaways: 'Key Observations & Scope',
      tools: 'Tools & Artifacts',
      mitre: 'MITRE ATT&CK / Focus Mapping',
      status: 'Status',
      source: 'Platform / Source',
      date: 'Timeline',
      scope: 'Effort / Format',
      readWriteup: 'Read Full Write-up',
      viewRepo: 'View Repository',
      inProgressNote: 'Lab completed — full write-up is currently being authored.',
      copyLink: 'Copy direct link',
      copied: 'Link copied',
    },
    focus: {
      index: '02',
      title: 'Capabilities & SOC Focus',
      subtitle:
        'Bridging offensive mechanics with defensive visibility across identity, endpoints, and network traffic.',
    },
    contact: {
      index: '03',
      title: 'Contact & Channels',
      lead:
        'Open to Security Analyst (SOC) opportunities, lab collaborations, and technical exchanges on Windows, Active Directory, and network forensics.',
      githubDesc: 'Repositories, tooling, and source code',
      availabilityLabel: 'Availability',
      availabilityTitle: 'Security Analyst (SOC)',
      availabilityDesc: 'Open to SOC Tier 1/2 roles, lab reviews, and defensive engineering exchanges',
      linkedinDesc: 'Professional background and updates',
      emailDesc: 'Direct contact for roles and collaboration',
      copyEmail: 'Copy',
      emailCopied: 'Copied',
    },
    footer: {
      note: 'Static HTML, CSS & ES Modules · Built for clarity and speed.',
      source: 'github.com/0x3ns',
    },
  },
  pt: {
    metaTitle: '0x3ns — Projetos de Segurança & SOC Lab Archive',
    metaDescription:
      'Projetos de offensive e defensive security, investigações em lab e write-ups técnicos com foco em Security Analyst (SOC).',
    skipToContent: 'Pular para o conteúdo principal',
    nav: {
      projects: 'Projetos',
      focus: 'Foco',
      contact: 'Contato',
      writeups: 'Write-ups',
    },
    controls: {
      switchThemeToLight: 'Alternar para tema claro',
      switchThemeToDark: 'Alternar para tema escuro',
      switchLanguage: 'Alternar idioma',
    },
    hero: {
      eyebrow: 'FOCO EM SECURITY ANALYST (SOC) · OFFENSIVE & DEFENSIVE',
      headline:
        'Labs práticos de segurança, packet investigations e notas de arquitetura de Active Directory.',
      lead:
        'Estudando como offensive TTPs funcionam por baixo dos panos para melhorar alert triage, network forensics e detection engineering.',
      primaryCta: 'Ver Projetos',
      secondaryCta: 'Perfil GitHub',
      focusLabel: 'Trilhas Ativas',
    },
    projects: {
      index: '01',
      title: 'Projetos & Lab Archive',
      subtitle:
        'Selecione qualquer entrada para abrir o dossiê com escopo, ferramentas, contexto MITRE ATT&CK e impacto para SOC.',
      searchPlaceholder: 'Buscar tool, tópico ou ATT&CK',
      searchLabel: 'Filtrar projetos',
      entriesSingular: 'entrada',
      entriesPlural: 'entradas',
      filters: {
        all: 'Todos',
        defensive: 'Defensive / SOC',
        offensive: 'Offensive',
        network: 'Network / Forensics',
      },
      status: {
        published: 'Publicado',
        in_progress: 'Write-up em Produção',
      },
      columns: {
        id: 'ID',
        project: 'Projeto / Lab',
        domain: 'Domínio & Tools',
        meta: 'Origem',
      },
      emptyTitle: 'Nenhuma entrada encontrada',
      emptyBody: 'Limpe o campo de busca ou troque o filtro de domínio ativo.',
      resetFilters: 'Limpar filtros',
    },
    drawer: {
      close: 'Fechar dossiê',
      overview: 'Visão Técnica',
      socRelevance: 'Relevância para SOC & Defesa',
      takeaways: 'Observações & Escopo',
      tools: 'Tools & Artifacts',
      mitre: 'MITRE ATT&CK / Mapeamento',
      status: 'Status',
      source: 'Plataforma / Origem',
      date: 'Período',
      scope: 'Formato',
      readWriteup: 'Ler Write-up Completo',
      viewRepo: 'Ver Repositório',
      inProgressNote: 'Lab concluído — write-up completo em preparação.',
      copyLink: 'Copiar link direto',
      copied: 'Link copiado',
    },
    focus: {
      index: '02',
      title: 'Capacidades & Foco SOC',
      subtitle:
        'Conectando fundamentos ofensivos com visibilidade defensiva em identity, endpoints e tráfego de rede.',
    },
    contact: {
      index: '03',
      title: 'Contato & Canais',
      lead:
        'Aberto a oportunidades como Security Analyst (SOC), trocas técnicas e colaborações em Windows, Active Directory e network forensics.',
      githubDesc: 'Repositórios, tooling e código-fonte',
      availabilityLabel: 'Disponibilidade',
      availabilityTitle: 'Security Analyst (SOC)',
      availabilityDesc: 'Aberto a vagas SOC Tier 1/2, revisões de lab e trocas em defensive engineering',
      linkedinDesc: 'Trajetória profissional e atualizações',
      emailDesc: 'Contato direto para vagas e colaborações',
      copyEmail: 'Copiar',
      emailCopied: 'Copiado',
    },
    footer: {
      note: 'HTML, CSS & ES Modules puros · Feito para clareza e velocidade.',
      source: 'github.com/0x3ns',
    },
  },
};
