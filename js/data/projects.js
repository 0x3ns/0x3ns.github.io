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
    id: 'tshark-challenge-teamwork-directory',
    code: '01',
    status: 'in_progress',
    domains: ['defensive', 'network'],
    date: '2026-12',
    source: 'TryHackMe · Network Forensics',
    effort: {
      en: '2 PCAP Investigations · Write-up in progress',
      pt: '2 Investigações PCAP · Write-up em andamento',
    },
    title: {
      en: 'TShark Challenge I: Teamwork & II: Directory',
      pt: 'TShark Challenge I: Teamwork & II: Directory',
    },
    summary: {
      en: 'Command-line packet forensics across two TryHackMe scenarios investigating suspicious network traffic, protocol artifacts, and directory activity using TShark.',
      pt: 'Análise forense de pacotes via linha de comando em dois cenários do TryHackMe investigando tráfego suspeito, protocol artifacts e atividade de diretório com TShark.',
    },
    overview: {
      en: 'Completed both TShark Challenge I (Teamwork) and TShark Challenge II (Directory) labs focused on rapid CLI-driven packet triage. The investigation covers filtering noisy captures, extracting transferred objects and credentials, pivoting across DNS/HTTP/SMB/directory flows, and reconstructing attacker actions purely from PCAP evidence.',
      pt: 'Conclusão dos labs TShark Challenge I (Teamwork) e TShark Challenge II (Directory), focados em packet triage rápido via CLI. A investigação envolve filtrar capturas ruidosas, extrair objetos transferidos, pivotar entre fluxos DNS/HTTP/SMB/directory e reconstruir ações suspeitas exclusivamente a partir de evidências PCAP.',
    },
    socRelevance: {
      en: 'In Tier 1/2 SOC workflows, analysts frequently need to validate IDS/NDR alerts directly against PCAPs on headless servers or jump hosts. Using TShark display filters and field extraction speeds up triage, IOC extraction, and false-positive elimination without relying on heavy GUI workflows.',
      pt: 'Na rotina de SOC Tier 1/2, analistas frequentemente validam alertas de IDS/NDR direto em PCAPs via servidores headless ou jump hosts. Dominar display filters e extração de campos no TShark acelera o triage, extração de IOCs e descarte de falsos positivos sem depender de GUI.',
    },
    takeaways: {
      en: [
        'Structured CLI triage pipeline: capture statistics (-z), protocol hierarchy, conversations, and targeted display filters (-Y).',
        'Field extraction (-T fields -e) to isolate IOCs, endpoints, user agents, and anomalous queries cleanly.',
        'Correlating multi-protocol activity across network captures to establish incident timeline and scope.',
        'Full walkthrough and reusable TShark filter cheat sheet currently being documented for this archive.',
      ],
      pt: [
        'Pipeline estruturado de triage via CLI: estatísticas de captura (-z), protocol hierarchy, conversations e display filters (-Y).',
        'Extração de campos (-T fields -e) para isolar IOCs, endpoints, user agents e consultas anômalas de forma limpa.',
        'Correlação de atividade multi-protocolo em capturas de rede para reconstruir timeline e escopo do incidente.',
        'Walkthrough completo e referência de filtros TShark atualmente sendo documentados para este arquivo.',
      ],
    },
    tools: ['TShark', 'PCAP Analysis', 'Display Filters', 'Network Forensics', 'IOC Extraction'],
    mitre: [
      'T1071 · Application Layer Protocol',
      'T1041 · Exfiltration Over C2 Channel',
      'T1087 · Account / Directory Discovery',
    ],
    links: {
      // Create ./posts/tshark-challenge.html, point `writeup` to it, and switch status to 'published'
      writeup: '',
      repo: '',
    },
  },
  {
    id: 'windows-ad-basics',
    code: '02',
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
