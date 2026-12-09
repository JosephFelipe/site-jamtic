export interface ProjectItem {
  id?: string;
  categories: string[];
  eyebrow: string;
  eyebrowClass: 'kv-neon' | 'kv-cyan';
  badge: string;
  badgeClass: 'tag-neon' | 'tag-cyan' | 'tag-amber';
  title: string;
  description: string;
  tags: string[];
  metaLeft: string;
  linkLabel: string;
  linkUrl: string;
}

export interface FilterOption {
  id: string;
  label: string;
  href: string;
}

export const projectFilters: FilterOption[] = [
  { id: 'all', label: '[ Todos ]', href: '#topo' },
  { id: 'leitura', label: 'Leituras Oficiais', href: '#leituras' },
  { id: 'debian', label: 'Debian & Hardening', href: '#debian' },
  { id: 'ansible', label: 'Ansible & Automação', href: '#ansible' },
  { id: 'zero-trust', label: 'Zero Trust & Redes', href: '#zero-trust' },
];

export const projects: ProjectItem[] = [
  {
    id: 'leituras',
    categories: ['leitura', 'debian'],
    eyebrow: 'LEITURA // SISTEMA OPERACIONAL',
    eyebrowClass: 'kv-neon',
    badge: 'OFICIAL',
    badgeClass: 'tag-neon',
    title: 'Projeto Debian GNU/Linux — O Sistema Operacional Universal',
    description:
      'Ponto de partida indispensável para quem quer dominar infraestrutura Linux estável, segura e orientada à comunidade. Conheça a filosofia, os guias de instalação e o Manual de Segurança do Debian.',
    tags: ['#debian', '#open-source', '#linux'],
    metaLeft: 'Referência Externa',
    linkLabel: 'Visitar debian.org ↗',
    linkUrl: 'https://www.debian.org/index.pt.html',
  },
  {
    id: 'debian',
    categories: ['debian'],
    eyebrow: 'LAB_01 // HARDENING',
    eyebrowClass: 'kv-cyan',
    badge: 'DEBIAN',
    badgeClass: 'tag-cyan',
    title: 'Baseline de Hardening para Debian em Servidores de Produção',
    description:
      'Ajustes de sysctl.conf contra SYN flood, perfis reforçados no AppArmor, auditoria com auditd e remoção de módulos desnecessários conforme NIST SP 800-123.',
    tags: ['#linux-kernel', '#apparmor', '#nist'],
    metaLeft: 'Leitura: 18 min',
    linkLabel: 'Manual de Segurança ↗',
    linkUrl: 'https://www.debian.org/doc/manuals/securing-debian-manual/',
  },
  {
    id: 'ansible',
    categories: ['ansible'],
    eyebrow: 'LAB_02 // AUTOMAÇÃO',
    eyebrowClass: 'kv-cyan',
    badge: 'ANSIBLE',
    badgeClass: 'tag-neon',
    title: 'Playbook Ansible para Bastion Hosts Zero Trust',
    description:
      'Provisionamento automatizado com chaves Ed25519, MFA via PAM, Fail2ban customizado e mitigação de abuso de credenciais válidas (MITRE T1078).',
    tags: ['#ansible', '#bastion', '#mitre-att&ck'],
    metaLeft: 'Infra as Code',
    linkLabel: 'Ver no GitHub ↗',
    linkUrl: 'https://github.com',
  },
  {
    id: 'zero-trust',
    categories: ['zero-trust'],
    eyebrow: 'LAB_03 // ARQUITETURA',
    eyebrowClass: 'kv-cyan',
    badge: 'ZERO TRUST',
    badgeClass: 'tag-neon',
    title: 'Microsegmentação de Rede com WireGuard e mTLS',
    description:
      'Arquitetura mesh criptografada com autenticação mútua contínua, eliminando confiança implícita na rede local e contendo movimentação lateral (MITRE T1021).',
    tags: ['#wireguard', '#mtls', '#zero-trust'],
    metaLeft: 'Leitura: 25 min',
    linkLabel: 'Docs WireGuard ↗',
    linkUrl: 'https://www.wireguard.com/',
  },
  {
    categories: ['leitura'],
    eyebrow: 'LEITURA // APPSEC',
    eyebrowClass: 'kv-neon',
    badge: 'REFERÊNCIA',
    badgeClass: 'tag-amber',
    title: 'OWASP Cheat Sheet Series & Top 10 Web Security',
    description:
      'Guias práticos e objetivos para revisão de cabeçalhos HTTP, Content Security Policy (CSP), proteção contra XSS e hardening de aplicações web modernas.',
    tags: ['#owasp', '#csp', '#appsec'],
    metaLeft: 'Referência Externa',
    linkLabel: 'Acessar OWASP ↗',
    linkUrl: 'https://cheatsheetseries.owasp.org/',
  },
  {
    categories: ['zero-trust', 'debian'],
    eyebrow: 'LAB_04 // DEFESA',
    eyebrowClass: 'kv-cyan',
    badge: 'NFTABLES',
    badgeClass: 'tag-amber',
    title: 'Firewall Avançado com nftables e Mitigação L4',
    description:
      'Estruturação de tabelas, chains e sets dinâmicos para bloqueio de scanners e botnets com baixo consumo de memória e atualização sem queda de serviço.',
    tags: ['#nftables', '#firewall', '#ddos-defense'],
    metaLeft: 'Leitura: 12 min',
    linkLabel: 'Wiki nftables ↗',
    linkUrl: 'https://wiki.nftables.org/',
  },
];
