/**
 * 0x3ns — Profile & Contact Configuration
 *
 * Edit this file to update your identity, contact links, and SOC focus pillars.
 * Leave `linkedin` or `email` as an empty string ("") to hide that link cleanly
 * until you are ready to publish it.
 */

export const PROFILE = {
  handle: '0x3ns',
  role: {
    en: 'Security Analyst (SOC) Focus · Offensive & Defensive Security',
    pt: 'Foco em Security Analyst (SOC) · Offensive & Defensive Security',
  },
  links: {
    github: 'https://github.com/0x3ns',
    // Paste your LinkedIn profile URL when ready (e.g. 'https://linkedin.com/in/your-handle')
    linkedin: '',
    // Paste your public contact email when ready (e.g. 'contact@example.com')
    email: '',
  },
  heroPillars: [
    'Windows & Active Directory',
    'Packet Analysis (TShark)',
    'SOC Triage & Detection',
  ],
  focusColumns: [
    {
      index: '01',
      title: {
        en: 'Defensive / SOC',
        pt: 'Defensive / SOC',
      },
      summary: {
        en: 'Turning raw telemetry, packet captures, and identity logs into structured investigation findings.',
        pt: 'Transformando telemetria bruta, packet captures e identity logs em achados estruturados de investigação.',
      },
      items: [
        'Alert Triage & Incident Investigation',
        'Network Forensics & PCAP Analysis',
        'Windows Event Logs & AD Auditing',
        'Least Privilege, Tiering & Trust Hygiene',
        'Detection Mindset & Playbook Notes',
      ],
    },
    {
      index: '02',
      title: {
        en: 'Offensive Foundations',
        pt: 'Offensive Foundations',
      },
      summary: {
        en: 'Studying attacker tradecraft and misconfigurations to anticipate abuse paths and strengthen detections.',
        pt: 'Estudando attacker tradecraft e misconfigurations para antecipar abuse paths e fortalecer detecções.',
      },
      items: [
        'Active Directory Objects, OUs & Delegation',
        'Kerberos & NetNTLM Authentication Flows',
        'Group Policy (GPO) & SYSVOL Mechanics',
        'Cross-Forest Trusts & Effective Permissions',
        'Enumeration & Attack Path Analysis',
      ],
    },
    {
      index: '03',
      title: {
        en: 'Tooling & Lab Stack',
        pt: 'Tooling & Lab Stack',
      },
      summary: {
        en: 'Hands-on environments and CLI tooling used across daily labs, challenges, and technical write-ups.',
        pt: 'Ambientes práticos e ferramentas CLI usadas no dia a dia em labs, challenges e write-ups técnicos.',
      },
      items: [
        'TShark & Wireshark (Display Filters)',
        'Windows Server & Active Directory Labs',
        'PowerShell, Bash & Linux CLI',
        'TryHackMe & Guided SOC Scenarios',
        'Git & Technical Documentation',
      ],
    },
  ],
};
