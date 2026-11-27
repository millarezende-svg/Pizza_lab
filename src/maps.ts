/// <reference types="google.maps" />
import { importLibrary, setOptions } from '@googlemaps/js-api-loader';

interface PizzaLabMapConfig {
  brandName?: string;
  city?: string;
  address?: string;
  addressDetails?: string;
  mapSearchQuery?: string;
}

declare global {
  interface Window {
    gm_authFailure?: () => void;
    __PIZZA_LAB_CONFIG__?: PizzaLabMapConfig;
  }
}

const ATTRIBUTION_ID = 'gmp_mcp_codeassist_v1_aistudio';

function triggerQuotaBanner() {
  const banner = document.getElementById('gmp-quota-banner');
  if (banner) {
    banner.hidden = false;
    banner.style.display = 'block';
  }
}

// Tier 1: Global auth failure & console error quota tap
window.gm_authFailure = () => {
  window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
};

const origConsoleError = console.error;
console.error = (...args: unknown[]) => {
  origConsoleError.apply(console, args);
  const msg = args.map((arg) => String(arg)).join(' ');
  if (msg.includes('OverQuotaMapError') || msg.includes('QuotaExceededError')) {
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
  }
};

window.addEventListener('gmp-quota-exceeded', triggerQuotaBanner);

function isQuotaError(err: unknown): boolean {
  const msg = String((err as { message?: string })?.message ?? err ?? '');
  const status = String((err as { status?: string | number })?.status ?? '');
  const code = (err as { code?: number })?.code;
  return (
    code === 429 ||
    status === '429' ||
    status === 'RESOURCE_EXHAUSTED' ||
    status === 'OVER_QUERY_LIMIT' ||
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('OVER_QUERY_LIMIT') ||
    msg.includes('QuotaExceededError') ||
    msg.includes('429')
  );
}

function setMapStatus(message: string, isVisible: boolean) {
  const statusEl = document.getElementById('gmp-map-status');
  if (!statusEl) return;
  statusEl.textContent = message;
  statusEl.style.display = isVisible ? 'flex' : 'none';
}

function buildBrandMarkerPin(labelText: string): HTMLElement {
  const wrap = document.createElement('div');
  wrap.style.display = 'flex';
  wrap.style.flexDirection = 'column';
  wrap.style.alignItems = 'center';
  wrap.style.transform = 'translateY(-4px)';
  wrap.style.cursor = 'pointer';

  const badge = document.createElement('div');
  badge.textContent = labelText;
  badge.style.background = '#1E1410';
  badge.style.color = '#FFF7EE';
  badge.style.border = '2px solid #C94B3E';
  badge.style.borderRadius = '999px';
  badge.style.padding = '7px 14px';
  badge.style.fontFamily = '"Plus Jakarta Sans", system-ui, sans-serif';
  badge.style.fontSize = '12px';
  badge.style.fontWeight = '700';
  badge.style.letterSpacing = '0.12em';
  badge.style.textTransform = 'uppercase';
  badge.style.boxShadow = '0 10px 24px rgba(15, 8, 4, 0.35)';
  badge.style.whiteSpace = 'nowrap';

  const stem = document.createElement('div');
  stem.style.width = '12px';
  stem.style.height = '12px';
  stem.style.background = '#C94B3E';
  stem.style.border = '2px solid #FFF7EE';
  stem.style.borderRadius = '50%';
  stem.style.marginTop = '5px';
  stem.style.boxShadow = '0 4px 10px rgba(15, 8, 4, 0.32)';

  wrap.appendChild(badge);
  wrap.appendChild(stem);
  return wrap;
}

