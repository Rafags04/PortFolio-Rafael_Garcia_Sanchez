/**
 * RafaOS — Arranque limpio estilo macOS, ventanas flotantes movibles/redimensionables,
 * selector de fondos nativos de Mac, Dock con lupa, Spotlight ⌘K y vista previa del CV.
 */
(function () {
  const Portfolio = window.Portfolio || {};
  if (typeof Portfolio.getProfile !== 'function' || typeof Portfolio.getStrings !== 'function') return;

  const WALLPAPERS = {
    alpine: 'wpAlpine',
    studio: 'wpStudio',
    'big-sur': 'wpBigSur',
    monterey: 'wpMonterey',
    mojave: 'wpMojave'
  };

  const state = {
    techFilter: 'all',
    activeWinId: '',
    topZ: 20,
    geometries: new Map(),
    spotlightSelectedIndex: 0
  };

  function P() {
    return Portfolio.getProfile();
  }
  function S() {
    return Portfolio.getStrings();
  }
  function L() {
    return Portfolio.getLang();
  }

  function tpl(str, vars) {
    return Object.entries(vars).reduce(
      (acc, [k, v]) => acc.replace(`{${k}}`, String(v)),
      str
    );
  }

  let toastTimer = null;
  function showToast(message) {
    const toastEl = document.getElementById('toast-notification');
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3000);
  }

  async function copyToClipboard(text, label) {
    const msg = tpl(S().toastCopied, { label, val: text });
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(text);
      } else {
        throw new Error('Clipboard unavailable');
      }
      showToast(msg);
    } catch {
      const temp = document.createElement('input');
      temp.value = text;
      document.body.appendChild(temp);
      temp.select();
      try {
        document.execCommand('copy');
        showToast(msg);
      } catch {
        showToast(`${label}: ${text}`);
      }
      document.body.removeChild(temp);
    }
  }

  function createContactIcon(type) {
    const ns = 'http://www.w3.org/2000/svg';
    const isCopy = type === 'copy';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', isCopy ? '14' : '16');
    svg.setAttribute('height', isCopy ? '14' : '16');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');

    const shapesByType = {
      phone: [
        ['path', { d: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z' }]
      ],
      email: [
        ['rect', { width: '20', height: '16', x: '2', y: '4', rx: '2' }],
        ['path', { d: 'm22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7' }]
      ],
      location: [
        ['path', { d: 'M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z' }],
        ['circle', { cx: '12', cy: '10', r: '3' }]
      ],
      linkedin: [
        ['path', { d: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z' }],
        ['rect', { width: '4', height: '12', x: '2', y: '9' }],
        ['circle', { cx: '4', cy: '4', r: '2' }]
      ],
      github: [
        ['path', { d: 'M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4' }],
        ['path', { d: 'M9 18c-4.51 2-5-2-7-2' }]
      ],
      download: [
        ['path', { d: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4' }],
        ['polyline', { points: '7 10 12 15 17 10' }],
        ['line', { x1: '12', x2: '12', y1: '15', y2: '3' }]
      ],
      cv: [
        ['path', { d: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z' }],
        ['polyline', { points: '14 2 14 8 20 8' }],
        ['line', { x1: '16', x2: '8', y1: '13', y2: '13' }],
        ['line', { x1: '16', x2: '8', y1: '17', y2: '17' }]
      ],
      copy: [
        ['rect', { width: '14', height: '14', x: '8', y: '8', rx: '2', ry: '2' }],
        ['path', { d: 'M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2' }]
      ]
    };

    for (const [tag, attrs] of shapesByType[type] || []) {
      const node = document.createElementNS(ns, tag);
      for (const [k, v] of Object.entries(attrs)) {
        node.setAttribute(k, v);
      }
      svg.appendChild(node);
    }
    return svg;
  }

  /* ------------------------------------------------------------------------
     GESTOR DE VENTANAS LIBRES FLOTANTES (arrastrar, redimensionar, mosaico)
     ------------------------------------------------------------------------ */
  function isDesktopMode() {
    return window.innerWidth >= 768;
  }

  function getAppLabelForWin(winId) {
    const s = S();
    const map = {
      about: s.appAboutName,
      projects: s.appProjectsName,
      experience: s.appExpName,
      education: s.appEduName,
      tech: s.appTechName,
      contact: s.appContactName,
      terminal: s.appTerminalName
    };
    return map[winId] || s.menuFinder || 'Finder';
  }

  function updateMenubarActiveApp() {
    const el = document.getElementById('menubar-active-app');
    if (el) el.textContent = getAppLabelForWin(state.activeWinId);
  }

  function updateDesktopAndDockState() {
    const desktopEl = document.getElementById('desktop-stage');
    const anyOpen = Array.from(document.querySelectorAll('.mac-window')).some((w) => !w.hidden);
    if (desktopEl) desktopEl.classList.toggle('has-open-window', anyOpen);

    document.querySelectorAll('#mac-dock .dock-item[data-dock-target]').forEach((btn) => {
      const targetId = btn.getAttribute('data-dock-target');
      const winEl = document.querySelector(`.mac-window[data-window="${targetId}"]`);
      btn.classList.toggle('is-open', Boolean(winEl && !winEl.hidden));
    });
  }

  function getDefaultGeometry(winId) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const defaults = {
      about: { width: 540, height: 390, x: Math.round(vw * 0.08), y: 74 },
      projects: { width: 860, height: 560, x: Math.max(24, vw - 900), y: 76 },
      experience: { width: 560, height: 470, x: Math.round(vw * 0.1), y: 96 },
      education: { width: 620, height: 520, x: Math.round(vw * 0.14), y: 112 },
      tech: { width: 600, height: 530, x: Math.max(24, vw - 645), y: 108 },
      contact: { width: 410, height: 350, x: Math.round((vw - 410) / 2), y: 158 },
      terminal: { width: 620, height: 420, x: Math.round((vw - 620) / 2), y: 112 }
    };
    const base = defaults[winId] || { width: 520, height: 400, x: 80, y: 90 };
    const width = Math.min(base.width, vw - 24);
    const height = Math.min(base.height, vh - 134);
    const x = Math.max(12, Math.min(base.x, vw - width - 12));
    const y = Math.max(38, Math.min(base.y, vh - height - 92));
    return { x, y, width, height };
  }

  function applyWindowGeometry(winEl, geom) {
    if (!winEl) return;
    if (!isDesktopMode() || winEl.classList.contains('is-maximized')) {
      winEl.style.left = '';
      winEl.style.top = '';
      winEl.style.width = '';
      winEl.style.height = '';
      return;
    }
    winEl.style.left = `${geom.x}px`;
    winEl.style.top = `${geom.y}px`;
    winEl.style.width = `${geom.width}px`;
    if (geom.height) {
      winEl.style.height = `${geom.height}px`;
    } else {
      winEl.style.height = '';
    }
  }

  function syncUrlHash(target) {
    if (window.location.protocol !== 'http:' && window.location.protocol !== 'https:') return;
    try {
      const nextHash = target ? `#${target}` : '';
      if (window.location.hash === nextHash) return;
      const nextUrl = `${window.location.pathname}${window.location.search}${nextHash}`;
      window.history.replaceState(null, '', nextUrl);
    } catch {
      // Ignorar si replaceState no está permitido
    }
  }

  function focusWindow(winId) {
    const targetWin = document.querySelector(`.mac-window[data-window="${winId}"]`);
    if (!targetWin || targetWin.hidden) return;
    document.querySelectorAll('.mac-window').forEach((w) => w.classList.remove('is-focused'));
    state.topZ += 1;
    targetWin.style.zIndex = String(state.topZ);
    targetWin.classList.add('is-focused');
    state.activeWinId = winId;
    updateMenubarActiveApp();
    syncUrlHash(winId);
  }

  function closeOrMinimizeWindow(winEl) {
    if (!winEl) return;
    winEl.classList.remove('is-maximized', 'is-focused');
    winEl.hidden = true;
    updateDesktopAndDockState();

    const visibleWins = Array.from(document.querySelectorAll('.mac-window')).filter((w) => !w.hidden);
    if (visibleWins.length > 0) {
      visibleWins.sort((a, b) => Number(b.style.zIndex || 0) - Number(a.style.zIndex || 0));
      focusWindow(visibleWins[0].getAttribute('data-window'));
    } else {
      state.activeWinId = '';
      updateMenubarActiveApp();
      syncUrlHash('');
    }
  }

  function toggleMaximizeWindow(winEl) {
    if (!winEl) return;
    const winId = winEl.getAttribute('data-window');
    focusWindow(winId);
    const willMax = !winEl.classList.contains('is-maximized');
    winEl.classList.toggle('is-maximized', willMax);
    if (willMax) {
      winEl.style.left = '';
      winEl.style.top = '';
      winEl.style.width = '';
      winEl.style.height = '';
    } else {
      const geom = state.geometries.get(winId) || getDefaultGeometry(winId);
      state.geometries.set(winId, geom);
      applyWindowGeometry(winEl, geom);
    }
  }

  function openOrFocusWindow(winId) {
    const winEl = document.querySelector(`.mac-window[data-window="${winId}"]`);
    if (!winEl) return;
    const wasHidden = winEl.hidden;
    winEl.hidden = false;

    if (isDesktopMode()) {
      let geom = state.geometries.get(winId);
      if (!geom) {
        geom = getDefaultGeometry(winId);
        state.geometries.set(winId, geom);
      }
      applyWindowGeometry(winEl, geom);
    } else {
      applyWindowGeometry(winEl, {});
      if (wasHidden) {
        winEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }

    updateDesktopAndDockState();
    focusWindow(winId);
    if (winId === 'terminal') {
      requestAnimationFrame(() => document.getElementById('terminal-input')?.focus());
    }
  }

  function tileAllWindows(announce = true) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const padX = 16;
    const gap = 12;
    const topStart = 40;
    const bottomReserve = 86;

    if (isDesktopMode()) {
      const availW = vw - padX * 2;
      const availH = vh - topStart - bottomReserve;
      const topH = Math.max(240, Math.round((availH - gap) * 0.49));
      const botH = Math.max(220, availH - topH - gap);

      const aboutW = Math.round((availW - gap * 2) * 0.34);
      const termW = Math.round((availW - gap * 2) * 0.25);
      const projW = availW - aboutW - termW - gap * 2;

      const expW = Math.round((availW - gap * 3) * 0.26);
      const eduW = Math.round((availW - gap * 3) * 0.28);
      const ghW = Math.round((availW - gap * 3) * 0.26);
      const contW = availW - expW - eduW - ghW - gap * 3;

      const tiled = {
        about: { x: padX, y: topStart, width: aboutW, height: topH },
        terminal: { x: padX + aboutW + gap, y: topStart, width: termW, height: topH },
        projects: { x: padX + aboutW + termW + gap * 2, y: topStart, width: projW, height: topH },
        experience: { x: padX, y: topStart + topH + gap, width: expW, height: botH },
        education: { x: padX + expW + gap, y: topStart + topH + gap, width: eduW, height: botH },
        tech: { x: padX + expW + eduW + gap * 2, y: topStart + topH + gap, width: ghW, height: botH },
        contact: { x: padX + expW + eduW + ghW + gap * 3, y: topStart + topH + gap, width: contW, height: botH }
      };

      Object.entries(tiled).forEach(([id, geom]) => {
        const winEl = document.querySelector(`.mac-window[data-window="${id}"]`);
        if (!winEl) return;
        winEl.hidden = false;
        winEl.classList.remove('is-maximized');
        state.geometries.set(id, geom);
        applyWindowGeometry(winEl, geom);
      });
    } else {
      document.querySelectorAll('.mac-window').forEach((winEl) => {
        winEl.hidden = false;
        winEl.classList.remove('is-maximized');
        applyWindowGeometry(winEl, {});
      });
    }

    updateDesktopAndDockState();
    focusWindow('about');
    if (announce) showToast(S().toastTiled);
  }

  function minimizeAllWindows() {
    document.querySelectorAll('.mac-window').forEach((winEl) => {
      winEl.classList.remove('is-maximized', 'is-focused');
      winEl.hidden = true;
    });
    updateDesktopAndDockState();
    state.activeWinId = '';
    updateMenubarActiveApp();
    syncUrlHash('');
  }

  function setupWindowManager() {
    document.querySelectorAll('.mac-window[data-window]').forEach((winEl) => {
      const winId = winEl.getAttribute('data-window');
      const titlebar = winEl.querySelector('.mac-titlebar');
      const resizeHandle = winEl.querySelector('.mac-resize-handle');

      winEl.addEventListener('pointerdown', () => focusWindow(winId));

      winEl.querySelectorAll('.tl-btn[data-win-action]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const action = btn.getAttribute('data-win-action');
          if (action === 'close' || action === 'min') {
            closeOrMinimizeWindow(winEl);
          } else if (action === 'zoom') {
            toggleMaximizeWindow(winEl);
          }
        });
      });

      if (titlebar) {
        titlebar.addEventListener('dblclick', (e) => {
          if (e.target.closest('button, a, .mac-segmented')) return;
          toggleMaximizeWindow(winEl);
        });

        let dragState = null;

        titlebar.addEventListener('pointerdown', (e) => {
          if (!isDesktopMode() || winEl.classList.contains('is-maximized')) return;
          if (e.button !== 0 || e.target.closest('button, a, .mac-segmented')) return;

          focusWindow(winId);
          const rect = winEl.getBoundingClientRect();
          const curGeom = state.geometries.get(winId) || {
            x: Math.round(rect.left),
            y: Math.round(rect.top),
            width: Math.round(rect.width),
            height: Math.round(rect.height)
          };
          state.geometries.set(winId, curGeom);

          dragState = {
            pointerId: e.pointerId,
            startX: e.clientX,
            startY: e.clientY,
            origX: curGeom.x,
            origY: curGeom.y,
            width: curGeom.width
          };
          titlebar.setPointerCapture?.(e.pointerId);
        });

        titlebar.addEventListener('pointermove', (e) => {
          if (!dragState || e.pointerId !== dragState.pointerId) return;
          const vw = window.innerWidth;
          const vh = window.innerHeight;
          const nextX = Math.max(
            -dragState.width + 140,
            Math.min(dragState.origX + (e.clientX - dragState.startX), vw - 140)
          );
          const nextY = Math.max(
            34,
            Math.min(dragState.origY + (e.clientY - dragState.startY), vh - 96)
          );
          const cur = state.geometries.get(winId) || {};
          cur.x = Math.round(nextX);
          cur.y = Math.round(nextY);
          state.geometries.set(winId, cur);
          winEl.style.left = `${cur.x}px`;
          winEl.style.top = `${cur.y}px`;
        });

        const endDrag = (e) => {
          if (!dragState || e.pointerId !== dragState.pointerId) return;
          titlebar.releasePointerCapture?.(e.pointerId);
          dragState = null;
        };
        titlebar.addEventListener('pointerup', endDrag);
        titlebar.addEventListener('pointercancel', endDrag);
      }

      if (resizeHandle) {
        let resizeState = null;

        resizeHandle.addEventListener('pointerdown', (e) => {
          if (!isDesktopMode() || winEl.classList.contains('is-maximized')) return;
          if (e.button !== 0) return;
          e.stopPropagation();
          focusWindow(winId);
          const rect = winEl.getBoundingClientRect();
          const curGeom = state.geometries.get(winId) || {
            x: Math.round(rect.left),
            y: Math.round(rect.top),
            width: Math.round(rect.width),
            height: Math.round(rect.height)
          };
          state.geometries.set(winId, curGeom);

          resizeState = {
            pointerId: e.pointerId,
            startX: e.clientX,
            startY: e.clientY,
            origW: rect.width,
            origH: rect.height,
            winX: curGeom.x,
            winY: curGeom.y
          };
          resizeHandle.setPointerCapture?.(e.pointerId);
        });

        resizeHandle.addEventListener('pointermove', (e) => {
          if (!resizeState || e.pointerId !== resizeState.pointerId) return;
          const maxW = Math.max(320, window.innerWidth - Math.max(12, resizeState.winX) - 12);
          const maxH = Math.max(220, window.innerHeight - resizeState.winY - 84);
          const nextW = Math.round(Math.max(320, Math.min(resizeState.origW + (e.clientX - resizeState.startX), maxW)));
          const nextH = Math.round(Math.max(220, Math.min(resizeState.origH + (e.clientY - resizeState.startY), maxH)));
          const cur = state.geometries.get(winId) || {};
          cur.width = nextW;
          cur.height = nextH;
          state.geometries.set(winId, cur);
          winEl.style.width = `${nextW}px`;
          winEl.style.height = `${nextH}px`;
        });

        const endResize = (e) => {
          if (!resizeState || e.pointerId !== resizeState.pointerId) return;
          resizeHandle.releasePointerCapture?.(e.pointerId);
          resizeState = null;
        };
        resizeHandle.addEventListener('pointerup', endResize);
        resizeHandle.addEventListener('pointercancel', endResize);
      }
    });

    window.addEventListener('resize', () => {
      updateMenubarClock();
      document.querySelectorAll('.mac-window[data-window]').forEach((winEl) => {
        if (winEl.hidden) return;
        const winId = winEl.getAttribute('data-window');
        const geom = state.geometries.get(winId);
        if (geom) applyWindowGeometry(winEl, geom);
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      const anyModalOpen = Array.from(document.querySelectorAll('.modal-backdrop')).some((m) => !m.hidden);
      if (anyModalOpen) return;
      const maxWin = document.querySelector('.mac-window.is-maximized');
      if (maxWin) {
        const winId = maxWin.getAttribute('data-window');
        maxWin.classList.remove('is-maximized');
        const geom = state.geometries.get(winId) || getDefaultGeometry(winId);
        state.geometries.set(winId, geom);
        applyWindowGeometry(maxWin, geom);
      }
    });

    updateDesktopAndDockState();
  }

  /* ------------------------------------------------------------------------
     ICONOS DEL ESCRITORIO, DOCK, MENÚ VENTANA Y FONDOS DE MAC
     ------------------------------------------------------------------------ */
  function setWallpaper(wallpaperId, announce = false) {
    const validId = Object.prototype.hasOwnProperty.call(WALLPAPERS, wallpaperId) ? wallpaperId : 'alpine';
    const ext = 'svg';
    document.documentElement.style.setProperty('--wallpaper-url', `url('./assets/wallpapers/${validId}.${ext}')`);

    document.querySelectorAll('#wallpaper-dropdown [data-wallpaper]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-wallpaper') === validId);
    });

    try {
      localStorage.setItem('portfolio_wallpaper_v2', validId);
    } catch {
      // Ignorar
    }

    if (announce) {
      const name = S()[WALLPAPERS[validId]] || validId;
      showToast(tpl(S().toastWallpaper, { name }));
    }
  }

  function setupDockDesktopAndMenus(cvModal) {
    const dock = document.getElementById('mac-dock');
    if (dock) {
      dock.querySelectorAll('.dock-item[data-dock-target]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const target = btn.getAttribute('data-dock-target');
          if (target) openOrFocusWindow(target);
        });
      });

      const phoneLink = document.getElementById('dock-phone-link');
      if (phoneLink) {
        phoneLink.addEventListener('click', (e) => {
          Portfolio.Marketing?.trackEvent('conversion_contact_intent', { channel: 'phone_dock' });
          if (window.matchMedia?.('(pointer: fine)').matches) {
            e.preventDefault();
            copyToClipboard(P().contact.phone, S().contactPhoneLabel);
          }
        });
      }

      const emailLink = document.getElementById('dock-email-link');
      if (emailLink) {
        emailLink.addEventListener('click', (e) => {
          Portfolio.Marketing?.trackEvent('conversion_contact_intent', { channel: 'email_dock' });
          if (window.matchMedia?.('(pointer: fine)').matches) {
            e.preventDefault();
            copyToClipboard(P().contact.email, S().contactEmailLabel);
          }
        });
      }

      document.getElementById('dock-linkedin-link')?.addEventListener('click', () => {
        Portfolio.Marketing?.trackEvent('conversion_contact_intent', { channel: 'linkedin_dock' });
      });
      document.getElementById('dock-github-link')?.addEventListener('click', () => {
        Portfolio.Marketing?.trackEvent('conversion_contact_intent', { channel: 'github_dock' });
      });

      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const fine = window.matchMedia?.('(pointer: fine)').matches;
      if (fine && !reduced) {
        const items = Array.from(dock.querySelectorAll('.dock-item'));
        dock.addEventListener(
          'pointermove',
          (event) => {
            if (!isDesktopMode()) return;
            items.forEach((item) => {
              const r = item.getBoundingClientRect();
              const center = r.left + r.width / 2;
              const dist = Math.abs(event.clientX - center);
              const factor = Math.max(0, 1 - dist / 115);
              item.style.setProperty('--dock-scale', (1 + factor * 0.28).toFixed(3));
            });
          },
          { passive: true }
        );
        dock.addEventListener('pointerleave', () => {
          items.forEach((item) => item.style.setProperty('--dock-scale', '1'));
        });
      }
    }

    // Menús desplegables Ventana y Fondo
    const menuPairs = [
      { btn: document.getElementById('btn-window-menu'), drop: document.getElementById('window-dropdown') },
      { btn: document.getElementById('btn-wallpaper-menu'), drop: document.getElementById('wallpaper-dropdown') }
    ];

    const closeAllMenus = () => {
      menuPairs.forEach(({ btn, drop }) => {
        if (drop) drop.hidden = true;
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
    };

    menuPairs.forEach(({ btn, drop }) => {
      if (!btn || !drop) return;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const willOpen = drop.hidden;
        closeAllMenus();
        drop.hidden = !willOpen;
        btn.setAttribute('aria-expanded', String(willOpen));
      });
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.menubar-menu-wrap')) {
        closeAllMenus();
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllMenus();
    });

    document.getElementById('menu-act-tile')?.addEventListener('click', () => {
      closeAllMenus();
      tileAllWindows(true);
    });
    document.getElementById('menu-act-show-all')?.addEventListener('click', () => {
      closeAllMenus();
      tileAllWindows(false);
    });
    document.getElementById('menu-act-min-all')?.addEventListener('click', () => {
      closeAllMenus();
      minimizeAllWindows();
    });
    document.getElementById('menu-act-cv')?.addEventListener('click', closeAllMenus);

    document.querySelectorAll('#wallpaper-dropdown [data-wallpaper]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-wallpaper');
        closeAllMenus();
        if (id) setWallpaper(id, true);
      });
    });

    let initialWp = 'alpine';
    try {
      const savedWp = localStorage.getItem('portfolio_wallpaper_v2');
      if (savedWp && WALLPAPERS[savedWp]) initialWp = savedWp;
    } catch {
      // Ignorar
    }
    setWallpaper(initialWp, false);
  }

  function updateMenubarClock() {
    const clockEl = document.getElementById('menubar-clock');
    if (!clockEl) return;
    const now = new Date();
    const locale = L() === 'en' ? 'en-GB' : 'es-ES';
    const compact = window.innerWidth <= 420;
    const opts = compact
      ? { hour: '2-digit', minute: '2-digit' }
      : { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' };
    clockEl.textContent = new Intl.DateTimeFormat(locale, opts).format(now);
    clockEl.setAttribute('datetime', now.toISOString());
  }

  /* ------------------------------------------------------------------------
     RENDER DE CONTENIDO (WIDGET + HERO, PROYECTOS + DGT, FORMACIÓN, CONTACTO, CV)
     ------------------------------------------------------------------------ */
  function renderHero() {
    const profile = P();
    const s = S();
    const avatarEl = document.getElementById('hero-avatar');
    const nameEl = document.getElementById('hero-name');
    const roleEl = document.getElementById('hero-role');
    const aboutEl = document.getElementById('hero-about');
    const ghLink = document.getElementById('hero-github-link');
    const downloadCvBtn = document.getElementById('btn-download-cv');
    const openCvBtn = document.getElementById('btn-open-cv');
    const menuCvLink = document.getElementById('menu-act-cv');

    const wAvatar = document.getElementById('widget-avatar');
    const wName = document.getElementById('widget-name');
    const wRole = document.getElementById('widget-role');
    const wAvail = document.getElementById('widget-availability-text');
    const wSummary = document.getElementById('widget-summary');
    const wDownloadCv = document.getElementById('widget-btn-download-cv');

    const altText = L() === 'en' ? `Portrait of ${profile.name}` : `Retrato de ${profile.name}`;
    if (avatarEl && profile.avatar) {
      if (avatarEl.previousElementSibling?.tagName === 'SOURCE' && profile.avatarWebp) {
        avatarEl.previousElementSibling.srcset = profile.avatarWebp;
      }
      avatarEl.src = profile.avatar;
      avatarEl.alt = altText;
    }
    if (wAvatar && profile.avatar) {
      if (wAvatar.previousElementSibling?.tagName === 'SOURCE' && profile.avatarWebp) {
        wAvatar.previousElementSibling.srcset = profile.avatarWebp;
      }
      wAvatar.src = profile.avatar;
      wAvatar.alt = altText;
    }
    if (nameEl) nameEl.textContent = profile.name;
    if (wName) wName.textContent = profile.name;
    if (roleEl) roleEl.textContent = `${profile.role} · ${profile.institution}`;
    if (wRole) wRole.textContent = profile.role;
    if (wAvail && profile.availability) wAvail.textContent = profile.availability;
    if (wSummary && profile.widgetSummary) wSummary.textContent = profile.widgetSummary;
    if (wDownloadCv && profile.contact.cvPdfUrl) wDownloadCv.href = profile.contact.cvPdfUrl;
    if (aboutEl) aboutEl.textContent = profile.about;

    const faqList = document.getElementById('about-faq-list');
    if (faqList && Array.isArray(profile.faq)) {
      faqList.textContent = '';
      for (const item of profile.faq) {
        const details = document.createElement('details');
        details.className = 'about-faq-item';
        const summary = document.createElement('summary');
        summary.className = 'about-faq-q';
        summary.textContent = item.q;
        const answer = document.createElement('p');
        answer.className = 'about-faq-a';
        answer.textContent = item.a;
        details.append(summary, answer);
        faqList.appendChild(details);
      }
    }

    if (downloadCvBtn) {
      if (profile.contact.cvPdfUrl) downloadCvBtn.href = profile.contact.cvPdfUrl;
      downloadCvBtn.textContent = '';
      downloadCvBtn.append(
        createContactIcon('download'),
        document.createTextNode(s.heroDownloadCv)
      );
    }
    if (menuCvLink && profile.contact.cvPdfUrl) {
      menuCvLink.href = profile.contact.cvPdfUrl;
    }
    if (openCvBtn) {
      openCvBtn.textContent = '';
      openCvBtn.append(
        createContactIcon('cv'),
        document.createTextNode(s.heroOpenCv)
      );
    }
    if (ghLink) {
      ghLink.href = profile.contact.githubUrl;
      ghLink.textContent = '';
      ghLink.append(
        createContactIcon('github'),
        document.createTextNode(`GitHub (@${profile.contact.githubUser})`)
      );
    }
  }

  let quickLookModal = null;

  function openQuickLook(project, opener) {
    if (!quickLookModal || !project?.image) return;
    const imgEl = document.getElementById('quicklook-img');
    const titleEl = document.getElementById('quicklook-title');
    const repoEl = document.getElementById('quicklook-repo-link');
    if (imgEl) {
      imgEl.src = project.imageWebp || project.image;
      imgEl.alt = project.imageAlt || project.title;
      imgEl.width = project.imageWidth || 1200;
      imgEl.height = project.imageHeight || 675;
    }
    if (titleEl) titleEl.textContent = project.title || S().quickLookTitle;
    if (repoEl && project.repoUrl) repoEl.href = project.repoUrl;
    quickLookModal.open(opener);
  }

  function renderProjects() {
    const profile = P();
    const s = S();
    const container = document.getElementById('projects-list');
    if (!container) return;

    const projects = profile.featuredProjects;
    container.textContent = '';

    for (const project of projects) {
      const card = document.createElement('article');
      card.className = 'project-card';
      card.id = `project-${project.id}`;

      if (project.image) {
        const mediaFrame = document.createElement('div');
        mediaFrame.className = 'project-media-frame';

        const zoomBtn = document.createElement('button');
        zoomBtn.type = 'button';
        zoomBtn.className = 'project-media-btn';
        zoomBtn.setAttribute('aria-label', `${s.quickLookHint}: ${project.title}`);

        const picture = document.createElement('picture');
        if (project.imageWebp) {
          const source = document.createElement('source');
          source.type = 'image/webp';
          source.srcset = project.imageWebp;
          picture.appendChild(source);
        }

        const img = document.createElement('img');
        img.className = 'project-media-img';
        img.src = project.image;
        img.alt = project.imageAlt || project.title;
        if (project.imageWidth) img.width = project.imageWidth;
        if (project.imageHeight) img.height = project.imageHeight;
        img.loading = 'lazy';
        img.decoding = 'async';
        picture.appendChild(img);

        const badge = document.createElement('span');
        badge.className = 'project-zoom-badge';
        badge.textContent = s.quickLookHint;

        zoomBtn.append(picture, badge);
        zoomBtn.addEventListener('click', () => openQuickLook(project, zoomBtn));

        mediaFrame.appendChild(zoomBtn);
        card.appendChild(mediaFrame);
      }

      const body = document.createElement('div');
      body.className = 'project-card-body';

      const title = document.createElement('h3');
      title.className = 'project-title';
      title.textContent = project.title;
      body.appendChild(title);

      if (project.meta) {
        const meta = document.createElement('p');
        meta.className = 'project-meta';
        meta.textContent = project.meta;
        body.appendChild(meta);
      }

      const dl = document.createElement('dl');
      dl.className = 'project-details';

      const dtProb = document.createElement('dt');
      dtProb.textContent = s.problemLabel;
      const ddProb = document.createElement('dd');
      ddProb.textContent = project.problem;

      const dtSol = document.createElement('dt');
      dtSol.textContent = s.solutionLabel;
      const ddSol = document.createElement('dd');
      ddSol.textContent = project.solution;

      dl.append(dtProb, ddProb, dtSol, ddSol);
      if (project.impact) {
        const dtImp = document.createElement('dt');
        dtImp.textContent = s.impactLabel;
        const ddImp = document.createElement('dd');
        ddImp.textContent = project.impact;
        dl.append(dtImp, ddImp);
      }

      const stackList = document.createElement('ul');
      stackList.className = 'tag-list';
      stackList.setAttribute('aria-label', `${project.title} stack`);
      for (const tech of project.stack || []) {
        const li = document.createElement('li');
        li.className = 'tag';
        li.textContent = tech;
        stackList.appendChild(li);
      }

      const links = document.createElement('div');
      links.className = 'project-links';

      const repoLink = document.createElement('a');
      repoLink.className = 'btn btn-primary btn-sm';
      repoLink.href = project.repoUrl;
      repoLink.title = project.title;
      repoLink.target = '_blank';
      repoLink.rel = 'noopener noreferrer';
      repoLink.textContent = s.repoGithubBtn;
      repoLink.addEventListener('click', () => {
        Portfolio.Marketing?.trackEvent('conversion_project_outbound', { project_id: project.id });
      });
      links.appendChild(repoLink);

      body.append(dl, stackList, links);
      card.appendChild(body);
      container.appendChild(card);
    }
  }

  function renderExperience() {
    const list = document.getElementById('experience-list');
    if (!list) return;
    list.textContent = '';

    for (const item of P().experience || []) {
      const li = document.createElement('li');
      li.className = `settings-row ${item.highlight ? 'is-featured' : ''}`;

      const period = document.createElement('span');
      period.className = 'academic-period';
      period.textContent = item.period;

      const title = document.createElement('h4');
      title.className = 'academic-title';
      title.textContent = item.title;

      const org = document.createElement('p');
      org.className = 'academic-institution';
      org.textContent = item.organization;

      li.append(period, title, org);
      if (item.summary) {
        const sum = document.createElement('p');
        sum.className = 'course-provider';
        sum.textContent = item.summary;
        li.appendChild(sum);
      }
      list.appendChild(li);
    }
  }

  function renderAcademicEducation() {
    const list = document.getElementById('academic-list');
    if (!list) return;
    list.textContent = '';

    for (const item of P().academicEducation) {
      const li = document.createElement('li');
      li.className = `settings-row ${item.highlight ? 'is-primary' : ''}`;

      const period = document.createElement('span');
      period.className = 'academic-period';
      period.textContent = item.period;

      const title = document.createElement('h4');
      title.className = 'academic-title';
      title.textContent = item.title;

      const inst = document.createElement('p');
      inst.className = 'academic-institution';
      inst.textContent = item.institution;

      li.append(period, title, inst);
      list.appendChild(li);
    }
  }

  function renderComplementaryCourses() {
    const list = document.getElementById('courses-list');
    if (!list) return;

    list.textContent = '';
    for (const course of P().complementaryCourses) {
      const li = document.createElement('li');
      li.className = `settings-row ${course.featured ? 'is-featured' : ''}`;

      const meta = document.createElement('span');
      meta.className = 'course-meta';
      meta.textContent = course.date;

      const title = document.createElement('h4');
      title.className = 'course-title';
      title.textContent = course.title;

      const provider = document.createElement('p');
      provider.className = 'course-provider';
      provider.textContent = course.provider;

      li.append(meta, title, provider);
      list.appendChild(li);
    }
  }

  function renderTechnologies() {
    const container = document.getElementById('tech-categories-list');
    if (!container) return;
    container.textContent = '';

    const categories = (P().techCategories || []).filter(
      (cat) => state.techFilter === 'all' || cat.group === state.techFilter
    );

    for (const cat of categories) {
      const box = document.createElement('div');
      box.className = 'mac-group-box';

      const h3 = document.createElement('h3');
      h3.className = 'mac-section-label';
      h3.textContent = cat.title;

      const ul = document.createElement('ul');
      ul.className = 'tech-items-list';

      for (const item of cat.items) {
        const li = document.createElement('li');
        li.className = 'tech-item-row';

        const top = document.createElement('div');
        top.className = 'tech-item-top';

        const info = document.createElement('div');
        info.className = 'tech-item-info';

        const name = document.createElement('strong');
        name.className = 'tech-item-name';
        name.textContent = item.name;

        const ctx = document.createElement('span');
        ctx.className = 'tech-item-context';
        ctx.textContent = item.context;

        info.append(name, ctx);

        const pill = document.createElement('span');
        pill.className = 'tech-level-pill';
        pill.textContent = item.level;

        top.append(info, pill);
        li.appendChild(top);

        if (item.projectId) {
          const evBtn = document.createElement('button');
          evBtn.type = 'button';
          evBtn.className = 'tech-evidence-btn';
          evBtn.textContent = S().techEvidenceBtn;
          evBtn.addEventListener('click', () => {
            openOrFocusWindow('projects');
            requestAnimationFrame(() => {
              document.getElementById(`project-${item.projectId}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            });
          });
          li.appendChild(evBtn);
        }

        ul.appendChild(li);
      }

      box.append(h3, ul);
      container.appendChild(box);
    }
  }

  function setupTechWindowInteractions() {
    document.querySelectorAll('.mac-seg-btn[data-tech-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextFilter = btn.getAttribute('data-tech-filter') || 'all';
        state.techFilter = nextFilter;
        document.querySelectorAll('.mac-seg-btn[data-tech-filter]').forEach((b) => {
          const active = b.getAttribute('data-tech-filter') === nextFilter;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });
        renderTechnologies();
      });
    });
  }

  function renderCompetencies() {
    const profile = P();

    const langList = document.getElementById('languages-list');
    if (langList) {
      langList.textContent = '';
      for (const lang of profile.languages) {
        const row = document.createElement('div');
        row.className = 'language-row';

        const head = document.createElement('div');
        head.className = 'language-head';
        const strong = document.createElement('strong');
        strong.textContent = lang.name;
        const level = document.createElement('span');
        level.className = 'language-level';
        level.textContent = lang.level;
        head.append(strong, level);

        const track = document.createElement('div');
        track.className = 'language-bar-track';
        const fill = document.createElement('div');
        fill.className = 'language-bar-fill';
        fill.style.width = `${lang.percent}%`;
        track.appendChild(fill);

        row.append(head, track);
        langList.appendChild(row);
      }
    }

    const extraList = document.getElementById('profile-extra-list');
    if (extraList) {
      extraList.textContent = '';
      for (const itemText of [...profile.softSkills, ...profile.additionalInfo]) {
        const li = document.createElement('li');
        li.textContent = itemText;
        extraList.appendChild(li);
      }
    }
  }

  function renderContact() {
    const containerEl = document.getElementById('contact-list');
    if (!containerEl) return;
    const profile = P();
    const s = S();
    containerEl.textContent = '';

    const entries = [
      {
        icon: 'phone',
        label: s.contactPhoneLabel,
        value: profile.contact.phone,
        href: profile.contact.phoneHref,
        copyLabel: s.contactPhoneLabel
      },
      {
        icon: 'email',
        label: s.contactEmailLabel,
        value: profile.contact.email,
        href: `mailto:${profile.contact.email}`,
        copyLabel: 'Email'
      },
      {
        icon: 'location',
        label: s.contactLocationLabel,
        value: profile.contact.location,
        href: null,
        copyLabel: null
      },
      {
        icon: 'linkedin',
        label: s.contactLinkedInLabel,
        value: profile.contact.linkedinUrl,
        displayValue: 'LinkedIn ↗',
        title: profile.contact.linkedinUrl,
        href: encodeURI(profile.contact.linkedinUrl),
        external: true,
        rel: 'me noopener noreferrer',
        copyLabel: null
      },
      {
        icon: 'github',
        label: s.contactGitHubLabel,
        value: profile.contact.githubUrl,
        displayValue: `@${profile.contact.githubUser} ↗`,
        title: profile.contact.githubUrl,
        href: profile.contact.githubUrl,
        external: true,
        rel: 'me noopener noreferrer',
        copyLabel: null
      }
    ];

    for (const entry of entries) {
      const item = document.createElement('div');
      item.className = 'footer-contact-item';

      const iconBox = document.createElement('span');
      iconBox.className = 'footer-icon-box';
      iconBox.setAttribute('aria-hidden', 'true');
      iconBox.appendChild(createContactIcon(entry.icon));

      const heading = document.createElement('span');
      heading.className = 'visually-hidden';
      heading.textContent = entry.label;

      const valueBox = document.createElement('div');
      valueBox.className = 'footer-item-value';

      if (entry.href) {
        const link = document.createElement('a');
        link.href = entry.href;
        if (entry.title) link.title = entry.title;
        if (entry.external) {
          link.target = '_blank';
          link.rel = entry.rel || 'noopener noreferrer';
        }
        link.textContent = entry.displayValue || entry.value;
        link.addEventListener('click', () => {
          Portfolio.Marketing?.trackEvent('conversion_contact_intent', { channel: `${entry.icon}_link` });
        });
        valueBox.appendChild(link);
      } else {
        const span = document.createElement('span');
        span.textContent = entry.displayValue || entry.value;
        valueBox.appendChild(span);
      }

      if (entry.copyLabel) {
        const copyBtn = document.createElement('button');
        copyBtn.type = 'button';
        copyBtn.className = 'footer-copy-btn';
        copyBtn.setAttribute('aria-label', `${s.copyBtn}: ${entry.label}`);
        copyBtn.title = s.copyBtn;
        copyBtn.appendChild(createContactIcon('copy'));
        copyBtn.addEventListener('click', () => {
          Portfolio.Marketing?.trackEvent('conversion_contact_intent', { channel: `${entry.icon}_copy` });
          copyToClipboard(entry.value, entry.copyLabel);
        });
        valueBox.appendChild(copyBtn);
      }

      item.append(iconBox, heading, valueBox);
      containerEl.appendChild(item);
    }

    const dockLi = document.getElementById('dock-linkedin-link');
    if (dockLi && profile.contact.linkedinUrl) {
      dockLi.href = encodeURI(profile.contact.linkedinUrl);
    }
    const dockGh = document.getElementById('dock-github-link');
    if (dockGh && profile.contact.githubUrl) {
      dockGh.href = profile.contact.githubUrl;
    }
    const dockPhone = document.getElementById('dock-phone-link');
    if (dockPhone && profile.contact.phoneHref) {
      dockPhone.href = profile.contact.phoneHref;
    }
    const dockEmail = document.getElementById('dock-email-link');
    if (dockEmail && profile.contact.email) {
      dockEmail.href = `mailto:${profile.contact.email}`;
    }
  }

  function renderCvSheet() {
    const profile = P();
    const s = S();
    const sheet = document.getElementById('cv-modal-content');
    const pdfLink = document.getElementById('cv-pdf-link');

    if (pdfLink && profile.contact.cvPdfUrl) {
      pdfLink.href = profile.contact.cvPdfUrl;
    }
    if (!sheet) return;
    sheet.textContent = '';

    const header = document.createElement('div');
    header.className = 'cv-header';

    const headerInfo = document.createElement('div');
    headerInfo.className = 'cv-header-info';

    const nameH3 = document.createElement('h3');
    nameH3.textContent = profile.name;

    const roleP = document.createElement('p');
    roleP.className = 'cv-role';
    roleP.textContent = profile.role;

    const contactP = document.createElement('p');
    contactP.className = 'cv-contact-line';
    contactP.textContent = [
      profile.contact.phone,
      profile.contact.email,
      profile.contact.location,
      profile.contact.portfolioUrl,
      profile.contact.linkedinHandle || profile.contact.linkedinUrl,
      profile.contact.githubUrl
    ]
      .filter(Boolean)
      .join(' | ');

    headerInfo.append(nameH3, roleP, contactP);
    header.appendChild(headerInfo);

    if (profile.avatar) {
      const photo = document.createElement('img');
      photo.className = 'cv-photo';
      photo.src = profile.avatar;
      photo.alt = '';
      photo.width = 86;
      photo.height = 86;
      header.appendChild(photo);
    }
    sheet.appendChild(header);

    const addSection = (titleText) => {
      const sec = document.createElement('section');
      sec.className = 'cv-section';
      const h4 = document.createElement('h4');
      h4.textContent = titleText;
      sec.appendChild(h4);
      sheet.appendChild(sec);
      return sec;
    };

    const profSec = addSection(s.cvSecProfile);
    const profP = document.createElement('p');
    profP.className = 'cv-profile-text';
    profP.textContent = profile.about;
    profSec.appendChild(profP);

    const eduSec = addSection(s.cvSecEdu);
    for (const edu of profile.academicEducation) {
      const item = document.createElement('div');
      item.className = 'cv-item';
      const strong = document.createElement('strong');
      strong.textContent = edu.title;
      const p = document.createElement('p');
      p.textContent = `${edu.institution} | ${edu.period}`;
      item.append(strong, p);
      eduSec.appendChild(item);
    }

    if (Array.isArray(profile.experience) && profile.experience.length > 0) {
      const expSec = addSection(s.cvSecExp);
      for (const exp of profile.experience) {
        const item = document.createElement('div');
        item.className = 'cv-item';
        const strong = document.createElement('strong');
        strong.textContent = exp.title;
        const p = document.createElement('p');
        p.textContent = `${exp.organization} | ${exp.period}`;
        item.append(strong, p);
        if (exp.summary) {
          const sumP = document.createElement('p');
          sumP.textContent = exp.summary;
          item.appendChild(sumP);
        }
        expSec.appendChild(item);
      }
    }

    const projSec = addSection(s.cvSecProj);
    for (const p of profile.featuredProjects) {
      const item = document.createElement('div');
      item.className = 'cv-item';
      const strong = document.createElement('strong');
      strong.textContent = `${p.title} (${(p.stack || []).slice(0, 3).join(', ')})`;
      const desc = document.createElement('p');
      const shortSol = String(p.solution || '').split(',')[0].trim();
      desc.textContent = shortSol.endsWith('.') ? shortSol : `${shortSol}.`;
      const url = document.createElement('p');
      url.className = 'cv-repo-url';
      url.textContent = p.repoUrl;
      item.append(strong, desc, url);
      projSec.appendChild(item);
    }

    const compSec = addSection(s.cvSecComp);
    const pStrengths = document.createElement('p');
    pStrengths.textContent = `${s.cvLabelStrengths}: ${(profile.cvStrengths || []).join(', ')}.`;
    const pOther = document.createElement('p');
    pOther.textContent = `${s.cvLabelOtherTech}: ${(profile.cvOtherTech || profile.technicalSkills || []).join(', ')}.`;
    const pSoft = document.createElement('p');
    pSoft.textContent = `${s.cvLabelSoft}: ${profile.softSkills.join(' · ')}`;
    const pLang = document.createElement('p');
    pLang.textContent = `${s.cvLabelLang}: ${profile.languages.map((l) => `${l.name} (${l.level})`).join(' · ')}`;
    const pAdd = document.createElement('p');
    pAdd.textContent = `${s.cvLabelAdd}: ${profile.additionalInfo.join(' · ')}`;
    compSec.append(pStrengths, pOther, pSoft, pLang, pAdd);

    const coursesSec = addSection(s.cvSecCourses);
    for (const c of profile.complementaryCourses) {
      const p = document.createElement('p');
      p.textContent = `• ${c.title} — ${c.provider} | ${c.date}`;
      coursesSec.appendChild(p);
    }
  }

  function renderFooter() {
    const yearEl = document.getElementById('footer-year');
    const nameEl = document.getElementById('footer-name');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
    if (nameEl) nameEl.textContent = P().name;
  }

  /* ------------------------------------------------------------------------
     SPOTLIGHT SEARCH (⌘K)
     ------------------------------------------------------------------------ */
  let spotlightModal = null;
  let currentSpotlightActions = [];

  function getSpotlightActions(cvModal) {
    const s = S();
    const profile = P();
    return [
      {
        id: 'projects',
        label: s.spActProjects,
        run: () => openOrFocusWindow('projects')
      },
      {
        id: 'exp',
        label: s.spActExp,
        run: () => openOrFocusWindow('experience')
      },
      {
        id: 'tech',
        label: s.spActTech,
        run: () => openOrFocusWindow('tech')
      },
      {
        id: 'terminal',
        label: s.spActTerminal,
        run: () => openOrFocusWindow('terminal')
      },
      {
        id: 'cv-preview',
        label: s.spActCvPreview,
        run: () => cvModal.open(document.getElementById('btn-spotlight'))
      },
      {
        id: 'cv-pdf',
        label: s.spActCvDownload,
        run: () => {
          openOrFocusWindow('about');
          document.getElementById('btn-download-cv')?.click();
        }
      },
      {
        id: 'copy-email',
        label: s.spActCopyEmail,
        run: () => copyToClipboard(profile.contact.email, 'Email')
      },
      {
        id: 'copy-phone',
        label: s.spActCopyPhone,
        run: () => copyToClipboard(profile.contact.phone, s.contactPhoneLabel)
      },
      {
        id: 'linkedin',
        label: s.spActLinkedin,
        run: () => window.open(encodeURI(profile.contact.linkedinUrl), '_blank', 'noopener,noreferrer')
      },
      {
        id: 'github',
        label: s.spActGithub,
        run: () => window.open(profile.contact.githubUrl, '_blank', 'noopener,noreferrer')
      },
      {
        id: 'tile',
        label: s.spActTile,
        run: () => tileAllWindows(true)
      },
      {
        id: 'lang',
        label: s.spActLang,
        run: () => document.getElementById('btn-lang-toggle')?.click()
      },
      {
        id: 'theme',
        label: s.spActTheme,
        run: () => document.getElementById('btn-theme-toggle')?.click()
      }
    ];
  }

  function renderSpotlightResults(cvModal, queryText = '') {
    const listEl = document.getElementById('spotlight-results');
    if (!listEl) return;
    const q = queryText.trim().toLowerCase();
    const all = getSpotlightActions(cvModal);
    const filtered = q ? all.filter((item) => item.label.toLowerCase().includes(q)) : all;
    currentSpotlightActions = filtered;
    state.spotlightSelectedIndex = 0;

    listEl.textContent = '';
    if (filtered.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'spotlight-empty';
      empty.textContent = S().spotlightEmpty;
      listEl.appendChild(empty);
      return;
    }

    filtered.forEach((act, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `spotlight-result-btn ${idx === 0 ? 'is-selected' : ''}`;
      btn.setAttribute('role', 'option');
      btn.textContent = act.label;
      btn.addEventListener('click', () => {
        spotlightModal?.close();
        act.run();
      });
      listEl.appendChild(btn);
    });
  }

  function setupSpotlight(cvModal) {
    spotlightModal = Portfolio.createAccessibleModal('spotlight-modal');
    const triggerBtn = document.getElementById('btn-spotlight');
    const inputEl = document.getElementById('spotlight-input');

    function openSpotlight(opener) {
      if (inputEl) inputEl.value = '';
      renderSpotlightResults(cvModal, '');
      spotlightModal.open(opener);
    }

    if (triggerBtn) {
      triggerBtn.addEventListener('click', () => openSpotlight(triggerBtn));
    }

    if (inputEl) {
      inputEl.addEventListener('input', (e) => {
        renderSpotlightResults(cvModal, e.target.value || '');
      });

      inputEl.addEventListener('keydown', (e) => {
        const buttons = document.querySelectorAll('#spotlight-results .spotlight-result-btn');
        if (e.key === 'ArrowDown' && buttons.length) {
          e.preventDefault();
          state.spotlightSelectedIndex = (state.spotlightSelectedIndex + 1) % buttons.length;
          buttons.forEach((b, i) => b.classList.toggle('is-selected', i === state.spotlightSelectedIndex));
        } else if (e.key === 'ArrowUp' && buttons.length) {
          e.preventDefault();
          state.spotlightSelectedIndex = (state.spotlightSelectedIndex - 1 + buttons.length) % buttons.length;
          buttons.forEach((b, i) => b.classList.toggle('is-selected', i === state.spotlightSelectedIndex));
        } else if (e.key === 'Enter' && currentSpotlightActions.length) {
          e.preventDefault();
          const chosen = currentSpotlightActions[state.spotlightSelectedIndex] || currentSpotlightActions[0];
          spotlightModal.close();
          chosen?.run();
        }
      });
    }

    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (spotlightModal.isOpen()) {
          spotlightModal.close();
        } else {
          if (cvModal.isOpen()) cvModal.close();
          openSpotlight(document.activeElement);
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     TERMINAL INTERACTIVA (rafa@RafaOS) & VISTA RÁPIDA (QUICK LOOK)
     ------------------------------------------------------------------------ */
  let termHistory = [];
  let termHistIdx = 0;

  function appendTermLine(text, cls = 'term-line') {
    const out = document.getElementById('terminal-output');
    if (!out) return;
    const p = document.createElement('p');
    p.className = cls;
    p.textContent = text;
    out.appendChild(p);
    out.scrollTop = out.scrollHeight;
  }

  function printTermWelcome(forceClear = false) {
    const out = document.getElementById('terminal-output');
    if (!out) return;
    if (forceClear) out.textContent = '';
    if (out.childElementCount === 0) {
      appendTermLine(S().termWelcome, 'term-muted');
    }
  }

  function runTerminalCommand(rawCmd, cvModal) {
    const trimmed = String(rawCmd || '').trim();
    if (!trimmed) return;
    const out = document.getElementById('terminal-output');
    if (!out) return;

    appendTermLine(`rafa@RafaOS ~ % ${trimmed}`, 'term-cmd');
    termHistory.push(trimmed);
    termHistIdx = termHistory.length;

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const arg = (parts[1] || '').toLowerCase();
    const profile = P();
    const es = L() === 'es';

    if (cmd === 'clear' || cmd === 'cls') {
      out.textContent = '';
      return;
    }

    if (cmd === 'help' || cmd === '?') {
      appendTermLine(
        es
          ? 'Comandos disponibles:'
          : 'Available commands:',
        'term-accent'
      );
      appendTermLine('  hire            neofetch        whoami          projects');
      appendTermLine('  skills          exp             education       contact');
      appendTermLine('  cv              open <win>      theme <l|d>     lang <es|en>');
      appendTermLine('  clear');
      return;
    }

    if (cmd === 'hire' || cmd === 'summary' || cmd === 'pitch') {
      appendTermLine(
        es ? '  Resumen Ejecutivo — Rafael García Sánchez' : '  Executive Summary — Rafael García Sánchez',
        'term-accent'
      );
      appendTermLine('  ------------------------------------------', 'term-muted');
      appendTermLine(`  ${es ? 'Perfil' : 'Role'}     : ${profile.role}`);
      appendTermLine(`  ${es ? 'Estado' : 'Status'}   : ${profile.availability}`);
      appendTermLine(`  ${es ? 'Core' : 'Core'}     : ${(profile.cvStrengths || []).join(', ')}`);
      appendTermLine(`  ${es ? 'Contacto' : 'Contact'}  : ${profile.contact.email} | ${profile.contact.phone}`);
      appendTermLine(`  LinkedIn : ${profile.contact.linkedinUrl}`);
      appendTermLine(`  GitHub   : ${profile.contact.githubUrl}`);
      return;
    }

    if (cmd === 'neofetch') {
      const themeName = document.documentElement.getAttribute('data-theme') === 'dark' ? 'Dark' : 'Light';
      appendTermLine('  RafaOS Desktop · Rafael García Sánchez', 'term-accent');
      appendTermLine('  ----------------------------------------', 'term-muted');
      appendTermLine(`  ${es ? 'Grado' : 'Degree'}   : ${profile.academicEducation[0]?.title}`);
      appendTermLine(`  ${es ? 'Centro' : 'School'}   : ${profile.institution}`);
      appendTermLine(`  ${es ? 'I+D' : 'R&D'}      : ${profile.experience[0]?.organization}`);
      appendTermLine(`  Core     : ${(profile.cvStrengths || []).join(', ')}`);
      appendTermLine(`  ${es ? 'Proyectos' : 'Projects'}: ${profile.featuredProjects.length} ${es ? 'públicos en GitHub' : 'public on GitHub'} (@Rafags04)`);
      appendTermLine(`  Theme    : Apple macOS ${themeName} | Lang: ${L().toUpperCase()}`);
      return;
    }

    if (cmd === 'whoami') {
      appendTermLine(profile.name, 'term-accent');
      appendTermLine(profile.role);
      appendTermLine(profile.contact.location, 'term-muted');
      return;
    }

    if (cmd === 'projects' || cmd === 'ls') {
      profile.featuredProjects.forEach((proj, idx) => {
        appendTermLine(`[${idx + 1}] ${proj.title}`, 'term-accent');
        appendTermLine(`    ${proj.meta ? `${proj.meta} · ` : ''}${proj.repoUrl}`, 'term-muted');
      });
      return;
    }

    if (cmd === 'skills' || cmd === 'tech') {
      for (const cat of profile.techCategories || []) {
        appendTermLine(`${cat.title}:`, 'term-accent');
        appendTermLine(`  ${cat.items.map((i) => i.name).join(' · ')}`);
      }
      return;
    }

    if (cmd === 'exp' || cmd === 'experience') {
      for (const e of profile.experience || []) {
        appendTermLine(`${e.title} — ${e.organization} (${e.period})`, 'term-accent');
        if (e.summary) appendTermLine(`  ${e.summary}`);
      }
      return;
    }

    if (cmd === 'education' || cmd === 'edu') {
      for (const edu of profile.academicEducation || []) {
        appendTermLine(`• ${edu.title} — ${edu.institution} (${edu.period})`);
      }
      return;
    }

    if (cmd === 'contact') {
      appendTermLine(`Email    : ${profile.contact.email}`);
      appendTermLine(`Phone    : ${profile.contact.phone}`);
      appendTermLine(`LinkedIn : ${profile.contact.linkedinUrl}`);
      appendTermLine(`GitHub   : ${profile.contact.githubUrl}`);
      return;
    }

    if (cmd === 'cv') {
      appendTermLine(es ? 'Abriendo Vista Previa del CV…' : 'Opening CV Preview…', 'term-accent');
      cvModal?.open(document.getElementById('terminal-input'));
      return;
    }

    if (cmd === 'open') {
      const validWins = ['about', 'projects', 'experience', 'education', 'tech', 'contact', 'terminal'];
      if (arg === 'cv') {
        cvModal?.open(document.getElementById('terminal-input'));
        appendTermLine(es ? 'Ventana abierta: CV' : 'Opened: CV', 'term-accent');
      } else if (validWins.includes(arg)) {
        openOrFocusWindow(arg);
        appendTermLine(`${es ? 'Ventana abierta' : 'Opened window'}: ${arg}`, 'term-accent');
      } else {
        appendTermLine(
          es ? `Uso: open <${validWins.join('|')}|cv>` : `Usage: open <${validWins.join('|')}|cv>`,
          'term-muted'
        );
      }
      return;
    }

    if (cmd === 'theme') {
      if (arg === 'dark' || arg === 'light') {
        const currentlyDark = document.documentElement.getAttribute('data-theme') === 'dark';
        if ((arg === 'dark') !== currentlyDark) {
          document.getElementById('btn-theme-toggle')?.click();
        }
        appendTermLine(`Theme -> ${arg}`, 'term-accent');
      } else {
        appendTermLine(es ? 'Uso: theme <light|dark>' : 'Usage: theme <light|dark>', 'term-muted');
      }
      return;
    }

    if (cmd === 'lang') {
      if (arg === 'es' || arg === 'en') {
        if (L() !== arg) {
          Portfolio.setLang(arg);
          applyTranslations(true, cvModal);
        }
        appendTermLine(`Lang -> ${arg.toUpperCase()}`, 'term-accent');
      } else {
        appendTermLine(es ? 'Uso: lang <es|en>' : 'Usage: lang <es|en>', 'term-muted');
      }
      return;
    }

    appendTermLine(
      es ? `Comando no encontrado: ${cmd}. Escribe "help".` : `Command not found: ${cmd}. Type "help".`,
      'term-muted'
    );
  }

  function setupTerminal(cvModal) {
    const input = document.getElementById('terminal-input');
    const known = ['help', 'hire', 'summary', 'pitch', 'neofetch', 'whoami', 'projects', 'skills', 'exp', 'education', 'contact', 'cv', 'open', 'theme', 'lang', 'clear'];

    printTermWelcome(true);

    document.querySelectorAll('.term-chip[data-term-cmd]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const c = btn.getAttribute('data-term-cmd');
        if (c) runTerminalCommand(c, cvModal);
        input?.focus();
      });
    });

    if (input) {
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          const val = input.value;
          input.value = '';
          runTerminalCommand(val, cvModal);
        } else if (e.key === 'ArrowUp' && termHistory.length) {
          e.preventDefault();
          termHistIdx = Math.max(0, termHistIdx - 1);
          input.value = termHistory[termHistIdx] || '';
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          termHistIdx = Math.min(termHistory.length, termHistIdx + 1);
          input.value = termHistIdx < termHistory.length ? termHistory[termHistIdx] : '';
        } else if (e.key === 'Tab') {
          const val = input.value.trim().toLowerCase();
          if (val) {
            const match = known.find((k) => k.startsWith(val));
            if (match) {
              e.preventDefault();
              input.value = match;
            }
          }
        }
      });
    }
  }

  function setupQuickLookModal() {
    quickLookModal = Portfolio.createAccessibleModal('quicklook-modal');
    ['btn-close-ql-tl', 'btn-close-ql-top', 'btn-close-ql'].forEach((id) => {
      document.getElementById(id)?.addEventListener('click', () => quickLookModal?.close());
    });
  }

  /* ------------------------------------------------------------------------
     IDIOMA ES/EN + TEMA OSCURO/CLARO + INICIALIZACIÓN
     ------------------------------------------------------------------------ */
  function updateThemeButtonLabel() {
    const btn = document.getElementById('btn-theme-toggle');
    if (!btn) return;
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const label = isDark ? S().themeToLight : S().themeToDark;
    btn.setAttribute('aria-pressed', String(isDark));
    btn.setAttribute('title', label);
    btn.setAttribute('aria-label', label);
    btn.textContent = isDark ? '☀️' : '🌙';
  }

  function updateSeoMeta(s) {
    document.querySelector('meta[name="description"]')?.setAttribute('content', s.metaDescription);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', s.pageTitle);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', s.metaDescription);
    document.querySelector('meta[property="og:locale"]')?.setAttribute('content', s.ogLocale);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', s.pageTitle);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', s.metaDescription);
  }

  function applyTranslations(announceToast = false, cvModal = null) {
    const s = S();
    const lang = L();

    document.documentElement.lang = lang;
    document.title = s.pageTitle;
    updateSeoMeta(s);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && Object.prototype.hasOwnProperty.call(s, key)) {
        el.textContent = s[key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key && Object.prototype.hasOwnProperty.call(s, key)) {
        el.setAttribute('placeholder', s[key]);
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (key && Object.prototype.hasOwnProperty.call(s, key)) {
        el.setAttribute('aria-label', s[key]);
      }
    });

    const langBtn = document.getElementById('btn-lang-toggle');
    if (langBtn) {
      langBtn.textContent = s.langBtnText;
      langBtn.setAttribute('aria-label', s.langBtnAria);
    }

    updateThemeButtonLabel();
    updateMenubarActiveApp();
    updateMenubarClock();
    renderHero();
    renderProjects();
    renderExperience();
    renderAcademicEducation();
    renderComplementaryCourses();
    renderTechnologies();
    renderCompetencies();
    renderContact();
    renderCvSheet();
    renderFooter();

    const termOut = document.getElementById('terminal-output');
    if (termOut && termOut.childElementCount === 1 && termOut.firstElementChild?.classList.contains('term-muted')) {
      termOut.firstElementChild.textContent = s.termWelcome;
    }

    if (spotlightModal?.isOpen() && cvModal) {
      const inputEl = document.getElementById('spotlight-input');
      renderSpotlightResults(cvModal, inputEl ? inputEl.value : '');
    }

    if (announceToast) {
      showToast(s.toastLangChanged);
    }
  }

  function setupLanguageToggle(cvModal) {
    const langBtn = document.getElementById('btn-lang-toggle');
    if (!langBtn) return;
    langBtn.addEventListener('click', () => {
      const next = L() === 'es' ? 'en' : 'es';
      Portfolio.setLang(next);
      applyTranslations(true, cvModal);
    });
  }

  function setupThemeToggle() {
    const btn = document.getElementById('btn-theme-toggle');
    if (!btn) return;

    function applyTheme(theme) {
      if (theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
      updateThemeButtonLabel();
    }

    try {
      const saved = localStorage.getItem('portfolio_theme_v2');
      if (saved === 'light' || saved === 'dark') {
        applyTheme(saved);
      }
    } catch {
      // Ignorar
    }

    btn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try {
        localStorage.setItem('portfolio_theme_v2', next);
      } catch {
        // Ignorar
      }
      showToast(next === 'light' ? S().toastThemeLight : S().toastThemeDark);
    });
  }

  function initApp() {
    const cvModal = Portfolio.createAccessibleModal('cv-modal');

    setupWindowManager();
    setupDockDesktopAndMenus(cvModal);
    setupTechWindowInteractions();
    setupThemeToggle();
    setupLanguageToggle(cvModal);

    const downloadCvBtn = document.getElementById('btn-download-cv');
    const menuCvBtn = document.getElementById('menu-act-cv');
    const openCvBtn = document.getElementById('btn-open-cv');
    const dockCvBtn = document.getElementById('dock-cv-btn');
    const closeTopBtn = document.getElementById('btn-close-cv-top');
    const closeTlBtn = document.getElementById('btn-close-cv-tl');
    const closeBottomBtn = document.getElementById('btn-close-cv');
    const printBtn = document.getElementById('btn-print-cv');

    const openCvPreview = (opener) => {
      Portfolio.Marketing?.trackEvent('conversion_cv_preview', { source: opener?.id || 'ui' });
      cvModal.open(opener);
      syncUrlHash('cv');
    };

    if (downloadCvBtn) {
      downloadCvBtn.addEventListener('click', () => {
        Portfolio.Marketing?.trackEvent('conversion_cv_download', { source: 'about_window' });
      });
    }
    if (menuCvBtn) {
      menuCvBtn.addEventListener('click', () => {
        Portfolio.Marketing?.trackEvent('conversion_cv_download', { source: 'menubar' });
      });
    }
    const closeCvPreview = () => {
      cvModal.close();
      syncUrlHash(state.activeWinId || '');
    };
    if (openCvBtn) openCvBtn.addEventListener('click', () => openCvPreview(openCvBtn));
    if (dockCvBtn) dockCvBtn.addEventListener('click', () => openCvPreview(dockCvBtn));
    if (closeTopBtn) closeTopBtn.addEventListener('click', closeCvPreview);
    if (closeTlBtn) closeTlBtn.addEventListener('click', closeCvPreview);
    if (closeBottomBtn) closeBottomBtn.addEventListener('click', closeCvPreview);
    if (printBtn) printBtn.addEventListener('click', () => window.print());

    setupSpotlight(cvModal);
    setupQuickLookModal();
    setupTerminal(cvModal);

    document.getElementById('widget-btn-projects')?.addEventListener('click', () => openOrFocusWindow('projects'));
    document.getElementById('widget-btn-cv')?.addEventListener('click', (e) => openCvPreview(e.currentTarget));
    document.getElementById('widget-btn-download-cv')?.addEventListener('click', () => {
      Portfolio.Marketing?.trackEvent('conversion_cv_download', { source: 'welcome_widget' });
    });
    document.getElementById('widget-btn-recruiter')?.addEventListener('click', () => tileAllWindows(true));
    document.getElementById('widget-btn-terminal')?.addEventListener('click', () => openOrFocusWindow('terminal'));

    Portfolio.Marketing?.init();
    applyTranslations(false, cvModal);

    const validHashSections = new Set(['about', 'projects', 'experience', 'education', 'tech', 'contact', 'terminal', 'cv']);
    const rawHash = (window.location.hash || '').replace(/^#/, '').toLowerCase();
    const landingSection = Portfolio.Marketing?.getLandingSection() || (validHashSections.has(rawHash) ? rawHash : null);
    if (landingSection === 'cv') {
      openCvPreview(dockCvBtn || openCvBtn);
    } else if (landingSection) {
      openOrFocusWindow(landingSection);
    }

    setInterval(updateMenubarClock, 30000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})();
