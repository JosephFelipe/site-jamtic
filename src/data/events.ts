export interface EventItem {
  id?: string;
  category: 'workshop' | 'webinar' | 'formacao';
  badge: string;
  badgeClass: 'tag-neon' | 'tag-amber' | 'tag-cyan';
  metaRight: string;
  schedule: string;
  title: string;
  description: string;
  tags: string[];
  footerLeft: string;
  footerLeftNeon?: boolean;
  ctaLabel: string;
  ctaClass: 'btn-primary' | 'btn-cyan';
  ctaHref: string;
}

export const eventFilters = [
  { id: 'all', label: '[ Todos (4) ]', href: '#topo' },
  { id: 'workshop', label: '[ Workshops (2) ]', href: '#workshops' },
  { id: 'webinar', label: '[ Webinars (1) ]', href: '#webinars' },
  { id: 'formacao', label: '[ Formações SOC (1) ]', href: '#formacoes' },
];

export const events: EventItem[] = [
  {
    id: 'workshops',
    category: 'workshop',
    badge: 'CONFIRMADO',
    badgeClass: 'tag-neon',
    metaRight: 'WORKSHOP PRÁTICO • SLOTS: 14/25',
    schedule: 'A DEFINIR • 19:30 BRT • VIRTUAL LAB / LIVE',
    title: 'Workshop: Hardening de Servidores Linux & Auditoria Lynis',
    description:
      'Hands-on focado em produção: SELinux/AppArmor em modo enforcing, auditoria automatizada com Lynis, SSH com chaves FIDO2 e redução da superfície de ataque.',
    tags: ['#Linux', '#Lynis', '#FIDO2'],
    footerLeft: 'Nível: Intermediário',
    ctaLabel: 'Inscrever-se →',
    ctaClass: 'btn-primary',
    ctaHref: 'mailto:contato@jamtic.com.br?subject=Interesse%20Workshop%20Hardening%20Linux',
  },
  {
    id: 'webinars',
    category: 'webinar',
    badge: 'ABERTO',
    badgeClass: 'tag-amber',
    metaRight: 'WEBINAR TÉCNICO • ACESSO LIVRE',
    schedule: 'A DEFINIR • 20:00 BRT • TRANSMISSÃO ONLINE',
    title: 'Webinar: Resposta a Incidentes de Ransomware',
    description:
      'Ciclo de vida forense de um incidente: isolamento imediato de hosts, identificação de canais C2, erradicação de persistência e recuperação via backups imutáveis.',
    tags: ['#IncidentResponse', '#Ransomware', '#Forensics'],
    footerLeft: 'Requisitos: TCP/IP Básico',
    ctaLabel: 'Solicitar Link →',
    ctaClass: 'btn-cyan',
    ctaHref: 'mailto:contato@jamtic.com.br?subject=Interesse%20Webinar%20Ransomware',
  },
  {
    id: 'formacoes',
    category: 'formacao',
    badge: 'IMERSIVO',
    badgeClass: 'tag-cyan',
    metaRight: 'FORMAÇÃO SOC • 40 HORAS',
    schedule: 'PRÓXIMA TURMA • VAGAS LIMITADAS',
    title: 'Curso Prático: SOC Analyst Tier 1 & Análise de Logs',
    description:
      'Taxonomia MITRE ATT&CK, criação de regras Sigma para SIEM (Elastic/Wazuh), inspeção de PCAPs no Wireshark e triagem de alertas EDR em cenários reais.',
    tags: ['#SOC', '#MITRE_ATT&CK', '#Wazuh'],
    footerLeft: 'Lab SIEM Incluso',
    footerLeftNeon: true,
    ctaLabel: 'Ver Ementa →',
    ctaClass: 'btn-cyan',
    ctaHref: 'mailto:contato@jamtic.com.br?subject=Ementa%20Curso%20SOC%20Tier%201',
  },
  {
    category: 'workshop',
    badge: 'CONFIRMADO',
    badgeClass: 'tag-neon',
    metaRight: 'LABORATÓRIO AO VIVO • SLOTS: 20/25',
    schedule: 'A DEFINIR • 19:00 BRT • LIVE LAB & BLUEPRINTS',
    title: 'Workshop: Arquitetura Zero Trust com WireGuard e MFA',
    description:
      'Construção de gateways seguros com túneis WireGuard isolados, autenticação TOTP e regras dinâmicas no nftables com telemetria contínua.',
    tags: ['#ZeroTrust', '#WireGuard', '#nftables'],
    footerLeft: 'Nível: Intermediário/Avançado',
    ctaLabel: 'Inscrever-se →',
    ctaClass: 'btn-primary',
    ctaHref: 'mailto:contato@jamtic.com.br?subject=Interesse%20Workshop%20WireGuard',
  },
];
