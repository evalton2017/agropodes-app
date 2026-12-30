import './polyfills.server.mjs';
import {
  require_terraformer_wkt_parser
} from "./chunk-GYQIIFLQ.mjs";
import {
  MatIcon,
  MatIconModule
} from "./chunk-CHRBSP5S.mjs";
import {
  MatButtonModule
} from "./chunk-52AIZPC2.mjs";
import {
  CommonModule,
  DecimalPipe
} from "./chunk-3WEWMDMD.mjs";
import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  afterNextRender,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵNgOnChangesFeature,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind3,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-W6DPN5J2.mjs";
import {
  __toESM
} from "./chunk-ML5XS5HX.mjs";

// src/app/pages/contestacoes/components/mapa/contestacao-mapa.component.ts
var wktParser = __toESM(require_terraformer_wkt_parser());
function ContestacaoMapaComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "span", 4);
    \u0275\u0275text(2, "\xC1rea Contesta:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 5);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "number");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind3(5, 1, ctx_r0.areaDesenhadaHa(), "1.2-4", "pt-BR"), " ha");
  }
}
function ContestacaoMapaComponent_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13)(1, "mat-icon");
    \u0275\u0275text(2, "warning");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.erroValidacaoGleba());
  }
}
function ContestacaoMapaComponent_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14)(1, "mat-icon");
    \u0275\u0275text(2, "mouse");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Desenhe a \xE1rea de contesta\xE7\xE3o contida nos limites da Gleba.");
    \u0275\u0275elementEnd()();
  }
}
var ContestacaoMapaComponent = class _ContestacaoMapaComponent {
  geometriaGlebaWkt;
  conflitos = [];
  poligonoDesenhado = new EventEmitter();
  map;
  drawControl;
  drawnItems;
  camadaGlebaReferencia;
  geoJsonGlebaObj = null;
  camadasConflitos = [];
  LeafletCore;
  modoDesenhoAtivo = signal(false, ...ngDevMode ? [{ debugName: "modoDesenhoAtivo" }] : []);
  areaGlebaHa = signal(0, ...ngDevMode ? [{ debugName: "areaGlebaHa" }] : []);
  areaDesenhadaHa = signal(0, ...ngDevMode ? [{ debugName: "areaDesenhadaHa" }] : []);
  erroValidacaoGleba = signal(null, ...ngDevMode ? [{ debugName: "erroValidacaoGleba" }] : []);
  constructor() {
    afterNextRender(() => {
      setTimeout(async () => {
        await this.inicializarMapaContestacao();
      }, 50);
    });
  }
  ngOnChanges(changes) {
    const geometriaAlterada = !!changes["geometriaGlebaWkt"];
    const conflitosAlterados = !!changes["conflitos"];
    if ((geometriaAlterada || conflitosAlterados) && this.map) {
      this.atualizarCamadasMapa();
      setTimeout(() => {
        if (this.map) {
          this.map.invalidateSize(true);
        }
      }, 50);
    }
  }
  async inicializarMapaContestacao() {
    try {
      const leafletModule = await import("./chunk-WEHJX5ZE.mjs");
      this.LeafletCore = leafletModule.default || leafletModule;
      const L = this.LeafletCore;
      await import("./chunk-VRQI4WBO.mjs");
      window.type = "";
      const centro = [-15.7801, -47.9292];
      this.map = L.map("contestacaoMap").setView(centro, 13);
      L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", { attribution: "Tiles \xA9 Esri" }).addTo(this.map);
      this.drawnItems = new L.FeatureGroup();
      this.map.addLayer(this.drawnItems);
      this.drawControl = new L.Control.Draw({
        edit: { featureGroup: this.drawnItems, remove: true },
        draw: {
          polygon: {
            allowIntersection: false,
            showArea: true,
            shapeOptions: {
              color: "#00bfff",
              weight: 3,
              fillColor: "#00bfff",
              fillOpacity: 0.4
            },
            drawError: { color: "#e15454", message: "Intercepta\xE7\xF5es n\xE3o permitidas" }
          },
          polyline: false,
          circle: false,
          rectangle: false,
          marker: false,
          circlemarker: false
        }
      });
      this.map.addControl(this.drawControl);
      this.map.on(L.Draw.Event.CREATED, (event) => {
        const layer = event.layer;
        this.processarEValidarGeometriaContestacao(layer);
      });
      this.atualizarCamadasMapa();
      requestAnimationFrame(() => {
        this.map?.invalidateSize(true);
      });
    } catch (error) {
      console.error("Erro ao inicializar mapa de contesta\xE7\xE3o:", error);
    }
  }
  atualizarCamadasMapa() {
    if (!this.map || !this.LeafletCore)
      return;
    const L = this.LeafletCore;
    if (this.geometriaGlebaWkt) {
      if (this.camadaGlebaReferencia) {
        this.map.removeLayer(this.camadaGlebaReferencia);
      }
      try {
        this.geoJsonGlebaObj = wktParser.parse(this.geometriaGlebaWkt);
        this.camadaGlebaReferencia = L.geoJSON(this.geoJsonGlebaObj, {
          style: {
            color: "#86efac",
            weight: 2.5,
            fillColor: "#86efac",
            fillOpacity: 0.12
          },
          coordsToLatLng: (coords) => new L.LatLng(coords[1], coords[0])
        }).addTo(this.map);
        const bounds = this.camadaGlebaReferencia.getBounds();
        if (bounds.isValid()) {
          this.map.fitBounds(bounds, { padding: [40, 40] });
        }
      } catch (e) {
        console.error("Erro ao processar WKT da Gleba:", e);
      }
    }
    this.camadasConflitos.forEach((c) => this.map.removeLayer(c));
    this.camadasConflitos = [];
    if (this.conflitos && this.conflitos.length > 0) {
      this.conflitos.forEach((conflito) => {
        if (conflito.geometria_wkt && conflito.geometria_wkt.trim() !== "") {
          try {
            const geoJsonConflito = wktParser.parse(conflito.geometria_wkt);
            const isSelecionado = Boolean(conflito.selecionado);
            const camadaConflito = L.geoJSON(geoJsonConflito, {
              style: {
                color: isSelecionado ? "#ffe600" : "#ff4d4d",
                weight: isSelecionado ? 3.5 : 2,
                fillColor: isSelecionado ? "#ffe600" : "#ff4d4d",
                fillOpacity: isSelecionado ? 0.75 : 0.45
              },
              coordsToLatLng: (coords) => new L.LatLng(coords[1], coords[0])
            }).addTo(this.map);
            if (isSelecionado && camadaConflito.bringToFront) {
              camadaConflito.bringToFront();
              const boundsConflito = camadaConflito.getBounds();
              if (boundsConflito.isValid()) {
                this.map.fitBounds(boundsConflito, { maxZoom: 16, padding: [50, 50] });
              }
            }
            this.camadasConflitos.push(camadaConflito);
          } catch (e) {
            console.error("Erro ao processar WKT do conflito:", e);
          }
        }
      });
    }
  }
  processarEValidarGeometriaContestacao(layer) {
    if (!this.camadaGlebaReferencia)
      return;
    const boundsGleba = this.camadaGlebaReferencia.getBounds();
    const boundsDesenho = layer.getBounds();
    const contidoNaGleba = boundsGleba.contains(boundsDesenho);
    if (!contidoNaGleba) {
      this.erroValidacaoGleba.set("Aten\xE7\xE3o: O pol\xEDgono de contesta\xE7\xE3o precisa estar totalmente DENTRO da \xE1rea da Gleba.");
      this.drawnItems.clearLayers();
      this.areaDesenhadaHa.set(0);
      this.poligonoDesenhado.emit({ wkt: "", areaHa: 0 });
      return;
    }
    this.erroValidacaoGleba.set(null);
    layer.setStyle({
      color: "#00bfff",
      weight: 3,
      fillColor: "#00bfff",
      fillOpacity: 0.4
    });
    this.drawnItems.clearLayers();
    this.drawnItems.addLayer(layer);
    const geoJsonDesenho = layer.toGeoJSON();
    const coordenadas = geoJsonDesenho.geometry.coordinates[0];
    const wktPontos = coordenadas.map((c) => `${c[0]} ${c[1]}`).join(", ");
    const wktConsolidado = `POLYGON((${wktPontos}))`;
    const L = this.LeafletCore;
    const areaM2 = L.GeometryUtil ? L.GeometryUtil.geodesicArea(layer.getLatLngs()[0]) : 0;
    const areaHa = Number((areaM2 / 1e4).toFixed(4));
    this.areaDesenhadaHa.set(areaHa);
    this.modoDesenhoAtivo.set(false);
    this.poligonoDesenhado.emit({
      wkt: wktConsolidado,
      areaHa
    });
  }
  ativarFerramentaDesenho() {
    if (!this.map || !this.LeafletCore)
      return;
    this.modoDesenhoAtivo.set(true);
    this.erroValidacaoGleba.set(null);
    const L = this.LeafletCore;
    if (L.Draw && L.Draw.Polygon) {
      const polygonDrawer = new L.Draw.Polygon(this.map, this.drawControl.options.draw.polygon);
      polygonDrawer.enable();
    }
  }
  limparDesenho() {
    if (this.drawnItems) {
      this.drawnItems.clearLayers();
    }
    this.modoDesenhoAtivo.set(false);
    this.areaDesenhadaHa.set(0);
    this.erroValidacaoGleba.set(null);
    this.poligonoDesenhado.emit({ wkt: "", areaHa: 0 });
  }
  static \u0275fac = function ContestacaoMapaComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ContestacaoMapaComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ContestacaoMapaComponent, selectors: [["app-contestacao-mapa"]], inputs: { geometriaGlebaWkt: "geometriaGlebaWkt", conflitos: "conflitos" }, outputs: { poligonoDesenhado: "poligonoDesenhado" }, features: [\u0275\u0275NgOnChangesFeature], decls: 31, vars: 7, consts: [[1, "map-container-wrapper"], ["id", "contestacaoMap", 1, "mapa-view"], [1, "map-metrics-card"], [1, "metric-row"], [1, "label"], [1, "value", "font-mono"], [1, "metric-row", "highlight"], [1, "map-legend"], [1, "legend-item"], [1, "color-box", "prop-box"], [1, "color-box", "det-box"], [1, "color-box", "selected-box"], [1, "color-box", "drawn-box"], [1, "map-error-banner"], [1, "map-instruction-banner"]], template: function ContestacaoMapaComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275element(1, "div", 1);
      \u0275\u0275elementStart(2, "div", 2)(3, "div", 3)(4, "span", 4);
      \u0275\u0275text(5, "\xC1rea da Gleba:");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "span", 5);
      \u0275\u0275text(7);
      \u0275\u0275pipe(8, "number");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(9, ContestacaoMapaComponent_Conditional_9_Template, 6, 5, "div", 6);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "div", 7)(11, "h4");
      \u0275\u0275text(12, "Legenda do Mapa");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "div", 8);
      \u0275\u0275element(14, "span", 9);
      \u0275\u0275elementStart(15, "span");
      \u0275\u0275text(16, "Limite da Gleba");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(17, "div", 8);
      \u0275\u0275element(18, "span", 10);
      \u0275\u0275elementStart(19, "span");
      \u0275\u0275text(20, "Detec\xE7\xE3o / Conflito");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(21, "div", 8);
      \u0275\u0275element(22, "span", 11);
      \u0275\u0275elementStart(23, "span");
      \u0275\u0275text(24, "Detec\xE7\xE3o Selecionada");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(25, "div", 8);
      \u0275\u0275element(26, "span", 12);
      \u0275\u0275elementStart(27, "span");
      \u0275\u0275text(28, "\xC1rea Desenhada (Manual)");
      \u0275\u0275elementEnd()()();
      \u0275\u0275conditionalCreate(29, ContestacaoMapaComponent_Conditional_29_Template, 5, 1, "div", 13)(30, ContestacaoMapaComponent_Conditional_30_Template, 5, 0, "div", 14);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind3(8, 3, ctx.areaGlebaHa(), "1.2-4", "pt-BR"), " ha");
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.areaDesenhadaHa() > 0 ? 9 : -1);
      \u0275\u0275advance(20);
      \u0275\u0275conditional(ctx.erroValidacaoGleba() ? 29 : 30);
    }
  }, dependencies: [CommonModule, MatButtonModule, MatIconModule, MatIcon, DecimalPipe], styles: ['@charset "UTF-8";\n\n\n\n[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n  height: 100%;\n}\n.map-container-wrapper[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  height: 100%;\n  min-height: 500px;\n}\n.mapa-view[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  z-index: 1;\n  background-color: #0b1f15;\n}\n.map-metrics-card[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 16px;\n  left: 60px;\n  z-index: 1000;\n  background: rgba(11, 31, 21, 0.95);\n  -webkit-backdrop-filter: blur(4px);\n  backdrop-filter: blur(4px);\n  border: 1px solid rgba(46, 125, 50, 0.4);\n  border-radius: 8px;\n  padding: 8px 14px;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  color: #e2e8f0;\n  font-size: 0.78rem;\n}\n.map-metrics-card[_ngcontent-%COMP%]   .metric-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n}\n.map-metrics-card[_ngcontent-%COMP%]   .metric-row[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.map-metrics-card[_ngcontent-%COMP%]   .metric-row[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%] {\n  color: #86efac;\n  font-weight: 700;\n}\n.map-metrics-card[_ngcontent-%COMP%]   .metric-row.highlight[_ngcontent-%COMP%] {\n  border-top: 1px solid rgba(46, 125, 50, 0.3);\n  padding-top: 4px;\n  margin-top: 2px;\n}\n.map-metrics-card[_ngcontent-%COMP%]   .metric-row.highlight[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%] {\n  color: #00bfff;\n  font-weight: 600;\n}\n.map-metrics-card[_ngcontent-%COMP%]   .metric-row.highlight[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%] {\n  color: #00bfff;\n  font-weight: 800;\n}\n.map-legend[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 16px;\n  right: 16px;\n  background: rgba(11, 31, 21, 0.95);\n  -webkit-backdrop-filter: blur(4px);\n  backdrop-filter: blur(4px);\n  border: 1px solid rgba(46, 125, 50, 0.4);\n  padding: 12px 14px;\n  border-radius: 8px;\n  z-index: 1000;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);\n  color: #e2e8f0;\n  font-size: 0.8rem;\n}\n.map-legend[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0 0 8px 0;\n  font-size: 0.82rem;\n  color: #86efac;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  border-bottom: 1px solid rgba(46, 125, 50, 0.3);\n  padding-bottom: 4px;\n}\n.map-legend[_ngcontent-%COMP%]   .legend-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 6px;\n}\n.map-legend[_ngcontent-%COMP%]   .legend-item[_ngcontent-%COMP%]:last-child {\n  margin-bottom: 0;\n}\n.map-legend[_ngcontent-%COMP%]   .legend-item[_ngcontent-%COMP%]   .color-box[_ngcontent-%COMP%] {\n  width: 14px;\n  height: 14px;\n  border-radius: 3px;\n  display: inline-block;\n  box-sizing: border-box;\n}\n.map-legend[_ngcontent-%COMP%]   .legend-item[_ngcontent-%COMP%]   .color-box.prop-box[_ngcontent-%COMP%] {\n  background: rgba(134, 239, 172, 0.2);\n  border: 2px solid #86efac;\n}\n.map-legend[_ngcontent-%COMP%]   .legend-item[_ngcontent-%COMP%]   .color-box.det-box[_ngcontent-%COMP%] {\n  background: rgba(255, 77, 77, 0.4);\n  border: 1px solid #ff4d4d;\n}\n.map-legend[_ngcontent-%COMP%]   .legend-item[_ngcontent-%COMP%]   .color-box.selected-box[_ngcontent-%COMP%] {\n  background: rgba(255, 230, 0, 0.75);\n  border: 1px solid #ffe600;\n}\n.map-legend[_ngcontent-%COMP%]   .legend-item[_ngcontent-%COMP%]   .color-box.drawn-box[_ngcontent-%COMP%] {\n  background: rgba(0, 191, 255, 0.4);\n  border: 2px solid #00bfff;\n}\n.map-legend[_ngcontent-%COMP%]   .legend-item[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 0.78rem;\n  color: #cbd5e1;\n}\n.map-instruction-banner[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 16px;\n  left: 50%;\n  transform: translateX(-50%);\n  background: rgba(11, 31, 21, 0.92);\n  -webkit-backdrop-filter: blur(4px);\n  backdrop-filter: blur(4px);\n  border: 1px solid rgba(46, 125, 50, 0.4);\n  padding: 8px 16px;\n  border-radius: 8px;\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  color: #e2e8f0;\n  font-size: 0.82rem;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);\n}\n.map-instruction-banner[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #4ade80;\n  font-size: 18px;\n  height: 18px;\n  width: 18px;\n}\n.map-error-banner[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 16px;\n  left: 50%;\n  transform: translateX(-50%);\n  background: rgba(220, 38, 38, 0.92);\n  -webkit-backdrop-filter: blur(4px);\n  backdrop-filter: blur(4px);\n  border: 1px solid #ef4444;\n  padding: 8px 16px;\n  border-radius: 8px;\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  color: #ffffff;\n  font-size: 0.82rem;\n  font-weight: 600;\n  box-shadow: 0 4px 16px rgba(239, 68, 68, 0.4);\n}\n.map-error-banner[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #ffffff;\n  font-size: 18px;\n  height: 18px;\n  width: 18px;\n}\n/*# sourceMappingURL=contestacao-mapa.component.css.map */'], changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ContestacaoMapaComponent, [{
    type: Component,
    args: [{ selector: "app-contestacao-mapa", standalone: true, imports: [CommonModule, MatButtonModule, MatIconModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="map-container-wrapper">\r
  <div id="contestacaoMap" class="mapa-view"></div>\r
\r
  <!-- \u{1F7E2} PAINEL INFORMATIVO DE M\xC9TRICAS DA GLEBA E CONTESTA\xC7\xC3O -->\r
  <div class="map-metrics-card">\r
    <div class="metric-row">\r
      <span class="label">\xC1rea da Gleba:</span>\r
      <span class="value font-mono">{{ areaGlebaHa() | number:'1.2-4':'pt-BR' }} ha</span>\r
    </div>\r
    @if (areaDesenhadaHa() > 0) {\r
      <div class="metric-row highlight">\r
        <span class="label">\xC1rea Contesta:</span>\r
        <span class="value font-mono">{{ areaDesenhadaHa() | number:'1.2-4':'pt-BR' }} ha</span>\r
      </div>\r
    }\r
  </div>\r
\r
  <!-- LEGENDA SOBREPOSTA NO CANTO SUPERIOR DIREITO -->\r
  <div class="map-legend">\r
    <h4>Legenda do Mapa</h4>\r
    <div class="legend-item">\r
      <span class="color-box prop-box"></span>\r
      <span>Limite da Gleba</span>\r
    </div>\r
    <div class="legend-item">\r
      <span class="color-box det-box"></span>\r
      <span>Detec\xE7\xE3o / Conflito</span>\r
    </div>\r
    <div class="legend-item">\r
      <span class="color-box selected-box"></span>\r
      <span>Detec\xE7\xE3o Selecionada</span>\r
    </div>\r
    <div class="legend-item">\r
      <span class="color-box drawn-box"></span>\r
      <span>\xC1rea Desenhada (Manual)</span>\r
    </div>\r
  </div>\r
\r
  <!-- BANNER DE ALERTA DE ERRO DE SOBREPOSI\xC7\xC3O -->\r
  @if (erroValidacaoGleba()) {\r
    <div class="map-error-banner">\r
      <mat-icon>warning</mat-icon>\r
      <span>{{ erroValidacaoGleba() }}</span>\r
    </div>\r
  } @else {\r
    <div class="map-instruction-banner">\r
      <mat-icon>mouse</mat-icon>\r
      <span>Desenhe a \xE1rea de contesta\xE7\xE3o contida nos limites da Gleba.</span>\r
    </div>\r
  }\r
</div>\r
`, styles: ['@charset "UTF-8";\n\n/* src/app/pages/contestacoes/components/mapa/contestacao-mapa.component.scss */\n:host {\n  display: block;\n  width: 100%;\n  height: 100%;\n}\n.map-container-wrapper {\n  position: relative;\n  width: 100%;\n  height: 100%;\n  min-height: 500px;\n}\n.mapa-view {\n  width: 100%;\n  height: 100%;\n  z-index: 1;\n  background-color: #0b1f15;\n}\n.map-metrics-card {\n  position: absolute;\n  top: 16px;\n  left: 60px;\n  z-index: 1000;\n  background: rgba(11, 31, 21, 0.95);\n  -webkit-backdrop-filter: blur(4px);\n  backdrop-filter: blur(4px);\n  border: 1px solid rgba(46, 125, 50, 0.4);\n  border-radius: 8px;\n  padding: 8px 14px;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  color: #e2e8f0;\n  font-size: 0.78rem;\n}\n.map-metrics-card .metric-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n}\n.map-metrics-card .metric-row .label {\n  color: #94a3b8;\n}\n.map-metrics-card .metric-row .value {\n  color: #86efac;\n  font-weight: 700;\n}\n.map-metrics-card .metric-row.highlight {\n  border-top: 1px solid rgba(46, 125, 50, 0.3);\n  padding-top: 4px;\n  margin-top: 2px;\n}\n.map-metrics-card .metric-row.highlight .label {\n  color: #00bfff;\n  font-weight: 600;\n}\n.map-metrics-card .metric-row.highlight .value {\n  color: #00bfff;\n  font-weight: 800;\n}\n.map-legend {\n  position: absolute;\n  top: 16px;\n  right: 16px;\n  background: rgba(11, 31, 21, 0.95);\n  -webkit-backdrop-filter: blur(4px);\n  backdrop-filter: blur(4px);\n  border: 1px solid rgba(46, 125, 50, 0.4);\n  padding: 12px 14px;\n  border-radius: 8px;\n  z-index: 1000;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);\n  color: #e2e8f0;\n  font-size: 0.8rem;\n}\n.map-legend h4 {\n  margin: 0 0 8px 0;\n  font-size: 0.82rem;\n  color: #86efac;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  border-bottom: 1px solid rgba(46, 125, 50, 0.3);\n  padding-bottom: 4px;\n}\n.map-legend .legend-item {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 6px;\n}\n.map-legend .legend-item:last-child {\n  margin-bottom: 0;\n}\n.map-legend .legend-item .color-box {\n  width: 14px;\n  height: 14px;\n  border-radius: 3px;\n  display: inline-block;\n  box-sizing: border-box;\n}\n.map-legend .legend-item .color-box.prop-box {\n  background: rgba(134, 239, 172, 0.2);\n  border: 2px solid #86efac;\n}\n.map-legend .legend-item .color-box.det-box {\n  background: rgba(255, 77, 77, 0.4);\n  border: 1px solid #ff4d4d;\n}\n.map-legend .legend-item .color-box.selected-box {\n  background: rgba(255, 230, 0, 0.75);\n  border: 1px solid #ffe600;\n}\n.map-legend .legend-item .color-box.drawn-box {\n  background: rgba(0, 191, 255, 0.4);\n  border: 2px solid #00bfff;\n}\n.map-legend .legend-item span {\n  font-size: 0.78rem;\n  color: #cbd5e1;\n}\n.map-instruction-banner {\n  position: absolute;\n  bottom: 16px;\n  left: 50%;\n  transform: translateX(-50%);\n  background: rgba(11, 31, 21, 0.92);\n  -webkit-backdrop-filter: blur(4px);\n  backdrop-filter: blur(4px);\n  border: 1px solid rgba(46, 125, 50, 0.4);\n  padding: 8px 16px;\n  border-radius: 8px;\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  color: #e2e8f0;\n  font-size: 0.82rem;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);\n}\n.map-instruction-banner mat-icon {\n  color: #4ade80;\n  font-size: 18px;\n  height: 18px;\n  width: 18px;\n}\n.map-error-banner {\n  position: absolute;\n  bottom: 16px;\n  left: 50%;\n  transform: translateX(-50%);\n  background: rgba(220, 38, 38, 0.92);\n  -webkit-backdrop-filter: blur(4px);\n  backdrop-filter: blur(4px);\n  border: 1px solid #ef4444;\n  padding: 8px 16px;\n  border-radius: 8px;\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  color: #ffffff;\n  font-size: 0.82rem;\n  font-weight: 600;\n  box-shadow: 0 4px 16px rgba(239, 68, 68, 0.4);\n}\n.map-error-banner mat-icon {\n  color: #ffffff;\n  font-size: 18px;\n  height: 18px;\n  width: 18px;\n}\n/*# sourceMappingURL=contestacao-mapa.component.css.map */\n'] }]
  }], () => [], { geometriaGlebaWkt: [{
    type: Input
  }], conflitos: [{
    type: Input
  }], poligonoDesenhado: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ContestacaoMapaComponent, { className: "ContestacaoMapaComponent", filePath: "src/app/pages/contestacoes/components/mapa/contestacao-mapa.component.ts", lineNumber: 25 });
})();

export {
  ContestacaoMapaComponent
};
//# sourceMappingURL=chunk-3RTVOIAY.mjs.map