async function initPizzaLabMap() {
  const mapEl = document.getElementById('gmp-map');
  if (!mapEl) return;

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  if (!apiKey || apiKey === 'MY_GOOGLE_MAPS_API_KEY') {
    setMapStatus('Mapa interativo aguardando configuração da chave Google Maps.', true);
    return;
  }

  const config = window.__PIZZA_LAB_CONFIG__ ?? {};
  const query = config.mapSearchQuery || 'Ubatuba, São Paulo, Brasil';

  try {
    setOptions({
      key: apiKey,
      v: 'weekly',
      language: 'pt-BR',
      region: 'BR'
    });

    const [{ Map, InfoWindow }, { AdvancedMarkerElement }, { Place }] = await Promise.all([
      importLibrary('maps'),
      importLibrary('marker'),
      importLibrary('places')
    ]);

    const request = {
      textQuery: query,
      fields: ['displayName', 'location', 'formattedAddress'],
      language: 'pt-BR',
      region: 'BR',
      maxResultCount: 1,
      internalUsageAttributionIds: [ATTRIBUTION_ID]
    } as google.maps.places.SearchByTextRequest & { internalUsageAttributionIds: string[] };

    const response = await Place.searchByText(request);
    const matchedPlace = response?.places?.[0];

    if (!matchedPlace?.location) {
      setMapStatus('Não foi possível localizar Ubatuba no momento.', true);
      return;
    }

    const map = new Map(mapEl, {
      center: matchedPlace.location,
      zoom: 13,
      mapId: 'DEMO_MAP_ID',
      gestureHandling: 'cooperative',
      mapTypeControl: false,
      streetViewControl: false,
      fullscreenControl: true,
      internalUsageAttributionIds: [ATTRIBUTION_ID]
    } as google.maps.MapOptions & { internalUsageAttributionIds: string[] });

    const marker = new AdvancedMarkerElement({
      map,
      position: matchedPlace.location,
      title: config.brandName || 'PIZZA LAB — Ubatuba, SP'
    });

    const pinNode = buildBrandMarkerPin(config.brandName || 'PIZZA LAB');
    marker.append(pinNode);

    const infoWindow = new InfoWindow();
    const contentWrap = document.createElement('div');
    contentWrap.style.fontFamily = '"Plus Jakarta Sans", system-ui, sans-serif';
    contentWrap.style.color = '#241914';
    contentWrap.style.maxWidth = '240px';
    contentWrap.style.lineHeight = '1.45';

    const titleEl = document.createElement('strong');
    titleEl.textContent = config.brandName || 'PIZZA LAB';
    titleEl.style.display = 'block';
    titleEl.style.fontFamily = '"Fraunces", Georgia, serif';
    titleEl.style.fontSize = '16px';
    titleEl.style.marginBottom = '4px';

    const regionEl = document.createElement('span');
    regionEl.textContent = config.address || matchedPlace.formattedAddress || 'Ubatuba, São Paulo';
    regionEl.style.display = 'block';
    regionEl.style.fontSize = '13px';
    regionEl.style.fontWeight = '600';

    const noteEl = document.createElement('span');
    noteEl.textContent = config.addressDetails || 'Referência geográfica em Ubatuba, SP.';
    noteEl.style.display = 'block';
    noteEl.style.fontSize = '12px';
    noteEl.style.color = '#635147';
    noteEl.style.marginTop = '4px';

    contentWrap.appendChild(titleEl);
    contentWrap.appendChild(regionEl);
    contentWrap.appendChild(noteEl);

    const openInfo = () => {
      infoWindow.setContent(contentWrap);
      infoWindow.open({
        map,
        anchor: marker,
        shouldFocus: false
      });
    };

    marker.addListener('click', openInfo);
    openInfo();
    setMapStatus('', false);
  } catch (err) {
    if (isQuotaError(err)) {
      window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
      setMapStatus('Limite temporário de consultas do mapa atingido.', true);
    } else {
      console.warn('Falha ao carregar o mapa do Google Maps:', err);
      setMapStatus('Mapa temporariamente indisponível. Utilize o botão de rota abaixo.', true);
    }
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    void initPizzaLabMap();
  });
} else {
  void initPizzaLabMap();
}
