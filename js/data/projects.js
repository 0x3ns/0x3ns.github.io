/**
 * 0x3ns — Projects & Lab Entries
 *
 * To add a new project or write-up, append a new object to the `PROJECTS` array
 * (newest first). Every entry automatically gets indexed, searchable, filterable,
 * and shareable via `#project/<id>`.
 *
 * Allowed `domains`: 'defensive', 'offensive', 'network'
 * Allowed `status`:  'published' | 'in_progress'
 */

export const PROJECTS = [
  {
    id: 'windows-ad-basics',
    code: '01',
    status: 'published',
    domains: ['offensive', 'defensive'],
    date: '2026-10',
    source: 'TryHackMe · Windows AD Basics',
    effort: {
      en: '~15 min read · Technical Write-up',
      pt: '~15 min de leitura · Technical Write-up',
    },
    title: {
      en: 'Active Directory Fundamentals: Domains, Authentication, Group Policy and Trusts',
      pt: 'Active Directory Fundamentals: Domains, Authentication, Group Policy and Trusts',
    },
    summary: {
      en: 'Structured walkthrough of Active Directory internals: core objects, Kerberos and NetNTLM, OUs and delegation, Group Policy via SYSVOL, and cross-forest trusts.',
      pt: 'Walkthrough estruturado dos fundamentos de Active Directory: core objects, Kerberos e NetNTLM, OUs e delegation, Group Policy via SYSVOL e cross-forest trusts.',
    },
    overview: {
      en: 'A foundational technical breakdown of how Active Directory centralizes identity and configuration across Windows enterprise networks. Covers users, machines, security groups, OUs, delegation of control, domain join mechanics, Kerberos ticket exchange vs. NetNTLM challenge-response, GPO distribution through SYSVOL, and trust transitivity across trees and forests.',
      pt: 'Análise técnica estruturada de como o Active Directory centraliza identidade e configuração em redes corporativas Windows. Cobre users, machines, security groups, OUs, delegation of control, domain join, troca de tickets Kerberos vs. challenge-response NetNTLM, distribuição de GPO via SYSVOL e transitividade de trusts entre trees e forests.',
    },
    socRelevance: {
      en: 'Enterprise SOC alerts heavily revolve around Windows identity telemetry. Understanding normal AD boundaries—OU delegation, GPO scope, Kerberos vs. NetNTLM fallback, and trust transitivity—is essential to spot privilege escalation, lateral movement, and over-permissive effective rights during alert triage.',
      pt: 'Grande parte dos alertas em um SOC corporativo gira em torno de telemetria de identidade Windows. Entender os limites normais do AD — OU delegation, escopo de GPO, fallback de Kerberos para NetNTLM e transitividade de trusts — é essencial para identificar privilege escalation, lateral movement e permissões efetivas excessivas no triage.',
    },
    takeaways: {
      en: [
        'Least privilege: rely on narrowly scoped security groups and OU delegation rather than broad Domain Admin membership.',
        'Tiering discipline: isolate Domain Controllers as Tier 0 assets and keep privileged accounts off standard workstations.',
        'Legacy protocol exposure: restrict or disable NetNTLM where feasible to reduce credential relay and offline cracking risk.',
        'Trust hygiene & effective permissions: audit cross-forest trusts (selective authentication) and nested group + GPO combinations.',
      ],
      pt: [
        'Least privilege: priorizar security groups restritos e OU delegation em vez de associação ampla a Domain Admins.',
        'Tiering: isolar Domain Controllers como ativos Tier 0 e evitar uso de contas privilegiadas em workstations comuns.',
        'Legacy protocols: restringir ou desabilitar NetNTLM sempre que possível para reduzir risco de relay e offline cracking.',
        'Trust hygiene & effective permissions: auditar cross-forest trusts (selective authentication) e o efeito combinado de group nesting + GPOs.',
      ],
    },
    tools: ['Active Directory', 'Kerberos', 'NetNTLM', 'Group Policy (GPO)', 'SYSVOL', 'Forest Trusts'],
    mitre: [
      'T1484 · Domain or Tenant Policy Modification',
      'T1558 · Steal or Forge Kerberos Tickets',
      'T1482 · Domain Trust Discovery',
    ],
    links: {
      writeup: './posts/windows-ad-basics.html',
      repo: '',
    },
  },
];
