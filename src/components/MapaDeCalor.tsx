import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as echarts from 'echarts/core';
import { EffectScatterChart, HeatmapChart } from 'echarts/charts';
import {
  GeoComponent,
  TooltipComponent,
  VisualMapComponent,
} from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';
import type { EChartsCoreOption } from 'echarts/core';
import { feature } from 'topojson-client';
import worldAtlasRaw from 'world-atlas/countries-110m.json';
import { useLanguage } from '../i18n/LanguageContext';
import { HUBS_I18N } from '../i18n/dataTranslations';

echarts.use([
  HeatmapChart,
  EffectScatterChart,
  GeoComponent,
  TooltipComponent,
  VisualMapComponent,
  CanvasRenderer,
]);

type GeoPolygonGeometry = {
  type: 'Polygon';
  coordinates: number[][][];
};

type GeoMultiPolygonGeometry = {
  type: 'MultiPolygon';
  coordinates: number[][][][];
};

type GeoFeature = {
  id?: string | number;
  type: string;
  properties?: Record<string, unknown>;
  geometry:
    | GeoPolygonGeometry
    | GeoMultiPolygonGeometry
    | { type: string; coordinates?: unknown };
};

type GeoFeatureCollection = {
  type: 'FeatureCollection';
  features: GeoFeature[];
};

const WORLD_MAP_NAME = 'transparencia-world-v2';
let isWorldMapRegistered = false;

function ringCrossesAntimeridian(ring: number[][]): boolean {
  for (let i = 1; i < ring.length; i += 1) {
    if (Math.abs(ring[i][0] - ring[i - 1][0]) > 180) {
      return true;
    }
  }
  return false;
}

/**
 * Keeps full countries (like Russia and Alaska) intact while preventing
 * ECharts from drawing horizontal artifact lines across the 180° antimeridian.
 */
function fixAntimeridianRing(ring: number[][]): number[][] {
  if (!ringCrossesAntimeridian(ring)) return ring;

  const eastCount = ring.filter(([lng]) => lng >= 0).length;
  const westCount = ring.length - eastCount;
  const preferEast = eastCount >= westCount;

  return ring.map(([lng, lat]) => {
    if (preferEast && lng < -140) return [179.9, lat];
    if (!preferEast && lng > 140) return [-179.9, lat];
    return [lng, lat];
  });
}

function fixAntimeridianFeature(feat: GeoFeature): GeoFeature {
  if (feat.geometry.type === 'Polygon') {
    const geom = feat.geometry as GeoPolygonGeometry;
    return {
      ...feat,
      geometry: {
        ...geom,
        coordinates: geom.coordinates.map(fixAntimeridianRing),
      },
    };
  }
  if (feat.geometry.type === 'MultiPolygon') {
    const geom = feat.geometry as GeoMultiPolygonGeometry;
    return {
      ...feat,
      geometry: {
        ...geom,
        coordinates: geom.coordinates.map((poly) =>
          poly.map(fixAntimeridianRing)
        ),
      },
    };
  }
  return feat;
}

function ensureWorldMapRegistered() {
  if (isWorldMapRegistered) return;
  const topology = worldAtlasRaw as unknown as Parameters<typeof feature>[0] & {
    objects: { countries: Parameters<typeof feature>[1] };
  };
  const geo = feature(
    topology,
    topology.objects.countries
  ) as unknown as GeoFeatureCollection;

  // Remove Antarctica (ISO 010) and clamp antimeridian jumps so Russia & Alaska stay 100% intact with zero wrap lines
  const cleanFeatures = geo.features
    .filter((f) => String(f.id) !== '010')
    .map(fixAntimeridianFeature);

  const filtered: GeoFeatureCollection = {
    type: 'FeatureCollection',
    features: cleanFeatures,
  };
  echarts.registerMap(
    WORLD_MAP_NAME,
    filtered as unknown as Parameters<typeof echarts.registerMap>[1]
  );
  isWorldMapRegistered = true;
}

export type RegiaoKey = 'all' | 'na' | 'eu' | 'apac' | 'latam';

export type RegiaoFiltro =
  | 'Todos os data centers'
  | 'América do Norte'
  | 'Europa'
  | 'Ásia-Pacífico'
  | 'América Latina';

const REGION_KEY_TO_PT: Record<RegiaoKey, RegiaoFiltro> = {
  all: 'Todos os data centers',
  na: 'América do Norte',
  eu: 'Europa',
  apac: 'Ásia-Pacífico',
  latam: 'América Latina',
};

