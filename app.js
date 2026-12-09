/**
 * PROJETO JAMTIC - APRIMORAMENTO PROGRESSIVO (app.js)
 * - 100% Vanilla JS, sanitizado com textContent (anti-XSS).
 * - Compatível com CSP estrita (sem inline handlers).
 */
(function () {
  'use strict';

  const latestReport = {};

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = String(value ?? 'Indisponível');
  }

  function setPair(key, value) {
    setText('fp-' + key, value);
    setText('sec-' + key, value);
  }

  // Fallback FNV-1a (para testes locais em file:// onde Web Crypto pode ser restrito)
  function fnv1aHash(str) {
    let hash = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) {
      hash ^= str.charCodeAt(i);
      hash += (hash << 1) + (hash << 4) + (hash << 7) + (hash << 8) + (hash << 24);
    }
    return ('0000000' + (hash >>> 0).toString(16)).slice(-8).toUpperCase();
  }

  async function computeSha256(str) {
    if (window.crypto && window.crypto.subtle) {
      try {
        const bytes = new TextEncoder().encode(str);
        const digest = await window.crypto.subtle.digest('SHA-256', bytes);
        return Array.from(new Uint8Array(digest))
          .map((b) => b.toString(16).padStart(2, '0'))
          .join('')
          .toUpperCase();
      } catch (_) {
        // Segue para fallback local
      }
    }
    return 'LOCAL-' + fnv1aHash(str) + '-' + fnv1aHash(str.split('').reverse().join(''));
  }

  // Busca IP Público: prioriza Cloudflare Same-Origin (/cdn-cgi/trace), fallback para ipify
  async function detectPublicIp() {
    setPair('ip', 'Consultando borda...');
    setPair('edge', 'Verificando...');

    const fetchWithTimeout = (url, ms) => {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), ms);
      return fetch(url, { signal: controller.signal, cache: 'no-store' })
        .finally(() => clearTimeout(timer));
    };

    // 1) Tentativa nativa Cloudflare (mesmo domínio, zero terceiros)
    if (window.location.protocol.startsWith('http')) {
      try {
        const res = await fetchWithTimeout('/cdn-cgi/trace', 3000);
        if (res.ok) {
          const text = await res.text();
          const data = {};
          text.trim().split('\n').forEach((line) => {
            const idx = line.indexOf('=');
            if (idx > 0) data[line.slice(0, idx)] = line.slice(idx + 1);
          });
          if (data.ip) {
            const edgeInfo = [data.loc, data.colo ? `POP ${data.colo}` : '', data.tls, data.http]
              .filter(Boolean)
              .join(' • ');
            setPair('ip', data.ip);
            setPair('edge', edgeInfo || 'Cloudflare Edge');
            latestReport.ip = data.ip;
            latestReport.edge = edgeInfo;
            return data.ip;
          }
        }
      } catch (_) {
        // Segue para fallback (ex.: ambiente local sem Cloudflare)
      }
    }

    // 2) Fallback para testes locais ou hospedagem sem proxy Cloudflare
    try {
      const res = await fetchWithTimeout('https://api64.ipify.org?format=json', 3500);
      if (res.ok) {
        const json = await res.json();
        if (json && json.ip) {
          setPair('ip', json.ip);
          setPair('edge', 'API Pública (Modo Local/Direto)');
          latestReport.ip = json.ip;
          latestReport.edge = 'ipify';
          return json.ip;
        }
      }
    } catch (_) {
      // Bloqueado por firewall/adblocker/offline
    }

    setPair('ip', 'Protegido / Offline');
    setPair('edge', 'Consulta bloqueada pelo cliente');
    latestReport.ip = 'Protegido / Offline';
    return 'IP-MASKED';
  }

  function detectWebGLGpu() {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) return 'WebGL Desativado';
      const dbg = gl.getExtension('WEBGL_debug_renderer_info');
      if (dbg) {
        return gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || 'GPU Genérica';
      }
      return gl.getParameter(gl.RENDERER) || 'GPU Mascarada';
    } catch (_) {
      return 'Bloqueado (Anti-FP)';
    }
  }

  function detectCanvasHash() {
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
    } catch (_) {
      return 'Protegido (Anti-FP)';
    }
  }

  async function collectFingerprint() {
    const ua = navigator.userAgent || 'Desconhecido';
    setPair('user-agent', ua);

    let browser = 'Desconhecido';
    if (ua.includes('Firefox')) browser = 'Mozilla Firefox';
    else if (ua.includes('OPR') || ua.includes('Opera')) browser = 'Opera';
    else if (ua.includes('Edg')) browser = 'Microsoft Edge';
    else if (ua.includes('Chrome')) browser = 'Chrome / Chromium';
    else if (ua.includes('Safari')) browser = 'Apple Safari';
    setPair('browser', browser);

    let os = 'Unix-like / Outro';
    if (ua.includes('Win')) os = 'Windows';
    else if (ua.includes('Android')) os = 'Android';
    else if (ua.includes('iPhone') || ua.includes('iPad')) os = 'iOS';
    else if (ua.includes('Mac')) os = 'macOS';
    else if (ua.includes('Linux')) os = 'GNU/Linux';
    setPair('os', os);

    const cores = navigator.hardwareConcurrency ? `${navigator.hardwareConcurrency} núcleos` : 'Restrito';
    const ram = navigator.deviceMemory ? `~${navigator.deviceMemory} GB` : 'Restrito pelo Browser';
    const gpu = detectWebGLGpu();
    setPair('cores', cores);
    setPair('memory', ram);
    setPair('gpu', gpu);

    const res = `${window.screen.width} x ${window.screen.height} px`;
    const viewport = `${window.innerWidth} x ${window.innerHeight} px`;
    const dpr = `${(window.devicePixelRatio || 1).toFixed(2)}x`;
    const depth = `${window.screen.colorDepth || 24} bits`;
    setPair('resolution', res);
    setPair('viewport', viewport);
    setPair('dpr', dpr);
    setPair('colordepth', depth);

    let tz = 'UTC';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } catch (_) {}
    const langs = navigator.languages ? navigator.languages.slice(0, 3).join(', ') : (navigator.language || 'pt-BR');
    const dnt = navigator.doNotTrack === '1' || window.doNotTrack === '1' ? 'ATIVO (1)' : 'INATIVO (0)';
    setPair('tz', tz);
    setPair('language', langs);
    setPair('dnt', dnt);

    const conn = navigator.connection;
    const netType = conn && conn.effectiveType ? conn.effectiveType.toUpperCase() : (navigator.onLine ? 'Online' : 'Offline');
    const rtt = conn && typeof conn.rtt === 'number' ? `${conn.rtt} ms` : 'Não divulgado';
    const proto = window.location.protocol === 'https:' ? 'HTTPS Seguro' : window.location.protocol.replace(':', '').toUpperCase();
    setPair('connection', `${netType} (${rtt})`);
    setPair('protocol', proto);

    const cookies = navigator.cookieEnabled ? 'HABILITADO' : 'BLOQUEADO';
    const webdriver = navigator.webdriver ? 'SIM (Automação)' : 'NÃO (Humano)';
    const touch = ('ontouchstart' in window || navigator.maxTouchPoints > 0) ? 'SIM' : 'NÃO';
    const canvasHash = detectCanvasHash();
    setPair('cookies', cookies);
    setPair('webdriver', webdriver);
    setPair('touch', touch);
    setPair('canvas', canvasHash);

    const ipValue = await detectPublicIp();

    Object.assign(latestReport, {
      timestamp: new Date().toISOString(),
      ip: ipValue,
      browser,
      os,
      cores,
      ram,
      gpu,
      resolution: res,
      timezone: tz,
      languages: langs,
      cookies,
      dnt,
      webdriver,
      canvasHash
    });

    const entropy = `${ua}|${os}|${cores}|${gpu}|${res}|${tz}|${langs}|${canvasHash}`;
    const sha = await computeSha256(entropy);
    const formatted = sha.length > 32 ? `${sha.slice(0, 16)}...${sha.slice(-16)}` : sha;
    latestReport.fingerprintSha256 = sha;
    setPair('hash', formatted);
  }

  function initSocWidget() {
    const socSection = document.getElementById('soc-terminal-section');
    if (!socSection) return;

    collectFingerprint();

    const dock = document.getElementById('soc-lateral-dock');
    const dockBtn = document.getElementById('soc-lateral-btn');
    const overlay = document.getElementById('soc-terminal-modal-overlay');
    const closeBtns = [
      document.getElementById('soc-btn-close'),
      document.getElementById('soc-btn-close-dot'),
      document.getElementById('btn-close-and-hide')
    ];
    const minBtns = [
      document.getElementById('soc-btn-minimize'),
      document.getElementById('btn-minimize-terminal')
    ];
    const refreshBtns = [
      document.getElementById('btn-refresh-fp'),
      document.getElementById('btn-refresh-section-fp')
    ];
    const reactivateBtn = document.getElementById('btn-reactivate-lateral');
    const copyBtns = [
      document.getElementById('btn-copy-fp'),
      document.getElementById('btn-copy-section-fp')
    ];

    const openModal = () => overlay && overlay.classList.remove('hidden');
    const minimizeModal = () => overlay && overlay.classList.add('hidden');
    const closeAndDockToBottom = () => {
      minimizeModal();
      if (dock) dock.classList.add('hidden');
      socSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
      socSection.classList.add('highlight');
      setTimeout(() => socSection.classList.remove('highlight'), 3800);
    };

    if (dockBtn) dockBtn.addEventListener('click', openModal);
    minBtns.forEach((b) => b && b.addEventListener('click', minimizeModal));
    closeBtns.forEach((b) => b && b.addEventListener('click', closeAndDockToBottom));

    if (overlay) {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) minimizeModal();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && overlay && !overlay.classList.contains('hidden')) {
        minimizeModal();
      }
    });

    if (reactivateBtn && dock) {
      reactivateBtn.addEventListener('click', () => {
        dock.classList.remove('hidden');
        const original = reactivateBtn.textContent;
        reactivateBtn.textContent = '✓ Badge Reativado';
        setTimeout(() => { reactivateBtn.textContent = original; }, 2000);
      });
    }

    refreshBtns.forEach((b) => {
      if (b) {
        b.addEventListener('click', () => {
          setPair('hash', 'Recalculando...');
          setTimeout(collectFingerprint, 200);
        });
      }
    });

    copyBtns.forEach((b) => {
      if (b && navigator.clipboard) {
        b.addEventListener('click', async () => {
          const original = b.textContent;
          try {
            await navigator.clipboard.writeText(JSON.stringify(latestReport, null, 2));
            b.textContent = '✓ JSON Copiado';
          } catch (_) {
            b.textContent = 'Erro ao copiar';
          }
          setTimeout(() => { b.textContent = original; }, 2000);
        });
      }
    });

    window.addEventListener('resize', () => {
      setPair('viewport', `${window.innerWidth} x ${window.innerHeight} px`);
    });
  }

  // Filtros progressivos para Eventos e Projetos (não interferem no modo No-JS)
  function initFilters() {
    const filterButtons = document.querySelectorAll('[data-filter-btn]');
    const items = document.querySelectorAll('[data-category]');
    const searchInput = document.getElementById('live-search');

    if (!filterButtons.length && !searchInput) return;

    let activeCategory = 'all';

    function applyFilter() {
      const term = searchInput ? searchInput.value.trim().toLowerCase() : '';
      items.forEach((card) => {
        const cats = (card.getAttribute('data-category') || '').toLowerCase();
        const text = card.textContent.toLowerCase();
        const matchCat = activeCategory === 'all' || cats.includes(activeCategory);
        const matchTerm = !term || text.includes(term);
        card.classList.toggle('hidden', !(matchCat && matchTerm));
      });
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        activeCategory = btn.getAttribute('data-filter-btn') || 'all';
        filterButtons.forEach((b) => b.classList.remove('btn-active'));
        btn.classList.add('btn-active');
        applyFilter();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', applyFilter);
      const form = searchInput.closest('form');
      if (form) form.addEventListener('submit', (e) => e.preventDefault());
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initSocWidget();
    initFilters();
  });
})();
