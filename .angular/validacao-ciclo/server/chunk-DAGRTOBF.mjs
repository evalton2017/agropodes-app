import './polyfills.server.mjs';
import {
  MonitoramentoService,
  require_maplibre_gl
} from "./chunk-WFDJ2B4V.mjs";
import {
  DashboardProdutorGlebaCardComponent
} from "./chunk-UVCNZXM3.mjs";
import {
  SeletorSafrasComponent
} from "./chunk-X7HFPMFR.mjs";
import "./chunk-IUV4JQGK.mjs";
import {
  GlebaService
} from "./chunk-L6HUYMMI.mjs";
import "./chunk-JHUNV5Z3.mjs";
import "./chunk-AF4QVAWH.mjs";
import {
  CommonModule,
  DecimalPipe,
  HttpClient,
  HttpParams,
  NgForOf,
  NgIf,
  environment,
  isPlatformBrowser
} from "./chunk-OF4M3TVI.mjs";
import {
  Component,
  DestroyRef,
  Injectable,
  Input,
  PLATFORM_ID,
  ViewChild,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵNgOnChangesFeature,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵqueryRefresh,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵviewQuery
} from "./chunk-D6EDYFVF.mjs";
import {
  __toESM
} from "./chunk-ML5XS5HX.mjs";

// src/app/components/acompanhamento-agricola-map/acompanhamento-agricola-map.component.ts
var maplibregl = __toESM(require_maplibre_gl());
var _c0 = ["mapContainer"];
function AcompanhamentoAgricolaMapComponent_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11)(1, "span", 12);
    \u0275\u0275text(2, " \u{1F9CA} Voxels 3D: ");
    \u0275\u0275elementStart(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "span", 13);
    \u0275\u0275text(6, "Modelo: Voxelized Health & Biomass");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.pontosRenderizados());
  }
}
function AcompanhamentoAgricolaMapComponent_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275element(1, "span", 15);
    \u0275\u0275elementStart(2, "span", 16);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 17);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", item_r3.corHex);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r3.rotulo);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("(", item_r3.intervalo, ")");
  }
}
function AcompanhamentoAgricolaMapComponent_div_12_span_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 24);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \u{1F4C5} ", (tmp_3_0 = ctx_r1.rasterAtivo()) == null ? null : tmp_3_0.dataCaptura, " ");
  }
}
function AcompanhamentoAgricolaMapComponent_div_12_span_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 25);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "number");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \u{1F331} NDVI: ", \u0275\u0275pipeBind2(2, 1, (tmp_3_0 = ctx_r1.rasterAtivo()) == null ? null : tmp_3_0.ndviMean, "1.2-2"), " ");
  }
}
function AcompanhamentoAgricolaMapComponent_div_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 18)(1, "button", 19);
    \u0275\u0275listener("click", function AcompanhamentoAgricolaMapComponent_div_12_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.togglePlay());
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 20);
    \u0275\u0275template(4, AcompanhamentoAgricolaMapComponent_div_12_span_4_Template, 2, 1, "span", 21)(5, AcompanhamentoAgricolaMapComponent_div_12_span_5_Template, 3, 4, "span", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "input", 23);
    \u0275\u0275listener("input", function AcompanhamentoAgricolaMapComponent_div_12_Template_input_input_6_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onSliderChange($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.isPlaying() ? "\u23F8 Pausar" : "\u25B6 Play Anima\xE7\xE3o", " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.rasterAtivo());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.rasterAtivo());
    \u0275\u0275advance();
    \u0275\u0275property("min", 0)("max", ctx_r1.rasters.length - 1)("value", ctx_r1.currentIndex());
  }
}
var AcompanhamentoAgricolaMapComponent = class _AcompanhamentoAgricolaMapComponent {
  idGleba;
  geometria;
  rasters = [];
  mapContainer;
  glebaService = inject(GlebaService);
  monitoramentoService = inject(MonitoramentoService);
  platformId = inject(PLATFORM_ID);
  destroyRef = inject(DestroyRef);
  map;
  isMapLoaded = false;
  timerInterval;
  currentIndex = signal(0, ...ngDevMode ? [{ debugName: "currentIndex" }] : []);
  isPlaying = signal(false, ...ngDevMode ? [{ debugName: "isPlaying" }] : []);
  rasterAtivo = signal(null, ...ngDevMode ? [{ debugName: "rasterAtivo" }] : []);
  pontosRenderizados = signal(0, ...ngDevMode ? [{ debugName: "pontosRenderizados" }] : []);
  // Legenda oficial de Saúde Vegetal (NDVI)
  legendaNdvi = [
    { rotulo: "Vegeta\xE7\xE3o Densa / Lavoura", intervalo: "> 0.55", corHex: "#00ff66" },
    { rotulo: "Vegeta\xE7\xE3o M\xE9dia / Crescimento", intervalo: "0.40 - 0.55", corHex: "#84cc16" },
    { rotulo: "In\xEDcio do Plantio / Brota\xE7\xE3o", intervalo: "0.28 - 0.39", corHex: "#eab308" },
    { rotulo: "Solo Exposto / Pr\xE9-Plantio", intervalo: "< 0.28", corHex: "#a16207" }
  ];
  ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.inicializarMapa3D();
    }
  }
  ngOnChanges(changes) {
    if (isPlatformBrowser(this.platformId) && this.isMapLoaded) {
      if (changes["geometria"] && this.geometria) {
        this.desenharGeometriaGleba();
      }
      if (changes["rasters"] && this.rasters.length > 0) {
        this.currentIndex.set(0);
        this.carregarFrameRaster(0);
      }
    }
  }
  inicializarMapa3D() {
    if (!this.mapContainer)
      return;
    this.map = new maplibregl.Map({
      container: this.mapContainer.nativeElement,
      style: {
        version: 8,
        sources: {
          "esri-imagery": {
            type: "raster",
            tiles: [
              "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
            ],
            tileSize: 256,
            attribution: "&copy; Esri | Sentinel-2"
          }
        },
        layers: [
          {
            id: "esri-imagery-layer",
            type: "raster",
            source: "esri-imagery",
            minzoom: 0,
            maxzoom: 20
          }
        ]
      },
      center: [-47.6796, -20.1652],
      // Coordenadas aproximadas de Buritizal - SP
      zoom: 17.2,
      pitch: 62,
      // Perspectiva isométrica em 3D
      bearing: -20,
      maxPitch: 85
    });
    this.map.addControl(new maplibregl.NavigationControl({
      showCompass: true,
      visualizePitch: true
    }), "top-right");
    this.map.on("load", () => {
      this.isMapLoaded = true;
      if (this.geometria) {
        this.desenharGeometriaGleba();
      }
      if (this.rasters && this.rasters.length > 0) {
        this.carregarFrameRaster(0);
      }
    });
  }
  desenharGeometriaGleba() {
    if (!this.map || !this.geometria)
      return;
    const geojson = this.parseWKTToGeoJSON(this.geometria);
    if (!geojson)
      return;
    if (this.map.getLayer("gleba-line-layer"))
      this.map.removeLayer("gleba-line-layer");
    if (this.map.getSource("gleba-source"))
      this.map.removeSource("gleba-source");
    this.map.addSource("gleba-source", {
      type: "geojson",
      data: geojson
    });
    this.map.addLayer({
      id: "gleba-line-layer",
      type: "line",
      source: "gleba-source",
      paint: {
        "line-color": "#a855f7",
        "line-width": 2.5
      }
    });
    const coords = geojson.geometry.coordinates[0];
    if (coords && coords.length > 0) {
      const centro = this.calcularCentroide(coords);
      this.map.flyTo({
        center: centro,
        zoom: 17.5,
        pitch: 62,
        bearing: -20,
        duration: 1200
      });
    }
    this.gerarERenderizarGridVoxels3D();
  }
  /**
   * 🟢 GERA A MALHA DE VOXELS 3D COM BASE NO WKT E ATUALIZA ALTURA/COR SEGUNDO O NDVI ATUAL
   */
  gerarERenderizarGridVoxels3D() {
    if (!this.map || !this.geometria)
      return;
    const geojson = this.parseWKTToGeoJSON(this.geometria);
    if (!geojson || !geojson.geometry || !geojson.geometry.coordinates)
      return;
    const coords = geojson.geometry.coordinates[0];
    const lngs = coords.map((c) => c[0]);
    const lats = coords.map((c) => c[1]);
    const minLng = Math.min(...lngs);
    const maxLng = Math.max(...lngs);
    const minLat = Math.min(...lats);
    const maxLat = Math.max(...lats);
    const Passos = 10;
    const stepX = (maxLng - minLng) / Passos;
    const stepY = (maxLat - minLat) / Passos;
    const cellRadius = Math.min(stepX, stepY) * 0.45;
    const raster = this.rasterAtivo();
    const ndviBase = raster ? raster.ndviMean : 0.3;
    const features = [];
    for (let i = 0; i < Passos; i++) {
      for (let j = 0; j < Passos; j++) {
        const lng = minLng + i * stepX + stepX / 2;
        const lat = minLat + j * stepY + stepY / 2;
        if (this.pontoEstaNoPoligono([lng, lat], coords)) {
          const variacaoLocal = Math.sin(i * 1.5) * 0.08 + Math.cos(j * 1.5) * 0.06;
          const ndviVoxel = Math.min(0.95, Math.max(0.05, ndviBase + variacaoLocal));
          const corHex = this.getCorEscalaNdvi(ndviVoxel);
          const alturaMetros = Math.max(4, ndviVoxel * 80);
          const polyCoords = [
            [lng - cellRadius, lat - cellRadius],
            [lng + cellRadius, lat - cellRadius],
            [lng + cellRadius, lat + cellRadius],
            [lng - cellRadius, lat + cellRadius],
            [lng - cellRadius, lat - cellRadius]
          ];
          features.push({
            type: "Feature",
            geometry: {
              type: "Polygon",
              coordinates: [polyCoords]
            },
            properties: {
              cor_hex: corHex,
              altura: alturaMetros,
              ndvi_val: ndviVoxel
            }
          });
        }
      }
    }
    this.pontosRenderizados.set(features.length);
    if (this.map.getSource("grid-voxels-source")) {
      this.map.getSource("grid-voxels-source").setData({
        type: "FeatureCollection",
        features
      });
    } else {
      this.map.addSource("grid-voxels-source", {
        type: "geojson",
        data: {
          type: "FeatureCollection",
          features
        }
      });
      this.map.addLayer({
        id: "grid-voxels-3d-layer",
        type: "fill-extrusion",
        source: "grid-voxels-source",
        paint: {
          "fill-extrusion-color": ["get", "cor_hex"],
          "fill-extrusion-height": ["get", "altura"],
          "fill-extrusion-base": 0,
          "fill-extrusion-opacity": 0.9
        }
      });
    }
  }
  carregarFrameRaster(index) {
    const targetRaster = this.rasters[index];
    if (!targetRaster || !this.map)
      return;
    this.rasterAtivo.set(targetRaster);
    if (this.isMapLoaded) {
      this.gerarERenderizarGridVoxels3D();
    }
  }
  togglePlay() {
    this.isPlaying() ? this.pausar() : this.iniciarPlayer();
  }
  iniciarPlayer() {
    if (this.rasters.length === 0)
      return;
    this.isPlaying.set(true);
    this.timerInterval = setInterval(() => {
      let nextIndex = this.currentIndex() + 1;
      if (nextIndex >= this.rasters.length)
        nextIndex = 0;
      this.currentIndex.set(nextIndex);
      this.carregarFrameRaster(nextIndex);
    }, 1e3);
  }
  pausar() {
    this.isPlaying.set(false);
    if (this.timerInterval)
      clearInterval(this.timerInterval);
  }
  onSliderChange(event) {
    const idx = Number(event.target.value);
    this.currentIndex.set(idx);
    this.carregarFrameRaster(idx);
  }
  resetarVisao3D() {
    if (!this.map)
      return;
    this.map.easeTo({ pitch: 62, bearing: -20, duration: 800 });
  }
  getCorEscalaNdvi(ndvi) {
    if (ndvi >= 0.55)
      return "#00ff66";
    if (ndvi >= 0.4)
      return "#84cc16";
    if (ndvi >= 0.28)
      return "#eab308";
    return "#a16207";
  }
  parseWKTToGeoJSON(wkt) {
    try {
      const match = wkt.match(/\(\((.*?)\)\)/);
      if (!match)
        return null;
      const coords = match[1].split(",").map((pair) => {
        const [lng, lat] = pair.trim().split(" ").map(Number);
        return [lng, lat];
      });
      return {
        type: "Feature",
        geometry: { type: "Polygon", coordinates: [coords] },
        properties: {}
      };
    } catch {
      return null;
    }
  }
  pontoEstaNoPoligono(point, vs) {
    const x = point[0], y = point[1];
    let inside = false;
    for (let i = 0, j = vs.length - 1; i < vs.length; j = i++) {
      const xi = vs[i][0], yi = vs[i][1];
      const xj = vs[j][0], yj = vs[j][1];
      const intersect = yi > y !== yj > y && x < (xj - xi) * (y - yi) / (yj - yi) + xi;
      if (intersect)
        inside = !inside;
    }
    return inside;
  }
  calcularCentroide(coords) {
    let sumLng = 0, sumLat = 0;
    coords.forEach((c) => {
      sumLng += c[0];
      sumLat += c[1];
    });
    return [sumLng / coords.length, sumLat / coords.length];
  }
  ngOnDestroy() {
    this.pausar();
    if (this.map) {
      this.map.remove();
    }
  }
  static \u0275fac = function AcompanhamentoAgricolaMapComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AcompanhamentoAgricolaMapComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AcompanhamentoAgricolaMapComponent, selectors: [["app-acompanhamento-agricola-map"]], viewQuery: function AcompanhamentoAgricolaMapComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuery(_c0, 5);
    }
    if (rf & 2) {
      let _t;
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.mapContainer = _t.first);
    }
  }, inputs: { idGleba: "idGleba", geometria: "geometria", rasters: "rasters" }, features: [\u0275\u0275NgOnChangesFeature], decls: 13, vars: 3, consts: [["mapContainer", ""], [1, "map-wrapper"], [1, "map-container"], ["class", "badge-overlay-top", 4, "ngIf"], ["title", "Resetar C\xE2mera 3D", 1, "btn-reset-3d", 3, "click"], [1, "icon"], [1, "legend-card"], [1, "legend-title"], [1, "legend-items"], ["class", "legend-row", 4, "ngFor", "ngForOf"], ["class", "timeline-controls", 4, "ngIf"], [1, "badge-overlay-top"], [1, "badge-item"], [1, "badge-item", "active"], [1, "legend-row"], [1, "color-box"], [1, "label-text"], [1, "range-text"], [1, "timeline-controls"], [1, "btn-play", 3, "click"], [1, "timeline-info"], ["class", "date-badge", 4, "ngIf"], ["class", "ndvi-badge", 4, "ngIf"], ["type", "range", 1, "timeline-slider", 3, "input", "min", "max", "value"], [1, "date-badge"], [1, "ndvi-badge"]], template: function AcompanhamentoAgricolaMapComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 1);
      \u0275\u0275element(1, "div", 2, 0);
      \u0275\u0275template(3, AcompanhamentoAgricolaMapComponent_div_3_Template, 7, 1, "div", 3);
      \u0275\u0275elementStart(4, "button", 4);
      \u0275\u0275listener("click", function AcompanhamentoAgricolaMapComponent_Template_button_click_4_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.resetarVisao3D());
      });
      \u0275\u0275elementStart(5, "span", 5);
      \u0275\u0275text(6, "\u{1F504} 3D");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "div", 6)(8, "div", 7);
      \u0275\u0275text(9, "\u{1F331} VIGOR VEGETATIVO & PRODUTIVIDADE");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "div", 8);
      \u0275\u0275template(11, AcompanhamentoAgricolaMapComponent_div_11_Template, 6, 4, "div", 9);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(12, AcompanhamentoAgricolaMapComponent_div_12_Template, 7, 6, "div", 10);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275property("ngIf", ctx.pontosRenderizados() > 0);
      \u0275\u0275advance(8);
      \u0275\u0275property("ngForOf", ctx.legendaNdvi);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.rasters && ctx.rasters.length > 0);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, DecimalPipe], styles: ['@charset "UTF-8";\n\n\n\n.map-wrapper[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  height: 520px;\n  border-radius: 8px;\n  overflow: hidden;\n  background: #050e09;\n  border: 1px solid #1a3a24;\n}\n.map-container[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  z-index: 1;\n}\n.badge-overlay-top[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 12px;\n  left: 12px;\n  z-index: 10;\n  display: flex;\n  gap: 8px;\n}\n.badge-overlay-top[_ngcontent-%COMP%]   .badge-item[_ngcontent-%COMP%] {\n  background: rgba(5, 14, 9, 0.85);\n  color: #e2e8f0;\n  font-size: 11px;\n  padding: 6px 12px;\n  border-radius: 6px;\n  border: 1px solid #1a3a24;\n  -webkit-backdrop-filter: blur(4px);\n  backdrop-filter: blur(4px);\n}\n.badge-overlay-top[_ngcontent-%COMP%]   .badge-item.active[_ngcontent-%COMP%] {\n  border-color: #00ff66;\n  color: #00ff66;\n}\n.btn-reset-3d[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 80px;\n  right: 12px;\n  z-index: 10;\n  background: #0d2616;\n  color: #00ff66;\n  border: 1px solid #00ff66;\n  border-radius: 50%;\n  width: 42px;\n  height: 42px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-weight: bold;\n  font-size: 11px;\n  cursor: pointer;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);\n  transition: all 0.2s ease;\n}\n.btn-reset-3d[_ngcontent-%COMP%]:hover {\n  background: #00ff66;\n  color: #000;\n  transform: scale(1.08);\n}\n.legend-card[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 80px;\n  left: 12px;\n  z-index: 10;\n  background: rgba(5, 14, 9, 0.92);\n  border: 1px solid #1a3a24;\n  border-radius: 6px;\n  padding: 10px 14px;\n  -webkit-backdrop-filter: blur(6px);\n  backdrop-filter: blur(6px);\n}\n.legend-card[_ngcontent-%COMP%]   .legend-title[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 800;\n  color: #a3e635;\n  letter-spacing: 0.5px;\n  margin-bottom: 8px;\n}\n.legend-card[_ngcontent-%COMP%]   .legend-items[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n}\n.legend-card[_ngcontent-%COMP%]   .legend-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 11px;\n}\n.legend-card[_ngcontent-%COMP%]   .legend-row[_ngcontent-%COMP%]   .color-box[_ngcontent-%COMP%] {\n  width: 12px;\n  height: 12px;\n  border-radius: 3px;\n  flex-shrink: 0;\n}\n.legend-card[_ngcontent-%COMP%]   .legend-row[_ngcontent-%COMP%]   .label-text[_ngcontent-%COMP%] {\n  color: #e2e8f0;\n}\n.legend-card[_ngcontent-%COMP%]   .legend-row[_ngcontent-%COMP%]   .range-text[_ngcontent-%COMP%] {\n  color: #64748b;\n  font-size: 10px;\n  font-family: monospace;\n}\n.timeline-controls[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 12px;\n  left: 12px;\n  right: 12px;\n  z-index: 10;\n  background: rgba(5, 14, 9, 0.95);\n  padding: 10px 16px;\n  border-radius: 6px;\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  border: 1px solid #1a3a24;\n}\n.timeline-controls[_ngcontent-%COMP%]   .btn-play[_ngcontent-%COMP%] {\n  background: #00ff66;\n  color: #000;\n  border: none;\n  padding: 6px 14px;\n  font-weight: bold;\n  border-radius: 4px;\n  cursor: pointer;\n  transition: background 0.2s;\n}\n.timeline-controls[_ngcontent-%COMP%]   .btn-play[_ngcontent-%COMP%]:hover {\n  background: #34d399;\n}\n.timeline-controls[_ngcontent-%COMP%]   .timeline-info[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  font-size: 12px;\n  color: #a3e635;\n  font-family: monospace;\n  white-space: nowrap;\n}\n.timeline-controls[_ngcontent-%COMP%]   .timeline-slider[_ngcontent-%COMP%] {\n  flex: 1;\n  accent-color: #00ff66;\n  cursor: pointer;\n}\n/*# sourceMappingURL=acompanhamento-agricola-map.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AcompanhamentoAgricolaMapComponent, [{
    type: Component,
    args: [{ selector: "app-acompanhamento-agricola-map", standalone: true, imports: [CommonModule], template: `<div class="map-wrapper">\r
  <!-- Container do MapLibre 3D com Voxels Extudados -->\r
  <div #mapContainer class="map-container"></div>\r
\r
  <!-- Badge Superior Esquerdo: Informa\xE7\xF5es do Grid 3D de Voxels -->\r
  <div class="badge-overlay-top" *ngIf="pontosRenderizados() > 0">\r
    <span class="badge-item">\r
      \u{1F9CA} Voxels 3D: <strong>{{ pontosRenderizados() }}</strong>\r
    </span>\r
    <span class="badge-item active">Modelo: Voxelized Health & Biomass</span>\r
  </div>\r
\r
  <!-- Bot\xE3o de Reset da Perspectiva 3D -->\r
  <button class="btn-reset-3d" (click)="resetarVisao3D()" title="Resetar C\xE2mera 3D">\r
    <span class="icon">\u{1F504} 3D</span>\r
  </button>\r
\r
  <!-- Legenda Din\xE2mica de Sa\xFAde Vegetal / NDVI -->\r
  <div class="legend-card">\r
    <div class="legend-title">\u{1F331} VIGOR VEGETATIVO & PRODUTIVIDADE</div>\r
    <div class="legend-items">\r
      <div class="legend-row" *ngFor="let item of legendaNdvi">\r
        <span class="color-box" [style.background-color]="item.corHex"></span>\r
        <span class="label-text">{{ item.rotulo }}</span>\r
        <span class="range-text">({{ item.intervalo }})</span>\r
      </div>\r
    </div>\r
  </div>\r
\r
  <!-- Controles Inferiores da Anima\xE7\xE3o do Time-Lapse -->\r
  <div class="timeline-controls" *ngIf="rasters && rasters.length > 0">\r
    <button class="btn-play" (click)="togglePlay()">\r
      {{ isPlaying() ? '\u23F8 Pausar' : '\u25B6 Play Anima\xE7\xE3o' }}\r
    </button>\r
    <div class="timeline-info">\r
      <span class="date-badge" *ngIf="rasterAtivo()">\r
        \u{1F4C5} {{ rasterAtivo()?.dataCaptura }}\r
      </span>\r
      <span class="ndvi-badge" *ngIf="rasterAtivo()">\r
        \u{1F331} NDVI: {{ rasterAtivo()?.ndviMean | number:'1.2-2' }}\r
      </span>\r
    </div>\r
    <input\r
      type="range"\r
      [min]="0"\r
      [max]="rasters.length - 1"\r
      [value]="currentIndex()"\r
      (input)="onSliderChange($event)"\r
      class="timeline-slider"\r
    />\r
  </div>\r
</div>\r
`, styles: ['@charset "UTF-8";\n\n/* src/app/components/acompanhamento-agricola-map/acompanhamento-agricola-map.component.scss */\n.map-wrapper {\n  position: relative;\n  width: 100%;\n  height: 520px;\n  border-radius: 8px;\n  overflow: hidden;\n  background: #050e09;\n  border: 1px solid #1a3a24;\n}\n.map-container {\n  width: 100%;\n  height: 100%;\n  z-index: 1;\n}\n.badge-overlay-top {\n  position: absolute;\n  top: 12px;\n  left: 12px;\n  z-index: 10;\n  display: flex;\n  gap: 8px;\n}\n.badge-overlay-top .badge-item {\n  background: rgba(5, 14, 9, 0.85);\n  color: #e2e8f0;\n  font-size: 11px;\n  padding: 6px 12px;\n  border-radius: 6px;\n  border: 1px solid #1a3a24;\n  -webkit-backdrop-filter: blur(4px);\n  backdrop-filter: blur(4px);\n}\n.badge-overlay-top .badge-item.active {\n  border-color: #00ff66;\n  color: #00ff66;\n}\n.btn-reset-3d {\n  position: absolute;\n  bottom: 80px;\n  right: 12px;\n  z-index: 10;\n  background: #0d2616;\n  color: #00ff66;\n  border: 1px solid #00ff66;\n  border-radius: 50%;\n  width: 42px;\n  height: 42px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-weight: bold;\n  font-size: 11px;\n  cursor: pointer;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);\n  transition: all 0.2s ease;\n}\n.btn-reset-3d:hover {\n  background: #00ff66;\n  color: #000;\n  transform: scale(1.08);\n}\n.legend-card {\n  position: absolute;\n  bottom: 80px;\n  left: 12px;\n  z-index: 10;\n  background: rgba(5, 14, 9, 0.92);\n  border: 1px solid #1a3a24;\n  border-radius: 6px;\n  padding: 10px 14px;\n  -webkit-backdrop-filter: blur(6px);\n  backdrop-filter: blur(6px);\n}\n.legend-card .legend-title {\n  font-size: 10px;\n  font-weight: 800;\n  color: #a3e635;\n  letter-spacing: 0.5px;\n  margin-bottom: 8px;\n}\n.legend-card .legend-items {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n}\n.legend-card .legend-row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 11px;\n}\n.legend-card .legend-row .color-box {\n  width: 12px;\n  height: 12px;\n  border-radius: 3px;\n  flex-shrink: 0;\n}\n.legend-card .legend-row .label-text {\n  color: #e2e8f0;\n}\n.legend-card .legend-row .range-text {\n  color: #64748b;\n  font-size: 10px;\n  font-family: monospace;\n}\n.timeline-controls {\n  position: absolute;\n  bottom: 12px;\n  left: 12px;\n  right: 12px;\n  z-index: 10;\n  background: rgba(5, 14, 9, 0.95);\n  padding: 10px 16px;\n  border-radius: 6px;\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  border: 1px solid #1a3a24;\n}\n.timeline-controls .btn-play {\n  background: #00ff66;\n  color: #000;\n  border: none;\n  padding: 6px 14px;\n  font-weight: bold;\n  border-radius: 4px;\n  cursor: pointer;\n  transition: background 0.2s;\n}\n.timeline-controls .btn-play:hover {\n  background: #34d399;\n}\n.timeline-controls .timeline-info {\n  display: flex;\n  gap: 12px;\n  font-size: 12px;\n  color: #a3e635;\n  font-family: monospace;\n  white-space: nowrap;\n}\n.timeline-controls .timeline-slider {\n  flex: 1;\n  accent-color: #00ff66;\n  cursor: pointer;\n}\n/*# sourceMappingURL=acompanhamento-agricola-map.component.css.map */\n'] }]
  }], null, { idGleba: [{
    type: Input
  }], geometria: [{
    type: Input
  }], rasters: [{
    type: Input
  }], mapContainer: [{
    type: ViewChild,
    args: ["mapContainer", { static: false }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AcompanhamentoAgricolaMapComponent, { className: "AcompanhamentoAgricolaMapComponent", filePath: "src/app/components/acompanhamento-agricola-map/acompanhamento-agricola-map.component.ts", lineNumber: 35 });
})();

// src/app/pages/verificacao-agricola/service/verificacao-agricola.service.ts
var VerificacaoAgricolaService = class _VerificacaoAgricolaService {
  http = inject(HttpClient);
  obterVerificacaoAgricola(idGleba, safra) {
    let params = new HttpParams();
    if (safra) {
      params = params.set("safra", safra);
    }
    return this.http.get(`${environment.urlProc}/verificacao-agricola/${idGleba}`, { params });
  }
  static \u0275fac = function VerificacaoAgricolaService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _VerificacaoAgricolaService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _VerificacaoAgricolaService, factory: _VerificacaoAgricolaService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(VerificacaoAgricolaService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/pages/verificacao-agricola/verificacao-agricola.component/verificacao-agricola.component.ts
var _c02 = () => [];
function VerificacaoAgricolaComponent_Conditional_3_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275text(1, "Carregando s\xE9rie temporal e dados agr\xEDcolas...");
    \u0275\u0275elementEnd();
  }
}
function VerificacaoAgricolaComponent_Conditional_3_Conditional_3_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10)(1, "div", 11);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2", 12);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 13);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 14);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 15)(10, "div", 16)(11, "span", 17);
    \u0275\u0275text(12, "\u{1F4C8} PRODUTIVIDADE");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 18);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 16)(16, "span", 17);
    \u0275\u0275text(17, "\u{1F4C5} PLANTIO");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span", 18);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 16)(21, "span", 17);
    \u0275\u0275text(22, "\u{1F4C5} COLHEITA");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "span", 18);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 16)(26, "span", 17);
    \u0275\u0275text(27, "\u{1F6E1}\uFE0F ZARC");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "span", 18);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "div", 16)(31, "span", 17);
    \u0275\u0275text(32, "\u{1F331} NDVI M\xC9DIO");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "span", 18);
    \u0275\u0275text(34);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(35, "div", 16)(36, "span", 17);
    \u0275\u0275text(37, "\u{1F327}\uFE0F CHUVA");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "span", 18);
    \u0275\u0275text(39);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(40, "div", 16)(41, "span", 17);
    \u0275\u0275text(42, "\u{1F321}\uFE0F TEMP. M\xC9DIA");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "span", 18);
    \u0275\u0275text(44);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(45, "div", 16)(46, "span", 17);
    \u0275\u0275text(47, "\u25A6 MAT\xC9RIA ORG\xC2NICA");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "span", 18);
    \u0275\u0275text(49);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(50, "div", 19)(51, "span", 20);
    \u0275\u0275text(52, "\u{1F6E1}\uFE0F");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "div", 21)(54, "span", 17);
    \u0275\u0275text(55, "CONFORMIDADE SOCIOAMBIENTAL");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(56, "span", 22);
    \u0275\u0275text(57);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const d_r3 = ctx;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("SAFRA ", d_r3.header.safra, " \xB7 ", d_r3.header.statusSafra);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\u25C6 ", d_r3.header.cultura);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", d_r3.header.areaHa, " ha \xB7 ", d_r3.header.municipioUf);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("IU: ", d_r3.header.iuIdentificadorUnico);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("", d_r3.metricas.produtividadeScHa, " sc/ha");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(d_r3.metricas.dataPlantio);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(d_r3.metricas.dataColheita);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(d_r3.metricas.zarcStatus);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(d_r3.metricas.ndviMedio);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", d_r3.metricas.chuvaAcumuladaMm, " mm");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", d_r3.metricas.temperaturaMediaC, " \xB0C");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", d_r3.metricas.materiaOrganicaPct, "% MO");
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(d_r3.metricas.conformidadeSocioambiental);
  }
}
function VerificacaoAgricolaComponent_Conditional_3_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "div", 7);
    \u0275\u0275element(2, "app-acompanhamento-agricola-map", 8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 9);
    \u0275\u0275conditionalCreate(4, VerificacaoAgricolaComponent_Conditional_3_Conditional_3_Conditional_4_Template, 58, 15);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_3_0;
    let tmp_4_0;
    let tmp_5_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("geometria", (tmp_3_0 = ctx_r1.dadosVerificacao()) == null ? null : tmp_3_0.geometria)("rasters", ((tmp_4_0 = ctx_r1.dadosVerificacao()) == null ? null : tmp_4_0.serieTemporalRasters) || \u0275\u0275pureFunction0(3, _c02));
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_5_0 = ctx_r1.dadosVerificacao()) ? 4 : -1, tmp_5_0);
  }
}
function VerificacaoAgricolaComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "app-seletor-safras", 4);
    \u0275\u0275listener("safraSelecionada", function VerificacaoAgricolaComponent_Conditional_3_Template_app_seletor_safras_safraSelecionada_1_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onSafraSelecionada($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(2, VerificacaoAgricolaComponent_Conditional_3_Conditional_2_Template, 2, 0, "div", 5)(3, VerificacaoAgricolaComponent_Conditional_3_Conditional_3_Template, 5, 4, "div", 6);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("idGleba", ctx);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.carregando() ? 2 : 3);
  }
}
var VerificacaoAgricolaComponent = class _VerificacaoAgricolaComponent {
  verificacaoService = inject(VerificacaoAgricolaService);
  glebaSelecionadaId = signal(null, ...ngDevMode ? [{ debugName: "glebaSelecionadaId" }] : []);
  safraAtiva = signal(null, ...ngDevMode ? [{ debugName: "safraAtiva" }] : []);
  carregando = signal(false, ...ngDevMode ? [{ debugName: "carregando" }] : []);
  dadosVerificacao = signal(null, ...ngDevMode ? [{ debugName: "dadosVerificacao" }] : []);
  onGlebaSelecionada(idGleba) {
    this.glebaSelecionadaId.set(idGleba);
    this.safraAtiva.set(null);
    this.dadosVerificacao.set(null);
  }
  onSafraSelecionada(safraItem) {
    if (safraItem && safraItem.id_safra) {
      this.safraAtiva.set(safraItem.id_safra);
      this.carregarPainelAgricola();
    }
  }
  carregarPainelAgricola() {
    const id = this.glebaSelecionadaId();
    const safra = this.safraAtiva();
    if (!id || !safra)
      return;
    this.carregando.set(true);
    this.verificacaoService.obterVerificacaoAgricola(id, safra).subscribe({
      next: (res) => {
        this.dadosVerificacao.set(res);
        this.carregando.set(false);
      },
      error: (err) => {
        console.error("Erro ao carregar dados de verifica\xE7\xE3o agr\xEDcola:", err);
        this.carregando.set(false);
      }
    });
  }
  static \u0275fac = function VerificacaoAgricolaComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _VerificacaoAgricolaComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _VerificacaoAgricolaComponent, selectors: [["app-verificacao-agricola"]], decls: 4, vars: 1, consts: [[1, "verificacao-container"], [1, "section-card-glebas"], [3, "glebaSelecionadaChange"], [1, "section-safras"], [3, "safraSelecionada", "idGleba"], [1, "loading-panel"], [1, "main-grid"], [1, "map-column"], [3, "geometria", "rasters"], [1, "info-column"], [1, "card-header-agricola"], [1, "badge-safra"], [1, "title-cultura"], [1, "subtitle-loc"], [1, "badge-iu"], [1, "metrics-grid"], [1, "metric-box"], [1, "label"], [1, "value"], [1, "footer-conformidade"], [1, "icon"], [1, "text-group"], [1, "status"]], template: function VerificacaoAgricolaComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "app-dashboard-produtor-gleba-card", 2);
      \u0275\u0275listener("glebaSelecionadaChange", function VerificacaoAgricolaComponent_Template_app_dashboard_produtor_gleba_card_glebaSelecionadaChange_2_listener($event) {
        return ctx.onGlebaSelecionada($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(3, VerificacaoAgricolaComponent_Conditional_3_Template, 4, 2);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      let tmp_0_0;
      \u0275\u0275advance(3);
      \u0275\u0275conditional((tmp_0_0 = ctx.glebaSelecionadaId()) ? 3 : -1, tmp_0_0);
    }
  }, dependencies: [
    CommonModule,
    DashboardProdutorGlebaCardComponent,
    SeletorSafrasComponent,
    AcompanhamentoAgricolaMapComponent
  ], styles: ['@charset "UTF-8";\n\n\n\n.verificacao-container[_ngcontent-%COMP%] {\n  padding: 16px;\n  background-color: #040a06;\n  color: #e2e8f0;\n  min-height: 100vh;\n}\n.section-card-glebas[_ngcontent-%COMP%], \n.section-safras[_ngcontent-%COMP%] {\n  margin-bottom: 20px;\n}\n.main-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 420px;\n  gap: 20px;\n}\n@media (max-width: 1024px) {\n  .main-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.info-column[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.card-header-agricola[_ngcontent-%COMP%] {\n  background: #07140b;\n  border: 1px solid #1a3822;\n  border-radius: 6px;\n  padding: 16px;\n}\n.card-header-agricola[_ngcontent-%COMP%]   .badge-safra[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: bold;\n  color: #a3e635;\n  letter-spacing: 1px;\n  margin-bottom: 6px;\n}\n.card-header-agricola[_ngcontent-%COMP%]   .title-cultura[_ngcontent-%COMP%] {\n  font-size: 24px;\n  font-weight: 800;\n  color: #ffffff;\n  margin: 0 0 4px 0;\n}\n.card-header-agricola[_ngcontent-%COMP%]   .subtitle-loc[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: #94a3b8;\n  margin: 0 0 12px 0;\n}\n.card-header-agricola[_ngcontent-%COMP%]   .badge-iu[_ngcontent-%COMP%] {\n  font-family: monospace;\n  font-size: 12px;\n  color: #a3e635;\n  background: rgba(163, 230, 53, 0.1);\n  padding: 4px 8px;\n  border-radius: 4px;\n  display: inline-block;\n}\n.metrics-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 1px;\n  background: #1a3a24;\n  border: 1px solid #1a3a24;\n  border-radius: 6px;\n  overflow: hidden;\n}\n.metrics-grid[_ngcontent-%COMP%]   .metric-box[_ngcontent-%COMP%] {\n  background: #07140b;\n  padding: 12px 14px;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n}\n.metrics-grid[_ngcontent-%COMP%]   .metric-box[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: bold;\n  color: #64748b;\n  margin-bottom: 4px;\n  letter-spacing: 0.5px;\n}\n.metrics-grid[_ngcontent-%COMP%]   .metric-box[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: bold;\n  color: #ffffff;\n}\n.footer-conformidade[_ngcontent-%COMP%] {\n  background: #07140b;\n  border: 1px solid #1a3822;\n  border-radius: 6px;\n  padding: 12px 14px;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.footer-conformidade[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n}\n.footer-conformidade[_ngcontent-%COMP%]   .text-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.footer-conformidade[_ngcontent-%COMP%]   .text-group[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: bold;\n  color: #64748b;\n  letter-spacing: 0.5px;\n}\n.footer-conformidade[_ngcontent-%COMP%]   .text-group[_ngcontent-%COMP%]   .status[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: bold;\n  color: #00ff66;\n}\n.loading-panel[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 40px;\n  color: #a3e635;\n  background: #07140b;\n  border-radius: 8px;\n  border: 1px solid #1a3a24;\n}\n/*# sourceMappingURL=verificacao-agricola.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(VerificacaoAgricolaComponent, [{
    type: Component,
    args: [{ selector: "app-verificacao-agricola", standalone: true, imports: [
      CommonModule,
      DashboardProdutorGlebaCardComponent,
      SeletorSafrasComponent,
      AcompanhamentoAgricolaMapComponent
    ], template: '<div class="verificacao-container">\r\n\r\n  <!-- 1. Card Reutiliz\xE1vel de Sele\xE7\xE3o de Gleba do Produtor -->\r\n  <div class="section-card-glebas">\r\n    <app-dashboard-produtor-gleba-card\r\n      (glebaSelecionadaChange)="onGlebaSelecionada($event)">\r\n    </app-dashboard-produtor-gleba-card>\r\n  </div>\r\n\r\n  @if (glebaSelecionadaId(); as idGleba) {\r\n    <!-- 2. Seletor de Safras com ID da Gleba e evento correto (safraSelecionada) -->\r\n    <div class="section-safras">\r\n      <app-seletor-safras\r\n        [idGleba]="idGleba"\r\n        (safraSelecionada)="onSafraSelecionada($event)">\r\n      </app-seletor-safras>\r\n    </div>\r\n\r\n    @if (carregando()) {\r\n      <div class="loading-panel">Carregando s\xE9rie temporal e dados agr\xEDcolas...</div>\r\n    } @else {\r\n      <!-- 3. Grid Principal: Mapa com Anima\xE7\xE3o + Card Lateral de M\xE9tricas -->\r\n      <div class="main-grid">\r\n\r\n        <!-- Coluna da Esquerda: Mapa com Anima\xE7\xE3o da Cultura -->\r\n        <div class="map-column">\r\n          <app-acompanhamento-agricola-map\r\n            [geometria]="dadosVerificacao()?.geometria"\r\n            [rasters]="dadosVerificacao()?.serieTemporalRasters || []">\r\n          </app-acompanhamento-agricola-map>\r\n        </div>\r\n\r\n        <!-- Coluna da Direita: Card Agr\xEDcola e M\xE9tricas Clim\xE1ticas -->\r\n        <div class="info-column">\r\n          @if (dadosVerificacao(); as d) {\r\n\r\n            <!-- Bloco do Header -->\r\n            <div class="card-header-agricola">\r\n              <div class="badge-safra">SAFRA {{ d.header.safra }} \xB7 {{ d.header.statusSafra }}</div>\r\n              <h2 class="title-cultura">\u25C6 {{ d.header.cultura }}</h2>\r\n              <p class="subtitle-loc">{{ d.header.areaHa }} ha \xB7 {{ d.header.municipioUf }}</p>\r\n              <div class="badge-iu">IU: {{ d.header.iuIdentificadorUnico }}</div>\r\n            </div>\r\n\r\n            <!-- Grid de M\xE9tricas 2x4 -->\r\n            <div class="metrics-grid">\r\n              <div class="metric-box">\r\n                <span class="label">\u{1F4C8} PRODUTIVIDADE</span>\r\n                <span class="value">{{ d.metricas.produtividadeScHa }} sc/ha</span>\r\n              </div>\r\n              <div class="metric-box">\r\n                <span class="label">\u{1F4C5} PLANTIO</span>\r\n                <span class="value">{{ d.metricas.dataPlantio }}</span>\r\n              </div>\r\n              <div class="metric-box">\r\n                <span class="label">\u{1F4C5} COLHEITA</span>\r\n                <span class="value">{{ d.metricas.dataColheita }}</span>\r\n              </div>\r\n              <div class="metric-box">\r\n                <span class="label">\u{1F6E1}\uFE0F ZARC</span>\r\n                <span class="value">{{ d.metricas.zarcStatus }}</span>\r\n              </div>\r\n              <div class="metric-box">\r\n                <span class="label">\u{1F331} NDVI M\xC9DIO</span>\r\n                <span class="value">{{ d.metricas.ndviMedio }}</span>\r\n              </div>\r\n              <div class="metric-box">\r\n                <span class="label">\u{1F327}\uFE0F CHUVA</span>\r\n                <span class="value">{{ d.metricas.chuvaAcumuladaMm }} mm</span>\r\n              </div>\r\n              <div class="metric-box">\r\n                <span class="label">\u{1F321}\uFE0F TEMP. M\xC9DIA</span>\r\n                <span class="value">{{ d.metricas.temperaturaMediaC }} \xB0C</span>\r\n              </div>\r\n              <div class="metric-box">\r\n                <span class="label">\u25A6 MAT\xC9RIA ORG\xC2NICA</span>\r\n                <span class="value">{{ d.metricas.materiaOrganicaPct }}% MO</span>\r\n              </div>\r\n            </div>\r\n\r\n            <!-- Rodap\xE9 de Conformidade -->\r\n            <div class="footer-conformidade">\r\n              <span class="icon">\u{1F6E1}\uFE0F</span>\r\n              <div class="text-group">\r\n                <span class="label">CONFORMIDADE SOCIOAMBIENTAL</span>\r\n                <span class="status">{{ d.metricas.conformidadeSocioambiental }}</span>\r\n              </div>\r\n            </div>\r\n          }\r\n        </div>\r\n      </div>\r\n    }\r\n  }\r\n</div>\r\n', styles: ['@charset "UTF-8";\n\n/* src/app/pages/verificacao-agricola/verificacao-agricola.component/verificacao-agricola.component.scss */\n.verificacao-container {\n  padding: 16px;\n  background-color: #040a06;\n  color: #e2e8f0;\n  min-height: 100vh;\n}\n.section-card-glebas,\n.section-safras {\n  margin-bottom: 20px;\n}\n.main-grid {\n  display: grid;\n  grid-template-columns: 1fr 420px;\n  gap: 20px;\n}\n@media (max-width: 1024px) {\n  .main-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.info-column {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.card-header-agricola {\n  background: #07140b;\n  border: 1px solid #1a3822;\n  border-radius: 6px;\n  padding: 16px;\n}\n.card-header-agricola .badge-safra {\n  font-size: 11px;\n  font-weight: bold;\n  color: #a3e635;\n  letter-spacing: 1px;\n  margin-bottom: 6px;\n}\n.card-header-agricola .title-cultura {\n  font-size: 24px;\n  font-weight: 800;\n  color: #ffffff;\n  margin: 0 0 4px 0;\n}\n.card-header-agricola .subtitle-loc {\n  font-size: 13px;\n  color: #94a3b8;\n  margin: 0 0 12px 0;\n}\n.card-header-agricola .badge-iu {\n  font-family: monospace;\n  font-size: 12px;\n  color: #a3e635;\n  background: rgba(163, 230, 53, 0.1);\n  padding: 4px 8px;\n  border-radius: 4px;\n  display: inline-block;\n}\n.metrics-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 1px;\n  background: #1a3a24;\n  border: 1px solid #1a3a24;\n  border-radius: 6px;\n  overflow: hidden;\n}\n.metrics-grid .metric-box {\n  background: #07140b;\n  padding: 12px 14px;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n}\n.metrics-grid .metric-box .label {\n  font-size: 10px;\n  font-weight: bold;\n  color: #64748b;\n  margin-bottom: 4px;\n  letter-spacing: 0.5px;\n}\n.metrics-grid .metric-box .value {\n  font-size: 15px;\n  font-weight: bold;\n  color: #ffffff;\n}\n.footer-conformidade {\n  background: #07140b;\n  border: 1px solid #1a3822;\n  border-radius: 6px;\n  padding: 12px 14px;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.footer-conformidade .icon {\n  font-size: 18px;\n}\n.footer-conformidade .text-group {\n  display: flex;\n  flex-direction: column;\n}\n.footer-conformidade .text-group .label {\n  font-size: 10px;\n  font-weight: bold;\n  color: #64748b;\n  letter-spacing: 0.5px;\n}\n.footer-conformidade .text-group .status {\n  font-size: 13px;\n  font-weight: bold;\n  color: #00ff66;\n}\n.loading-panel {\n  text-align: center;\n  padding: 40px;\n  color: #a3e635;\n  background: #07140b;\n  border-radius: 8px;\n  border: 1px solid #1a3a24;\n}\n/*# sourceMappingURL=verificacao-agricola.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(VerificacaoAgricolaComponent, { className: "VerificacaoAgricolaComponent", filePath: "src/app/pages/verificacao-agricola/verificacao-agricola.component/verificacao-agricola.component.ts", lineNumber: 21 });
})();
export {
  VerificacaoAgricolaComponent
};
//# sourceMappingURL=chunk-DAGRTOBF.mjs.map