type DataCenterHub = {
  nome: string;
  pais: string;
  regiao: Exclude<RegiaoFiltro, 'Todos os data centers'>;
  coords: [number, number]; // [lng, lat]
  intensidade: number; // 0-100
  capacidade: string;
  provedores: string;
  nota: string;
};

const DATA_CENTER_HUBS: DataCenterHub[] = [
  // América do Norte
  {
    nome: 'Virgínia do Norte (Ashburn)',
    pais: 'Estados Unidos',
    regiao: 'América do Norte',
    coords: [-77.49, 39.04],
    intensidade: 100,
    capacidade: '~4.200 MW',
    provedores: 'Google, Microsoft/OpenAI, AWS, Meta',
    nota: 'Maior concentração de data centers de IA do mundo.',
  },
  {
    nome: 'Vale do Silício',
    pais: 'Estados Unidos',
    regiao: 'América do Norte',
    coords: [-121.96, 37.35],
    intensidade: 86,
    capacidade: '~1.100 MW',
    provedores: 'Google, OpenAI, Anthropic, NVIDIA',
    nota: 'Alta densidade de clusters de pesquisa e inferência.',
  },
  {
    nome: 'Dallas–Fort Worth',
    pais: 'Estados Unidos',
    regiao: 'América do Norte',
    coords: [-96.8, 32.78],
    intensidade: 84,
    capacidade: '~1.350 MW',
    provedores: 'OpenAI/Oracle, Microsoft, Google',
    nota: 'Expansão acelerada de megacentros de treinamento.',
  },
  {
    nome: 'Phoenix / Mesa',
    pais: 'Estados Unidos',
    regiao: 'América do Norte',
    coords: [-111.83, 33.42],
    intensidade: 78,
    capacidade: '~980 MW',
    provedores: 'Microsoft, Meta, Google',
    nota: 'Região árida com atenção elevada ao consumo hídrico.',
  },
  {
    nome: 'Council Bluffs (Iowa)',
    pais: 'Estados Unidos',
    regiao: 'América do Norte',
    coords: [-95.86, 41.26],
    intensidade: 76,
    capacidade: '~860 MW',
    provedores: 'Google, Microsoft, Meta',
    nota: 'Polo de treinamento de grandes modelos (ex.: GPT / Gemini).',
  },
  {
    nome: 'Columbus (Ohio)',
    pais: 'Estados Unidos',
    regiao: 'América do Norte',
    coords: [-82.81, 40.08],
    intensidade: 72,
    capacidade: '~740 MW',
    provedores: 'Google, AWS, Meta',
    nota: 'Forte expansão elétrica regional para nuvem e IA.',
  },
  {
    nome: 'The Dalles (Oregon)',
    pais: 'Estados Unidos',
    regiao: 'América do Norte',
    coords: [-121.18, 45.6],
    intensidade: 70,
    capacidade: '~690 MW',
    provedores: 'Google, AWS',
    nota: 'Operação apoiada por matriz hidrelétrica local.',
  },
  {
    nome: 'Chicago',
    pais: 'Estados Unidos',
    regiao: 'América do Norte',
    coords: [-87.63, 41.88],
    intensidade: 66,
    capacidade: '~610 MW',
    provedores: 'Microsoft, Equinix, Digital Realty',
    nota: 'Hub financeiro e corporativo de baixa latência.',
  },
  {
    nome: 'Montreal / Toronto',
    pais: 'Canadá',
    regiao: 'América do Norte',
    coords: [-73.57, 45.5],
    intensidade: 58,
    capacidade: '~430 MW',
    provedores: 'Cohere, AWS, Google',
    nota: 'Alta participação de energia hidrelétrica renovável.',
  },
  {
    nome: 'Querétaro',
    pais: 'México',
    regiao: 'América do Norte',
    coords: [-100.39, 20.59],
    intensidade: 52,
    capacidade: '~310 MW',
    provedores: 'Google Cloud, Microsoft, AWS',
    nota: 'Principal polo de nuvem em crescimento no México.',
  },

  // Europa
  {
    nome: 'Frankfurt',
    pais: 'Alemanha',
    regiao: 'Europa',
    coords: [8.68, 50.11],
    intensidade: 88,
    capacidade: '~1.050 MW',
    provedores: 'Google, Microsoft, AWS, Equinix',
    nota: 'Maior hub de interconexão da Europa continental.',
  },
  {
    nome: 'Londres',
    pais: 'Reino Unido',
    regiao: 'Europa',
    coords: [-0.13, 51.51],
    intensidade: 85,
    capacidade: '~1.120 MW',
    provedores: 'Google DeepMind, Microsoft, AWS',
    nota: 'Forte concentração de pesquisa em IA na Europa.',
  },
  {
    nome: 'Dublin',
    pais: 'Irlanda',
    regiao: 'Europa',
    coords: [-6.26, 53.35],
    intensidade: 84,
    capacidade: '~920 MW',
    provedores: 'Google, Microsoft, Meta, AWS',
    nota: 'Data centers representam mais de 20% da eletricidade nacional.',
  },
  {
    nome: 'Amsterdã',
    pais: 'Países Baixos',
    regiao: 'Europa',
    coords: [4.9, 52.37],
    intensidade: 77,
    capacidade: '~760 MW',
    provedores: 'Google, Microsoft, Meta',
    nota: 'Regras rígidas de eficiência energética e uso do solo.',
  },
  {
    nome: 'Paris',
    pais: 'França',
    regiao: 'Europa',
    coords: [2.35, 48.86],
    intensidade: 74,
    capacidade: '~640 MW',
    provedores: 'Mistral AI, Microsoft, AWS',
    nota: 'Matriz elétrica de baixo carbono (nuclear + renovável).',
  },
  {
    nome: 'Estocolmo / Luleå',
    pais: 'Suécia',
    regiao: 'Europa',
    coords: [18.07, 59.33],
    intensidade: 62,
    capacidade: '~420 MW',
    provedores: 'Meta, Google, AWS',
    nota: 'Clima frio reduz demanda de água para resfriamento.',
  },
  {
    nome: 'Madri / Aragão',
    pais: 'Espanha',
    regiao: 'Europa',
    coords: [-3.7, 40.42],
    intensidade: 59,
    capacidade: '~390 MW',
    provedores: 'AWS, Microsoft, Google',
    nota: 'Crescimento rápido apoiado em parques solares.',
  },
  {
    nome: 'Milão',
    pais: 'Itália',
    regiao: 'Europa',
    coords: [9.19, 45.46],
    intensidade: 54,
    capacidade: '~320 MW',
    provedores: 'Microsoft, AWS, Google',
    nota: 'Polo em expansão no sul da Europa.',
  },

  // Ásia-Pacífico
  {
    nome: 'Pequim / Hebei',
    pais: 'China',
    regiao: 'Ásia-Pacífico',
    coords: [116.41, 39.9],
    intensidade: 92,
    capacidade: '~2.100 MW',
    provedores: 'Alibaba, Baidu, ByteDance, DeepSeek',
    nota: 'Um dos maiores clusters de computação de IA da Ásia.',
  },
  {
    nome: 'Xangai / Hangzhou',
    pais: 'China',
    regiao: 'Ásia-Pacífico',
    coords: [121.47, 31.23],
    intensidade: 88,
    capacidade: '~1.750 MW',
    provedores: 'Alibaba Qwen, DeepSeek, Tencent',
    nota: 'Grande concentração de infraestrutura de modelos abertos.',
  },
  {
    nome: 'Tóquio',
    pais: 'Japão',
    regiao: 'Ásia-Pacífico',
    coords: [139.69, 35.69],
    intensidade: 85,
    capacidade: '~1.180 MW',
    provedores: 'Google, Microsoft, AWS, SoftBank',
    nota: 'Alta densidade de nuvem corporativa e supercomputação.',
  },
  {
    nome: 'Singapura',
    pais: 'Singapura',
    regiao: 'Ásia-Pacífico',
    coords: [103.82, 1.35],
    intensidade: 83,
    capacidade: '~940 MW',
    provedores: 'Google, AWS, Meta, Alibaba',
    nota: 'Clima tropical eleva exigência energética de refrigeração.',
  },
  {
    nome: 'Seul',
    pais: 'Coreia do Sul',
    regiao: 'Ásia-Pacífico',
    coords: [126.98, 37.57],
    intensidade: 74,
    capacidade: '~680 MW',
    provedores: 'Naver, Kakao, AWS, Microsoft',
    nota: 'Forte ecossistema de semicondutores e nuvem.',
  },
  {
    nome: 'Mumbai / Hyderabad',
    pais: 'Índia',
    regiao: 'Ásia-Pacífico',
    coords: [72.88, 19.08],
    intensidade: 71,
    capacidade: '~820 MW',
    provedores: 'Microsoft, Google, AWS, Reliance',
    nota: 'Expansão acelerada com foco em capacidade de inferência.',
  },
  {
    nome: 'Johor',
    pais: 'Malásia',
    regiao: 'Ásia-Pacífico',
    coords: [103.74, 1.49],
    intensidade: 68,
    capacidade: '~610 MW',
    provedores: 'NVIDIA/YTL, Microsoft, ByteDance',
    nota: 'Novo corredor de data centers de IA no Sudeste Asiático.',
  },
  {
    nome: 'Sydney',
    pais: 'Austrália',
    regiao: 'Ásia-Pacífico',
    coords: [151.21, -33.87],
    intensidade: 65,
    capacidade: '~540 MW',
    provedores: 'AWS, Microsoft, Google',
    nota: 'Principal polo da Oceania em transição para energia solar.',
  },

  // América Latina
  {
    nome: 'São Paulo / Campinas',
    pais: 'Brasil',
    regiao: 'América Latina',
    coords: [-46.63, -23.55],
    intensidade: 68,
    capacidade: '~520 MW',
    provedores: 'Google Cloud, AWS, Microsoft, Oracle',
    nota: 'Maior hub da América Latina, beneficiado por matriz renovável.',
  },
  {
    nome: 'Santiago',
    pais: 'Chile',
    regiao: 'América Latina',
    coords: [-70.67, -33.45],
    intensidade: 56,
    capacidade: '~260 MW',
    provedores: 'Google, Microsoft, AWS',
    nota: 'Debate ativo sobre uso de água em regiões semiáridas.',
  },
  {
    nome: 'Rio de Janeiro',
    pais: 'Brasil',
    regiao: 'América Latina',
    coords: [-43.17, -22.91],
    intensidade: 48,
    capacidade: '~145 MW',
    provedores: 'Elea, Equinix, Scala',
    nota: 'Operação com alta parcela de energia limpa brasileira.',
  },
  {
    nome: 'Fortaleza',
    pais: 'Brasil',
    regiao: 'América Latina',
    coords: [-38.54, -3.72],
    intensidade: 46,
    capacidade: '~130 MW',
    provedores: 'Angola Cables, Elea, projetos IA',
    nota: 'Hub estratégico de cabos submarinos e energia eólica/solar.',
  },
  {
    nome: 'Bogotá',
    pais: 'Colômbia',
    regiao: 'América Latina',
    coords: [-74.07, 4.71],
    intensidade: 40,
    capacidade: '~95 MW',
    provedores: 'Equinix, KIO, provedores regionais',
    nota: 'Crescimento de nuvem corporativa na região andina.',
  },
  {
    nome: 'Buenos Aires',
    pais: 'Argentina',
    regiao: 'América Latina',
    coords: [-58.38, -34.6],
    intensidade: 38,
    capacidade: '~85 MW',
    provedores: 'Cirion, Telecom, provedores locais',
    nota: 'Infraestrutura regional voltada a serviços digitais.',
  },
];

