/**
 * Módulo SEM / SEA y atribución de campañas para RafaOS.
 * - Captura parámetros UTM (utm_source, utm_medium, utm_campaign, utm_term, utm_content)
 *   y presencia de click IDs de pago (gclid, gbraid, wbraid, msclkid, li_fat_id) sin almacenar PII.
 * - Limpia parámetros de seguimiento de la URL visible preservando ?lang= y el hash.
 * - Soporta aterrizaje directo en secciones mediante ?section= (sitelinks de Google/Bing/LinkedIn Ads).
 * - Publica eventos estructurados de conversión en window.dataLayer (compatible con GTM, GA4 y Google Ads).
 * - Carga etiquetas opcionales solo si window.Portfolio.MARKETING_CONFIG está definido localmente (ignorado en Git).
 */
(function () {
  window.Portfolio = window.Portfolio || {};
  window.dataLayer = window.dataLayer || [];

  const ATTRIBUTION_KEY = 'portfolio_sea_attribution';
  const TRACKING_PARAMS = [
    'utm_source',
    'utm_medium',
    'utm_campaign',
    'utm_term',
    'utm_content',
    'utm_id',
    'gclid',
    'gbraid',
    'wbraid',
    'msclkid',
    'li_fat_id',
    'fbclid'
  ];
  const VALID_SECTIONS = new Set(['about', 'projects', 'experience', 'education', 'tech', 'contact', 'terminal', 'cv']);

  let cachedAttribution = null;
  let cachedSection = null;
  let tagsInitialized = false;

  function detectAdPlatform(params) {
    if (params.has('gclid') || params.has('gbraid') || params.has('wbraid')) return 'google_ads';
    if (params.has('msclkid')) return 'microsoft_ads';
    if (params.has('li_fat_id')) return 'linkedin_ads';
    const src = (params.get('utm_source') || '').toLowerCase();
    if (src.includes('google')) return 'google_ads';
    if (src.includes('bing') || src.includes('microsoft')) return 'microsoft_ads';
    if (src.includes('linkedin')) return 'linkedin_ads';
    if (params.has('utm_medium')) return 'campaign';
    return 'organic_or_direct';
  }

  function sanitizeText(val) {
    return String(val || '').trim().slice(0, 80);
  }

  function loadStoredAttribution() {
    try {
      const raw = sessionStorage.getItem(ATTRIBUTION_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : null;
    } catch {
      return null;
    }
  }

  function saveAttribution(data) {
    try {
      sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(data));
    } catch {
      // Ignorar si sessionStorage está restringido (por ejemplo en algunos modos privados/file://)
    }
  }

  function cleanUrlQuery(params) {
    let changed = false;
    for (const key of TRACKING_PARAMS) {
      if (params.has(key)) {
        params.delete(key);
        changed = true;
      }
    }
    if (!changed) return;
    try {
      const nextSearch = params.toString();
      const cleanUrl = `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ''}${window.location.hash}`;
      window.history.replaceState(null, '', cleanUrl);
    } catch {
      // Ignorar si replaceState no está permitido en el origen actual
    }
  }

  function captureAttribution() {
    let params;
    try {
      params = new URLSearchParams(window.location.search || '');
    } catch {
      params = null;
    }

    if (params) {
      const rawSection = sanitizeText(params.get('section')).toLowerCase();
      if (VALID_SECTIONS.has(rawSection)) {
        cachedSection = rawSection;
      }

      const hasPaidOrUtm = TRACKING_PARAMS.some((k) => params.has(k));
      if (hasPaidOrUtm) {
        const attribution = {
          ad_platform: detectAdPlatform(params),
          utm_source: sanitizeText(params.get('utm_source')) || null,
          utm_medium: sanitizeText(params.get('utm_medium')) || null,
          utm_campaign: sanitizeText(params.get('utm_campaign')) || null,
          utm_term: sanitizeText(params.get('utm_term')) || null,
          utm_content: sanitizeText(params.get('utm_content')) || null,
          has_click_id: Boolean(
            params.has('gclid') ||
              params.has('gbraid') ||
              params.has('wbraid') ||
              params.has('msclkid') ||
              params.has('li_fat_id')
          ),
          landing_section: cachedSection || 'desktop'
        };
        cachedAttribution = attribution;
        saveAttribution(attribution);
        cleanUrlQuery(params);
        return attribution;
      }
    }

    cachedAttribution = loadStoredAttribution() || {
      ad_platform: 'organic_or_direct',
      utm_source: null,
      utm_medium: null,
      utm_campaign: null,
      utm_term: null,
      utm_content: null,
      has_click_id: false,
      landing_section: cachedSection || 'desktop'
    };
    return cachedAttribution;
  }

  function trackEvent(eventName, payload = {}) {
    if (!eventName) return;
    const attr = cachedAttribution || loadStoredAttribution() || {};
    const entry = {
      event: eventName,
      ad_platform: attr.ad_platform || 'organic_or_direct',
      utm_campaign: attr.utm_campaign || undefined,
      ...payload
    };
    window.dataLayer.push(entry);
    if (typeof window.gtag === 'function') {
      try {
        window.gtag('event', eventName, payload);
      } catch {
        // Ignorar errores de terceros
      }
    }
  }

  function injectExternalScript(src) {
    if (!document.head) return;
    const script = document.createElement('script');
    script.async = true;
    script.src = src;
    document.head.appendChild(script);
  }

  function initOptionalTags() {
    if (tagsInitialized) return;
    tagsInitialized = true;
    if (typeof window === 'undefined' || window.location.protocol === 'file:') return;
    if (navigator.doNotTrack === '1' || window.doNotTrack === '1') return;

    const cfg = window.Portfolio.MARKETING_CONFIG;
    if (!cfg || typeof cfg !== 'object') return;

    if (typeof cfg.gtmId === 'string' && /^GTM-[A-Z0-9]+$/i.test(cfg.gtmId)) {
      window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
      injectExternalScript(`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(cfg.gtmId)}`);
      return;
    }

    const gaValid = typeof cfg.ga4Id === 'string' && /^G-[A-Z0-9]+$/i.test(cfg.ga4Id);
    const adsValid = typeof cfg.googleAdsId === 'string' && /^AW-[0-9]+$/i.test(cfg.googleAdsId);
    const primaryId = gaValid ? cfg.ga4Id : adsValid ? cfg.googleAdsId : null;
    if (!primaryId) return;

    window.gtag =
      window.gtag ||
      function () {
        window.dataLayer.push(arguments);
      };
    window.gtag('js', new Date());
    if (gaValid) window.gtag('config', cfg.ga4Id, { anonymize_ip: true });
    if (adsValid) window.gtag('config', cfg.googleAdsId);
    injectExternalScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(primaryId)}`);
  }

  function init() {
    const attribution = captureAttribution();
    initOptionalTags();
    trackEvent('sea_page_landing', attribution);
    return attribution;
  }

  window.Portfolio.Marketing = {
    init,
    trackEvent,
    getAttribution: () => cachedAttribution || loadStoredAttribution(),
    getLandingSection: () => cachedSection
  };
})();
