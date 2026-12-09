import { useEffect, useRef, useState } from 'preact/hooks';

interface TelemetryState {
  ip: string;
  edge: string;
  connection: string;
  protocol: string;
  browser: string;
  userAgent: string;
  os: string;
  cores: string;
  memory: string;
  gpu: string;
  resolution: string;
  viewport: string;
  dpr: string;
  colorDepth: string;
  tz: string;
  language: string;
  dnt: string;
  touch: string;
  canvas: string;
  cookies: string;
  webdriver: string;
  hash: string;
}

const INITIAL_NOJS_STATE: TelemetryState = {
  ip: 'No-JS / Oculto',
  edge: '—',
  connection: '—',
  protocol: '—',
  browser: 'No-JS / Oculto',
  userAgent: 'Aguardando JavaScript...',
  os: 'No-JS / Oculto',
  cores: '—',
  memory: '—',
  gpu: '—',
  resolution: '—',
  viewport: '—',
  dpr: '—',
  colorDepth: '—',
  tz: '—',
  language: '—',
  dnt: '—',
  touch: '—',
  canvas: '—',
  cookies: '—',
  webdriver: '—',
  hash: 'BLOQUEADO_NO_JS',
};

function fnv1aHash(str: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash += (hash << 1) + (hash << 4) + (hash << 7) + (hash << 8) + (hash << 24);
  }
  return ('0000000' + (hash >>> 0).toString(16)).slice(-8).toUpperCase();
}

async function computeSha256(str: string): Promise<string> {
  if (window.crypto && window.crypto.subtle) {
    try {
      const bytes = new TextEncoder().encode(str);
      const digest = await window.crypto.subtle.digest('SHA-256', bytes);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('')
        .toUpperCase();
    } catch {
      // Segue para fallback local
    }
  }
  return 'LOCAL-' + fnv1aHash(str) + '-' + fnv1aHash(str.split('').reverse().join(''));
}

function detectWebGLGpu(): string {
  try {
    const canvas = document.createElement('canvas');
    const gl =
      (canvas.getContext('webgl') as WebGLRenderingContext | null) ||
      (canvas.getContext('experimental-webgl') as WebGLRenderingContext | null);
    if (!gl) return 'WebGL Desativado';
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    if (dbg) {
      return gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || 'GPU Genérica';
    }
    return gl.getParameter(gl.RENDERER) || 'GPU Mascarada';
  } catch {
    return 'Bloqueado (Anti-FP)';
  }
}

function detectCanvasHash(): string {
  try {
    const canvas = document.createElement('canvas');
    canvas.width = 180;
    canvas.height = 42;
    const ctx = canvas.getContext('2d');
    if (!ctx) return 'Indisponível';
    ctx.textBaseline = 'top';
    ctx.font = '14px monospace';
    ctx.fillStyle = '#00ff9d';
    ctx.fillRect(8, 6, 70, 22);
    ctx.fillStyle = '#00e5ff';
    ctx.fillText('JAMTIC::SOC', 14, 10);
    return 'HASH:' + fnv1aHash(canvas.toDataURL());
  } catch {
    return 'Protegido (Anti-FP)';
  }
}

async function fetchWithTimeout(url: string, ms: number): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  return fetch(url, { signal: controller.signal, cache: 'no-store' }).finally(() =>
    clearTimeout(timer)
  );
}

async function detectPublicIp(): Promise<{ ip: string; edge: string; reportEdge: string }> {
  const host = window.location.hostname;
  const skipCloudflareTrace =
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host.endsWith('.github.io');

  if (window.location.protocol.startsWith('http') && !skipCloudflareTrace) {
    try {
      const res = await fetchWithTimeout('/cdn-cgi/trace', 3000);
      if (res.ok) {
        const text = await res.text();
        const data: Record<string, string> = {};
        text
          .trim()
          .split('\n')
          .forEach((line) => {
            const idx = line.indexOf('=');
            if (idx > 0) data[line.slice(0, idx)] = line.slice(idx + 1);
          });
        if (data.ip) {
          const edgeInfo = [data.loc, data.colo ? `POP ${data.colo}` : '', data.tls, data.http]
            .filter(Boolean)
            .join(' • ');
          return {
            ip: data.ip,
            edge: edgeInfo || 'Cloudflare Edge',
            reportEdge: edgeInfo || 'Cloudflare Edge',
          };
        }
      }
    } catch {
      // Segue para fallback local
    }
  }

  try {
    const res = await fetchWithTimeout('https://api64.ipify.org?format=json', 3500);
    if (res.ok) {
      const json = (await res.json()) as { ip?: string };
      if (json && json.ip) {
        return {
          ip: json.ip,
          edge: 'API Pública (Modo Local/Direto)',
          reportEdge: 'ipify',
        };
      }
    }
  } catch {
    // Bloqueado por firewall/adblocker/offline
  }

  return {
    ip: 'Protegido / Offline',
    edge: 'Consulta bloqueada pelo cliente',
    reportEdge: 'Consulta bloqueada pelo cliente',
  };
}