const REGION_VIEWPORT: Record<
  RegiaoFiltro,
  { center: [number, number]; zoom: number }
> = {
  'Todos os data centers': { center: [10, 20], zoom: 1.15 },
  'América do Norte': { center: [-97, 38], zoom: 2.85 },
  Europa: { center: [10, 50], zoom: 3.6 },
  'Ásia-Pacífico': { center: [115, 16], zoom: 2.35 },
  'América Latina': { center: [-60, -16], zoom: 2.6 },
};

type MapaDeCalorProps = {
  selectedRegion: RegiaoKey;
};

export const MapaDeCalor: React.FC<MapaDeCalorProps> = ({ selectedRegion }) => {
  const { locale, t } = useLanguage();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<echarts.ECharts | null>(null);
  const [containerWidth, setContainerWidth] = useState(1000);
  const [zoomOffset, setZoomOffset] = useState(0);
  const [prevRegion, setPrevRegion] = useState<RegiaoKey>(selectedRegion);

  if (selectedRegion !== prevRegion) {
    setPrevRegion(selectedRegion);
    setZoomOffset(0);
  }

  const activeRegion: RegiaoFiltro = REGION_KEY_TO_PT[selectedRegion] ?? 'Todos os data centers';

  const filteredHubs = useMemo(() => {
    if (activeRegion === 'Todos os data centers') return DATA_CENTER_HUBS;
    return DATA_CENTER_HUBS.filter((hub) => hub.regiao === activeRegion);
  }, [activeRegion]);

  const option = useMemo<EChartsCoreOption>(() => {
    const view = REGION_VIEWPORT[activeRegion];
    const currentZoom = Math.min(6, Math.max(1, view.zoom + zoomOffset));
    const isZoomed = currentZoom > 1.8;
    const widthScale = Math.min(1, Math.max(0.55, containerWidth / 1000));
    const hm = t.dados.heatmap;

    const getConcLabel = (intensidade: number) => {
      if (intensidade >= 75) return hm.highConc;
      if (intensidade >= 50) return hm.medConc;
      return hm.lowConc;
    };

    const localizeHub = (hub: DataCenterHub) => {
      if (locale === 'pt') return hub;
      const loc = HUBS_I18N[locale][hub.nome];
      if (!loc) return hub;
      return { ...hub, nome: loc.nome, pais: loc.pais, nota: loc.nota };
    };

    return {
      animation: true,
      animationDuration: 700,
      animationEasing: 'cubicOut',
      backgroundColor: 'transparent',
      tooltip: {
        show: true,
        trigger: 'item',
        confine: true,
        backgroundColor: '#030024',
        borderColor: '#405fa4',
        borderWidth: 1,
        padding: [10, 14],
        textStyle: {
          color: '#f3f6ff',
          fontFamily: 'Inter, sans-serif',
          fontSize: 12,
        },
        formatter: (params: unknown) => {
          const item = params as { name?: string; data?: { hub?: DataCenterHub } };
          const rawHub =
            item.data?.hub ??
            DATA_CENTER_HUBS.find((h) => h.nome === item.name);
          if (!rawHub) return '';
          const hub = localizeHub(rawHub);
          const nivel = getConcLabel(hub.intensidade);
          return [
            `<div style="max-width:250px;white-space:normal;line-height:1.45;">`,
            `<div style="font-weight:700;font-size:14px;margin-bottom:2px;">${hub.nome}</div>`,
            `<div style="color:#999bc8;margin-bottom:6px;">${hub.pais} · ${nivel}</div>`,
            `<div><b>${hm.estCapacity}</b> ${hub.capacidade}</div>`,
            `<div><b>${hm.mainPlayers}</b> ${hub.provedores}</div>`,
            `<div style="margin-top:4px;color:#d6d5e8;">${hub.nota}</div>`,
            `</div>`,
          ].join('');
        },
      },
      visualMap: {
        show: false,
        min: 20,
        max: 100,
        seriesIndex: 0,
        inRange: {
          color: ['#999bc8', '#405fa4', '#deb932', '#de8e32', '#c82333'],
        },
      },
      geo: {
        map: WORLD_MAP_NAME,
        roam: 'move',
        silent: true,
        center: view.center,
        zoom: currentZoom,
        scaleLimit: { min: 1, max: 6 },
        itemStyle: {
          areaColor: '#d6d5e8',
          borderColor: '#f6f6f6',
          borderWidth: 0.9,
        },
      },
      series: [
        {
          name: hm.seriesHeat,
          type: 'heatmap',
          coordinateSystem: 'geo',
          z: 2,
          pointSize: Math.round((isZoomed ? 24 : 18) * widthScale),
          blurSize: Math.round((isZoomed ? 34 : 26) * widthScale),
          minOpacity: 0.02,
          maxOpacity: 0.82,
          silent: true,
          tooltip: { show: false },
          data: filteredHubs.map((hub) => [
            hub.coords[0],
            hub.coords[1],
            hub.intensidade,
          ]),
        },
        {
          name: hm.seriesHubs,
          type: 'effectScatter',
          coordinateSystem: 'geo',
          z: 10,
          silent: false,
          tooltip: { show: true },
          rippleEffect: {
            brushType: 'stroke',
            scale: 2.8,
            period: 4,
          },
          symbolSize: (val: number[]) => {
            const intensity = val[2] ?? 50;
            return Math.max(
              6,
              Math.round((intensity / 100) * 13 * widthScale)
            );
          },
          itemStyle: {
            color: (params: { data?: { hub?: DataCenterHub } }) => {
              const i = params.data?.hub?.intensidade ?? 50;
              if (i >= 75) return '#b52b14';
              if (i >= 50) return '#de8e32';
              return '#09006b';
            },
            shadowBlur: 6,
            shadowColor: 'rgba(3, 0, 36, 0.35)',
          },
          emphasis: {
            scale: 1.4,
          },
          data: filteredHubs.map((hub) => ({
            name: hub.nome,
            value: [hub.coords[0], hub.coords[1], hub.intensidade],
            hub,
          })),
        },
      ],
    };
  }, [activeRegion, containerWidth, filteredHubs, locale, t, zoomOffset]);

  useEffect(() => {
    ensureWorldMapRegistered();
    const el = containerRef.current;
    if (!el) return;

    const instance = echarts.init(el, undefined, { renderer: 'canvas' });
    chartRef.current = instance;

    const resizeObserver = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width;
      if (width && width > 0) {
        setContainerWidth(Math.round(width));
      }
      if (!instance.isDisposed()) {
        instance.resize();
      }
    });
    resizeObserver.observe(el);

    return () => {
      resizeObserver.disconnect();
      instance.dispose();
      chartRef.current = null;
    };
  }, []);

  useEffect(() => {
    const instance = chartRef.current;
    if (!instance || instance.isDisposed()) return;
    instance.setOption(option, { notMerge: true });
  }, [option]);

  return (
    <div className="w-full max-w-[1009.115px] aspect-[1009/665] relative rounded-[24px] bg-[var(--card)] drop-shadow-[0px_10px_5px_var(--elevation-1)] overflow-hidden">
      <div
        ref={containerRef}
        role="img"
        aria-label={t.dados.heatmap.ariaLabel(t.dados.regions[selectedRegion])}
        className="size-full"
      />

      {/* Controles de zoom (+ / - / reset) */}
      <div className="absolute top-4 right-4 z-10 flex flex-col gap-1.5">
        <button
          type="button"
          onClick={() => setZoomOffset((z) => Math.min(4, z + 0.6))}
          aria-label={t.dados.heatmap.zoomIn}
          className="size-8 rounded-[8px] bg-[var(--superfice)]/95 border border-[#afafaf]/70 text-[var(--text-dark)] font-inter font-bold text-[16px] leading-none flex items-center justify-center shadow-xs cursor-pointer hover:bg-white transition-colors"
        >
          +
        </button>
        <button
          type="button"
          onClick={() => setZoomOffset((z) => Math.max(-2, z - 0.6))}
          aria-label={t.dados.heatmap.zoomOut}
          className="size-8 rounded-[8px] bg-[var(--superfice)]/95 border border-[#afafaf]/70 text-[var(--text-dark)] font-inter font-bold text-[16px] leading-none flex items-center justify-center shadow-xs cursor-pointer hover:bg-white transition-colors"
        >
          −
        </button>
        <button
          type="button"
          onClick={() => setZoomOffset(0)}
          aria-label={t.dados.heatmap.resetZoom}
          title={t.dados.heatmap.resetZoom}
          className="size-8 rounded-[8px] bg-[var(--superfice)]/95 border border-[#afafaf]/70 text-[var(--text-dark)] font-inter font-bold text-[13px] leading-none flex items-center justify-center shadow-xs cursor-pointer hover:bg-white transition-colors"
        >
          ↺
        </button>
      </div>

      {/* Legenda de concentração (Alta / Média / Baixa) */}
      <div className="pointer-events-none absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 flex items-center justify-between gap-3">
        <div className="bg-[var(--superfice)]/95 backdrop-blur-xs border border-[#afafaf]/60 rounded-[12px] px-3 py-1.5 sm:px-3.5 sm:py-2 flex flex-wrap items-center gap-3 sm:gap-4 shadow-xs">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="size-2.5 sm:size-3 rounded-full bg-[#b52b14] inline-block" />
            <span className="font-inter font-semibold text-[11px] sm:text-[12px] text-[var(--text-dark)]">
              {t.dados.heatmap.highConc}
            </span>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="size-2.5 sm:size-3 rounded-full bg-[#de8e32] inline-block" />
            <span className="font-inter font-semibold text-[11px] sm:text-[12px] text-[var(--text-dark)]">
              {t.dados.heatmap.medConc}
            </span>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="size-2.5 sm:size-3 rounded-full bg-[#09006b] inline-block" />
            <span className="font-inter font-semibold text-[11px] sm:text-[12px] text-[var(--text-dark)]">
              {t.dados.heatmap.lowConc}
            </span>
          </div>
        </div>

        <div className="hidden md:block bg-[var(--superfice)]/90 border border-[#afafaf]/60 rounded-[10px] px-3 py-1.5 font-inter text-[11px] font-medium text-[#6c6c6c]">
          {t.dados.heatmap.hint}
        </div>
      </div>
    </div>
  );
};