export default function SocTelemetryIsland() {
  const [telemetry, setTelemetry] = useState<TelemetryState>(INITIAL_NOJS_STATE);
  const [modalOpen, setModalOpen] = useState(false);
  const [dockHidden, setDockHidden] = useState(false);
  const [highlighted, setHighlighted] = useState(false);
  const [reactivateLabel, setReactivateLabel] = useState('Reativar Badge Lateral');
  const [copySectionLabel, setCopySectionLabel] = useState('Copiar JSON');
  const [copyModalLabel, setCopyModalLabel] = useState('COPIAR JSON');

  const sectionRef = useRef<HTMLElement | null>(null);
  const latestReportRef = useRef<Record<string, string>>({});

  async function runProbe() {
    const ua = navigator.userAgent || 'Desconhecido';

    let browser = 'Desconhecido';
    if (ua.includes('Firefox')) browser = 'Mozilla Firefox';
    else if (ua.includes('OPR') || ua.includes('Opera')) browser = 'Opera';
    else if (ua.includes('Edg')) browser = 'Microsoft Edge';
    else if (ua.includes('Chrome')) browser = 'Chrome / Chromium';
    else if (ua.includes('Safari')) browser = 'Apple Safari';

    let os = 'Unix-like / Outro';
    if (ua.includes('Win')) os = 'Windows';
    else if (ua.includes('Android')) os = 'Android';
    else if (ua.includes('iPhone') || ua.includes('iPad')) os = 'iOS';
    else if (ua.includes('Mac')) os = 'macOS';
    else if (ua.includes('Linux')) os = 'GNU/Linux';

    const nav = navigator as Navigator & {
      deviceMemory?: number;
      connection?: { effectiveType?: string; rtt?: number };
    };

    const cores = nav.hardwareConcurrency ? `${nav.hardwareConcurrency} núcleos` : 'Restrito';
    const ram = nav.deviceMemory ? `~${nav.deviceMemory} GB` : 'Restrito pelo Browser';
    const gpu = detectWebGLGpu();

    const resolution = `${window.screen.width} x ${window.screen.height} px`;
    const viewport = `${window.innerWidth} x ${window.innerHeight} px`;
    const dpr = `${(window.devicePixelRatio || 1).toFixed(2)}x`;
    const colorDepth = `${window.screen.colorDepth || 24} bits`;

    let tz = 'UTC';
    try {
      tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
    } catch {
      tz = 'UTC';
    }
    const language = nav.languages
      ? nav.languages.slice(0, 3).join(', ')
      : nav.language || 'pt-BR';
    const dnt =
      nav.doNotTrack === '1' || (window as Window & { doNotTrack?: string }).doNotTrack === '1'
        ? 'ATIVO (1)'
        : 'INATIVO (0)';

    const conn = nav.connection;
    const netType =
      conn && conn.effectiveType
        ? conn.effectiveType.toUpperCase()
        : nav.onLine
          ? 'Online'
          : 'Offline';
    const rtt = conn && typeof conn.rtt === 'number' ? `${conn.rtt} ms` : 'Não divulgado';
    const protocol =
      window.location.protocol === 'https:'
        ? 'HTTPS Seguro'
        : window.location.protocol.replace(':', '').toUpperCase();

    const cookies = nav.cookieEnabled ? 'HABILITADO' : 'BLOQUEADO';
    const webdriver = nav.webdriver ? 'SIM (Automação)' : 'NÃO (Humano)';
    const touch = 'ontouchstart' in window || nav.maxTouchPoints > 0 ? 'SIM' : 'NÃO';
    const canvas = detectCanvasHash();

    setTelemetry((prev) => ({
      ...prev,
      ip: 'Consultando borda...',
      edge: 'Verificando...',
      connection: `${netType} (${rtt})`,
      protocol,
      browser,
      userAgent: ua,
      os,
      cores,
      memory: ram,
      gpu,
      resolution,
      viewport,
      dpr,
      colorDepth,
      tz,
      language,
      dnt,
      touch,
      canvas,
      cookies,
      webdriver,
    }));

    const ipResult = await detectPublicIp();

    const entropy = `${ua}|${os}|${cores}|${gpu}|${resolution}|${tz}|${language}|${canvas}`;
    const sha = await computeSha256(entropy);
    const formattedHash = sha.length > 32 ? `${sha.slice(0, 16)}...${sha.slice(-16)}` : sha;

    latestReportRef.current = {
      timestamp: new Date().toISOString(),
      ip: ipResult.ip,
      edge: ipResult.reportEdge,
      browser,
      os,
      cores,
      ram,
      gpu,
      resolution,
      timezone: tz,
      languages: language,
      cookies,
      dnt,
      webdriver,
      canvasHash: canvas,
      fingerprintSha256: sha,
    };

    setTelemetry((prev) => ({
      ...prev,
      ip: ipResult.ip,
      edge: ipResult.edge,
      hash: formattedHash,
    }));
  }

  useEffect(() => {
    void runProbe();

    const handleResize = () => {
      setTelemetry((prev) => ({
        ...prev,
        viewport: `${window.innerWidth} x ${window.innerHeight} px`,
      }));
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  function handleRefresh() {
    setTelemetry((prev) => ({ ...prev, hash: 'Recalculando...' }));
    setTimeout(() => {
      void runProbe();
    }, 200);
  }

  async function handleCopy(target: 'section' | 'modal') {
    if (!navigator.clipboard) return;
    const setLabel = target === 'section' ? setCopySectionLabel : setCopyModalLabel;
    const original = target === 'section' ? 'Copiar JSON' : 'COPIAR JSON';
    try {
      await navigator.clipboard.writeText(JSON.stringify(latestReportRef.current, null, 2));
      setLabel('✓ JSON Copiado');
    } catch {
      setLabel('Erro ao copiar');
    }
    setTimeout(() => setLabel(original), 2000);
  }

  function handleReactivateDock() {
    setDockHidden(false);
    setReactivateLabel('✓ Badge Reativado');
    setTimeout(() => setReactivateLabel('Reativar Badge Lateral'), 2000);
  }

  function handleCloseAndDockToBottom() {
    setModalOpen(false);
    setDockHidden(true);
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setHighlighted(true);
    setTimeout(() => setHighlighted(false), 3800);
  }

  return (
    <>
      <section
        ref={sectionRef}
        class={`panel soc-section${highlighted ? ' highlight' : ''}`}
        id="soc-terminal-section"
      >
        <noscript>
          <div class="nojs-box">
            <strong>[i] Proteção Anti-Fingerprint Confirmada (Ambiente No-JS)</strong>
            Seu navegador bloqueou a execução de JavaScript com sucesso. Nenhuma métrica de
            hardware, GPU, resolução ou endereço IP foi coletada no lado cliente. Todas as páginas e
            conteúdos do Projeto Jamtic permanecem 100% acessíveis.
          </div>
        </noscript>

        <div
          class="section-header"
          style={{ borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}
        >
          <div>
            <span class="eyebrow">// Análise Passiva Client-Side // Zero Storage</span>
            <h2>Console de Telemetria &amp; Fingerprint SOC</h2>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
              Demonstração educativa dos metadados expostos pelo seu navegador. Nenhum dado é gravado
              em banco de dados ou cookies; a consulta de IP prioriza a borda Cloudflare na mesma
              origem.
            </p>
          </div>
          <div class="filter-group js-only">
            <button class="btn" type="button" onClick={handleReactivateDock}>
              {reactivateLabel}
            </button>
            <button class="btn btn-cyan" type="button" onClick={handleRefresh}>
              Re-executar Sonda
            </button>
            <button class="btn" type="button" onClick={() => void handleCopy('section')}>
              {copySectionLabel}
            </button>
          </div>
        </div>

        <div class="grid-3">
          {/* Card 1: IP & Rede */}
          <div class="card">
            <div class="card-head">
              <span>REDE // IP PÚBLICO</span>
              <span class="kv-neon">{telemetry.ip}</span>
            </div>
            <div>
              <div class="kv-row">
                <span>Borda / Edge:</span>
                <span class="kv-val kv-cyan">{telemetry.edge}</span>
              </div>
              <div class="kv-row">
                <span>Conexão / RTT:</span>
                <span class="kv-val">{telemetry.connection}</span>
              </div>
              <div class="kv-row">
                <span>Protocolo:</span>
                <span class="kv-val">{telemetry.protocol}</span>
              </div>
            </div>
          </div>

          {/* Card 2: Navegador */}
          <div class="card">
            <div class="card-head">
              <span>NAVEGADOR</span>
              <span class="kv-neon">{telemetry.browser}</span>
            </div>
            <div class="ua-box">{telemetry.userAgent}</div>
          </div>

          {/* Card 3: Sistema & Hardware */}
          <div class="card">
            <div class="card-head">
              <span>SISTEMA &amp; HARDWARE</span>
              <span class="kv-cyan">{telemetry.os}</span>
            </div>
            <div>
              <div class="kv-row">
                <span>CPU (Lógicos):</span>
                <span class="kv-val">{telemetry.cores}</span>
              </div>
              <div class="kv-row">
                <span>RAM Estimada:</span>
                <span class="kv-val">{telemetry.memory}</span>
              </div>
              <div class="kv-row">
                <span>GPU (WebGL):</span>
                <span class="kv-val">{telemetry.gpu}</span>
              </div>
            </div>
          </div>

          {/* Card 4: Tela */}
          <div class="card">
            <div class="card-head">
              <span>DISPLAY &amp; VIEWPORT</span>
              <span class="kv-val">{telemetry.resolution}</span>
            </div>
            <div>
              <div class="kv-row">
                <span>Viewport Atual:</span>
                <span class="kv-val">{telemetry.viewport}</span>
              </div>
              <div class="kv-row">
                <span>Pixel Ratio (DPR):</span>
                <span class="kv-val">{telemetry.dpr}</span>
              </div>
              <div class="kv-row">
                <span>Cores:</span>
                <span class="kv-val">{telemetry.colorDepth}</span>
              </div>
            </div>
          </div>

          {/* Card 5: Locale */}
          <div class="card">
            <div class="card-head">
              <span>FUSO &amp; LOCALE</span>
              <span class="kv-amber">{telemetry.tz}</span>
            </div>
            <div>
              <div class="kv-row">
                <span>Idiomas:</span>
                <span class="kv-val">{telemetry.language}</span>
              </div>
              <div class="kv-row">
                <span>Do Not Track:</span>
                <span class="kv-val">{telemetry.dnt}</span>
              </div>
              <div class="kv-row">
                <span>Touchscreen:</span>
                <span class="kv-val">{telemetry.touch}</span>
              </div>
            </div>
          </div>

          {/* Card 6: Flags de Segurança */}
          <div class="card">
            <div class="card-head">
              <span>SECURITY &amp; ENTROPIA</span>
              <span class="kv-neon">{telemetry.canvas}</span>
            </div>
            <div>
              <div class="kv-row">
                <span>Cookies:</span>
                <span class="kv-val">{telemetry.cookies}</span>
              </div>
              <div class="kv-row">
                <span>WebDriver / Bot:</span>
                <span class="kv-val">{telemetry.webdriver}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="hash-banner">
          <div>
            <span style={{ display: 'block', fontSize: '0.68rem', color: 'var(--text-muted)' }}>
              FINGERPRINT HASH (WEB CRYPTO SHA-256 CLIENT-SIDE)
            </span>
            <code class="kv-neon" style={{ fontSize: '0.9rem' }}>
              {telemetry.hash}
            </code>
          </div>
          <span class="tag tag-neon">ZERO STORAGE // SEM RASTREAMENTO</span>
        </div>
      </section>

      {/* WIDGET LATERAL FLUTUANTE (EXIBIDO APENAS COM JS ATIVO) */}
      <aside
        class={`soc-dock js-only${dockHidden ? ' hidden' : ''}`}
        id="soc-lateral-dock"
        aria-label="Atalho de Telemetria SOC"
      >
        <button
          class="soc-dock-btn"
          type="button"
          title="Abrir Console de Telemetria e Fingerprint"
          onClick={() => setModalOpen(true)}
        >
          <span class="dot dot-pulse"></span>
          <span class="vertical-label">SOC FINGERPRINT</span>
          <span>«</span>
        </button>
      </aside>

      {/* MODAL TERMINAL SOC (EXIBIDO APENAS COM JS ATIVO) */}
      <div
        class={`modal-overlay js-only${modalOpen ? '' : ' hidden'}`}
        id="soc-terminal-modal-overlay"
        role="dialog"
        aria-modal="true"
        aria-label="Terminal de Telemetria SOC"
        onClick={(e) => {
          if (e.target === e.currentTarget) setModalOpen(false);
        }}
      >
        <div class="modal-window">
          <div class="modal-bar">
            <div class="win-dots">
              <button
                class="win-dot dot-red"
                type="button"
                title="Fechar e ocultar lateral"
                onClick={handleCloseAndDockToBottom}
              ></button>
              <button
                class="win-dot dot-yellow"
                type="button"
                title="Minimizar"
                onClick={() => setModalOpen(false)}
              ></button>
              <span class="win-dot dot-green"></span>
              <span style={{ marginLeft: '0.4rem', color: 'var(--text-white)' }}>
                root@jamtic-soc:~# ./fingerprint_probe.sh
              </span>
            </div>
            <button
              class="btn btn-danger"
              type="button"
              style={{ padding: '0.3rem 0.65rem' }}
              onClick={handleCloseAndDockToBottom}
            >
              ✕ FECHAR [ESC]
            </button>
          </div>

          <div class="modal-body">
            <div class="hash-box" style={{ color: 'var(--text-muted)' }}>
              <strong style={{ color: 'var(--neon)' }}>&gt; Aviso de Transparência:</strong> Os
              dados de hardware e navegador são lidos localmente na memória. O IP público é obtido
              via borda Cloudflare (<code style={{ color: 'var(--cyan)' }}>/cdn-cgi/trace</code>) ou
              API pública em modo local, sem armazenamento.
            </div>

            <div class="grid-2">
              <div class="card" style={{ padding: '0.9rem' }}>
                <div class="kv-row">
                  <span>IP PÚBLICO:</span>
                  <span class="kv-val kv-neon">{telemetry.ip}</span>
                </div>
                <div class="kv-row">
                  <span>BORDA / EDGE:</span>
                  <span class="kv-val kv-cyan">{telemetry.edge}</span>
                </div>
                <div class="kv-row">
                  <span>CONEXÃO:</span>
                  <span class="kv-val">{telemetry.connection}</span>
                </div>
                <div class="kv-row">
                  <span>PROTOCOLO:</span>
                  <span class="kv-val">{telemetry.protocol}</span>
                </div>
              </div>

              <div class="card" style={{ padding: '0.9rem' }}>
                <div class="kv-row">
                  <span>NAVEGADOR:</span>
                  <span class="kv-val kv-neon">{telemetry.browser}</span>
                </div>
                <div class="kv-row">
                  <span>SISTEMA:</span>
                  <span class="kv-val kv-cyan">{telemetry.os}</span>
                </div>
                <div class="kv-row">
                  <span>CPU / RAM:</span>
                  <span class="kv-val">
                    {telemetry.cores} / {telemetry.memory}
                  </span>
                </div>
                <div class="kv-row">
                  <span>GPU (WebGL):</span>
                  <span class="kv-val">{telemetry.gpu}</span>
                </div>
              </div>

              <div class="card" style={{ padding: '0.9rem' }}>
                <div class="kv-row">
                  <span>TELA:</span>
                  <span class="kv-val">{telemetry.resolution}</span>
                </div>
                <div class="kv-row">
                  <span>VIEWPORT:</span>
                  <span class="kv-val">{telemetry.viewport}</span>
                </div>
                <div class="kv-row">
                  <span>DPR / CORES:</span>
                  <span class="kv-val">
                    {telemetry.dpr} / {telemetry.colorDepth}
                  </span>
                </div>
              </div>

              <div class="card" style={{ padding: '0.9rem' }}>
                <div class="kv-row">
                  <span>FUSO:</span>
                  <span class="kv-val kv-amber">{telemetry.tz}</span>
                </div>
                <div class="kv-row">
                  <span>IDIOMAS:</span>
                  <span class="kv-val">{telemetry.language}</span>
                </div>
                <div class="kv-row">
                  <span>BOT / COOKIES:</span>
                  <span class="kv-val">
                    {telemetry.webdriver} / {telemetry.cookies}
                  </span>
                </div>
                <div class="kv-row">
                  <span>CANVAS:</span>
                  <span class="kv-val kv-cyan">{telemetry.canvas}</span>
                </div>
              </div>
            </div>

            <div class="ua-box">
              <strong>USER-AGENT:</strong> <span>{telemetry.userAgent}</span>
            </div>
            <div class="hash-box">
              <strong>SHA-256 FINGERPRINT:</strong>{' '}
              <code class="kv-neon">{telemetry.hash}</code>
            </div>
          </div>

          <div class="modal-foot">
            <div class="filter-group">
              <button class="btn btn-cyan" type="button" onClick={handleRefresh}>
                RE-ANALISAR
              </button>
              <button class="btn" type="button" onClick={() => void handleCopy('modal')}>
                {copyModalLabel}
              </button>
            </div>
            <div class="filter-group">
              <button class="btn" type="button" onClick={() => setModalOpen(false)}>
                MINIMIZAR
              </button>
              <button class="btn btn-danger" type="button" onClick={handleCloseAndDockToBottom}>
                ✕ OCULTAR LATERAL
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
