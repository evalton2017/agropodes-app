import './polyfills.server.mjs';
import {
  require_terraformer_wkt_parser
} from "./chunk-GYQIIFLQ.mjs";
import {
  MatIcon,
  MatIconModule
} from "./chunk-ASAWKJB6.mjs";
import {
  MatButton,
  MatButtonModule,
  MatIconButton
} from "./chunk-EI4IHVXM.mjs";
import {
  CommonModule,
  DecimalPipe,
  NgClass
} from "./chunk-OF4M3TVI.mjs";
import {
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  Output,
  afterNextRender,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵNgOnChangesFeature,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-D6EDYFVF.mjs";
import {
  __toESM
} from "./chunk-ML5XS5HX.mjs";

// src/app/pages/contestacoes/modal/visualizar-contestacao/visualizar-contestacao-modal.component.ts
var wktParser = __toESM(require_terraformer_wkt_parser());
var _forTrack0 = ($index, $item) => $item.chave;
function VisualizarContestacaoModalComponent_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8)(1, "label")(2, "mat-icon", 20);
    \u0275\u0275text(3, "rate_review");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " Parecer do Analista");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 21);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", ctx_r0.contestacao.parecer_analista, " ");
  }
}
function VisualizarContestacaoModalComponent_Conditional_53_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 22)(1, "mat-icon");
    \u0275\u0275text(2, "description");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "mat-icon", 23);
    \u0275\u0275text(6, "open_in_new");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const doc_r2 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("href", doc_r2, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.obterNomeArquivo(doc_r2));
  }
}
function VisualizarContestacaoModalComponent_Conditional_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275repeaterCreate(1, VisualizarContestacaoModalComponent_Conditional_53_For_2_Template, 7, 2, "a", 22, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.contestacao.documentos_anexados);
  }
}
function VisualizarContestacaoModalComponent_Conditional_54_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 13);
    \u0275\u0275text(1, "Nenhum documento anexado.");
    \u0275\u0275elementEnd();
  }
}
function VisualizarContestacaoModalComponent_For_61_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17);
    \u0275\u0275element(1, "span", 24);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", item_r3.cor_hex);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r3.nome);
  }
}
var VisualizarContestacaoModalComponent = class _VisualizarContestacaoModalComponent {
  cdr;
  contestacao;
  fechar = new EventEmitter();
  map;
  LeafletCore;
  camadaAlvo;
  camadaContestacao;
  camadaDetectada;
  constructor(cdr) {
    this.cdr = cdr;
    afterNextRender(() => {
      setTimeout(async () => {
        await this.inicializarMapaVisualizacao();
      }, 50);
    });
  }
  ngOnChanges(changes) {
    if (changes["contestacao"] && this.map) {
      this.atualizarCamadasMapa();
    }
  }
  onFechar() {
    if (this.map) {
      this.map.remove();
      this.map = null;
    }
    this.fechar.emit();
  }
  async inicializarMapaVisualizacao() {
    try {
      const leafletModule = await import("./chunk-WEHJX5ZE.mjs");
      this.LeafletCore = leafletModule.default || leafletModule;
      const L = this.LeafletCore;
      const centro = [-15.7801, -47.9292];
      this.map = L.map("mapa-detalhe-contestacao", {
        zoomControl: true,
        attributionControl: false
      }).setView(centro, 13);
      L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", { attribution: "Tiles \xA9 Esri" }).addTo(this.map);
      this.atualizarCamadasMapa();
      setTimeout(() => {
        if (this.map) {
          this.map.invalidateSize(true);
        }
      }, 100);
    } catch (error) {
      console.error("Erro ao inicializar mapa de detalhes:", error);
    }
  }
  atualizarCamadasMapa() {
    if (!this.map || !this.LeafletCore || !this.contestacao)
      return;
    const L = this.LeafletCore;
    const boundsGroup = L.featureGroup();
    if (this.camadaAlvo)
      this.map.removeLayer(this.camadaAlvo);
    if (this.contestacao.geometria_alvo_wkt) {
      try {
        const geoJson = wktParser.parse(this.contestacao.geometria_alvo_wkt);
        this.camadaAlvo = L.geoJSON(geoJson, {
          style: {
            color: "#3b82f6",
            weight: 2,
            fillColor: "#60a5fa",
            fillOpacity: 0.15
          },
          coordsToLatLng: (coords) => new L.LatLng(coords[1], coords[0])
        }).addTo(this.map);
        boundsGroup.addLayer(this.camadaAlvo);
      } catch (e) {
        console.error("Erro ao renderizar WKT do Alvo:", e);
      }
    }
    if (this.camadaDetectada)
      this.map.removeLayer(this.camadaDetectada);
    if (this.contestacao.poligono_detectado_wkt) {
      try {
        const geoJson = wktParser.parse(this.contestacao.poligono_detectado_wkt);
        this.camadaDetectada = L.geoJSON(geoJson, {
          style: {
            color: "#dc2626",
            weight: 3,
            fillColor: "#ef4444",
            fillOpacity: 0.4
          },
          coordsToLatLng: (coords) => new L.LatLng(coords[1], coords[0])
        }).addTo(this.map);
        boundsGroup.addLayer(this.camadaDetectada);
      } catch (e) {
        console.error("Erro ao renderizar WKT Detectado:", e);
      }
    }
    if (this.camadaContestacao)
      this.map.removeLayer(this.camadaContestacao);
    if (this.contestacao.poligono_contestacao_wkt) {
      try {
        const geoJson = wktParser.parse(this.contestacao.poligono_contestacao_wkt);
        this.camadaContestacao = L.geoJSON(geoJson, {
          style: {
            color: "#eab308",
            weight: 3,
            fillColor: "#facc15",
            fillOpacity: 0.35
          },
          coordsToLatLng: (coords) => new L.LatLng(coords[1], coords[0])
        }).addTo(this.map);
        boundsGroup.addLayer(this.camadaContestacao);
      } catch (e) {
        console.error("Erro ao renderizar WKT Contesta\xE7\xE3o:", e);
      }
    }
    if (this.camadaContestacao && this.camadaContestacao.bringToFront) {
      this.camadaContestacao.bringToFront();
    }
    if (boundsGroup.getLayers().length > 0) {
      const bounds = boundsGroup.getBounds();
      if (bounds.isValid()) {
        this.map.fitBounds(bounds, { padding: [30, 30] });
      }
    }
  }
  obterNomeArquivo(url) {
    if (!url)
      return "Documento Anexo";
    const partes = url.split("/");
    return partes[partes.length - 1] || "Documento Anexo";
  }
  static \u0275fac = function VisualizarContestacaoModalComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _VisualizarContestacaoModalComponent)(\u0275\u0275directiveInject(ChangeDetectorRef));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _VisualizarContestacaoModalComponent, selectors: [["app-visualizar-contestacao-modal"]], inputs: { contestacao: "contestacao" }, outputs: { fechar: "fechar" }, features: [\u0275\u0275NgOnChangesFeature], decls: 65, vars: 18, consts: [[1, "modal-overlay", 3, "click"], [1, "modal-card", 3, "click"], [1, "modal-header"], [1, "title-group"], [1, "type-tag", 3, "ngClass"], ["mat-icon-button", "", 3, "click"], [1, "modal-body"], [1, "info-column"], [1, "info-section"], [1, "info-row"], [1, "status-badge", 3, "ngClass"], [1, "text-box"], [1, "docs-list"], [1, "no-docs"], [1, "map-column"], ["id", "mapa-detalhe-contestacao", 1, "mapa-view"], [1, "map-legend"], [1, "legend-item"], [1, "modal-footer"], ["mat-flat-button", "", 1, "close-btn", 3, "click"], [1, "icon-inline"], [1, "text-box", "analyst"], ["target", "_blank", 1, "doc-item", 3, "href"], [1, "download-icon"], [1, "color-box"]], template: function VisualizarContestacaoModalComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275listener("click", function VisualizarContestacaoModalComponent_Template_div_click_0_listener() {
        return ctx.onFechar();
      });
      \u0275\u0275elementStart(1, "div", 1);
      \u0275\u0275listener("click", function VisualizarContestacaoModalComponent_Template_div_click_1_listener($event) {
        return $event.stopPropagation();
      });
      \u0275\u0275elementStart(2, "div", 2)(3, "div", 3)(4, "h3");
      \u0275\u0275text(5);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "span", 4);
      \u0275\u0275text(7);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(8, "button", 5);
      \u0275\u0275listener("click", function VisualizarContestacaoModalComponent_Template_button_click_8_listener() {
        return ctx.onFechar();
      });
      \u0275\u0275elementStart(9, "mat-icon");
      \u0275\u0275text(10, "close");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(11, "div", 6)(12, "div", 7)(13, "div", 8)(14, "label");
      \u0275\u0275text(15, "Alvo / Im\xF3vel");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "p")(17, "strong");
      \u0275\u0275text(18);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(19, "div", 8)(20, "label");
      \u0275\u0275text(21, "C\xF3digo CAR");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "p");
      \u0275\u0275text(23);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(24, "div", 9)(25, "div", 8)(26, "label");
      \u0275\u0275text(27, "\xC1rea Demarcada");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "p")(29, "strong");
      \u0275\u0275text(30);
      \u0275\u0275pipe(31, "number");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(32, "div", 8)(33, "label");
      \u0275\u0275text(34, "\xC1rea Detectada");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(35, "p")(36, "strong");
      \u0275\u0275text(37);
      \u0275\u0275pipe(38, "number");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(39, "div", 8)(40, "label");
      \u0275\u0275text(41, "Status Atual");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(42, "span", 10);
      \u0275\u0275text(43);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(44, "div", 8)(45, "label");
      \u0275\u0275text(46, "Justificativa do Produtor");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(47, "div", 11);
      \u0275\u0275text(48);
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(49, VisualizarContestacaoModalComponent_Conditional_49_Template, 7, 1, "div", 8);
      \u0275\u0275elementStart(50, "div", 8)(51, "label");
      \u0275\u0275text(52, "Documentos Anexados");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(53, VisualizarContestacaoModalComponent_Conditional_53_Template, 3, 0, "div", 12)(54, VisualizarContestacaoModalComponent_Conditional_54_Template, 2, 0, "p", 13);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(55, "div", 14);
      \u0275\u0275element(56, "div", 15);
      \u0275\u0275elementStart(57, "div", 16)(58, "h4");
      \u0275\u0275text(59, "Legenda do Mapa");
      \u0275\u0275elementEnd();
      \u0275\u0275repeaterCreate(60, VisualizarContestacaoModalComponent_For_61_Template, 4, 3, "div", 17, _forTrack0);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(62, "div", 18)(63, "button", 19);
      \u0275\u0275listener("click", function VisualizarContestacaoModalComponent_Template_button_click_63_listener() {
        return ctx.onFechar();
      });
      \u0275\u0275text(64, "Fechar");
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate1("Detalhes da Contesta\xE7\xE3o #", ctx.contestacao.id_contestacao);
      \u0275\u0275advance();
      \u0275\u0275property("ngClass", ctx.contestacao.id_propriedade ? "propriedade" : "gleba");
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.contestacao.id_propriedade ? "Propriedade" : "Gleba", " ");
      \u0275\u0275advance(11);
      \u0275\u0275textInterpolate(ctx.contestacao.nome_produtor);
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.contestacao.codigo_car || "N\xE3o informado");
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind2(31, 12, ctx.contestacao.tamanho_area_demarcada_ha, "1.2-4"), " ha");
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind2(38, 15, ctx.contestacao.tamanho_area_detectada_ha, "1.2-4") || "0.00", " ha");
      \u0275\u0275advance(5);
      \u0275\u0275property("ngClass", ctx.contestacao.status_contestacao.toLowerCase());
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.contestacao.status_contestacao, " ");
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate1(" ", ctx.contestacao.descricao_motivo, " ");
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.contestacao.parecer_analista ? 49 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275conditional(ctx.contestacao.documentos_anexados && ctx.contestacao.documentos_anexados.length > 0 ? 53 : 54);
      \u0275\u0275advance(7);
      \u0275\u0275repeater(ctx.contestacao.legenda_mapa);
    }
  }, dependencies: [CommonModule, NgClass, MatIconModule, MatIcon, MatButtonModule, MatButton, MatIconButton, DecimalPipe], styles: ['@charset "UTF-8";\n\n\n\n.modal-overlay[_ngcontent-%COMP%] {\n  position: fixed !important;\n  top: 0 !important;\n  left: 0 !important;\n  width: 100vw !important;\n  height: 100vh !important;\n  background-color: rgba(0, 0, 0, 0.8) !important;\n  -webkit-backdrop-filter: blur(4px);\n  backdrop-filter: blur(4px);\n  display: flex !important;\n  justify-content: center !important;\n  align-items: center !important;\n  z-index: 99999 !important;\n  padding: 20px !important;\n  box-sizing: border-box !important;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%] {\n  background-color: #0f231b !important;\n  border: 1px solid #1e4535 !important;\n  border-radius: 12px !important;\n  width: 1100px !important;\n  max-width: 95vw !important;\n  max-height: 90vh !important;\n  display: flex !important;\n  flex-direction: column !important;\n  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.7) !important;\n  overflow: hidden !important;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%] {\n  padding: 16px 24px !important;\n  background-color: #142e23 !important;\n  border-bottom: 1px solid #1e4535 !important;\n  display: flex !important;\n  justify-content: space-between !important;\n  align-items: center !important;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .title-group[_ngcontent-%COMP%] {\n  display: flex !important;\n  align-items: center !important;\n  gap: 12px !important;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .title-group[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 !important;\n  color: #ffffff !important;\n  font-size: 1.2rem !important;\n  font-weight: 700 !important;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .title-group[_ngcontent-%COMP%]   .type-tag[_ngcontent-%COMP%] {\n  padding: 3px 10px !important;\n  border-radius: 4px !important;\n  font-size: 0.72rem !important;\n  font-weight: 800 !important;\n  text-transform: uppercase !important;\n  letter-spacing: 0.05em !important;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .title-group[_ngcontent-%COMP%]   .type-tag.propriedade[_ngcontent-%COMP%] {\n  background-color: rgba(59, 130, 246, 0.2) !important;\n  color: #60a5fa !important;\n  border: 1px solid #3b82f6 !important;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .title-group[_ngcontent-%COMP%]   .type-tag.gleba[_ngcontent-%COMP%] {\n  background-color: rgba(168, 85, 247, 0.2) !important;\n  color: #c084fc !important;\n  border: 1px solid #a855f7 !important;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  color: #94a3b8 !important;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover {\n  color: #ffffff !important;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%] {\n  display: flex !important;\n  flex: 1 !important;\n  overflow: hidden !important;\n}\n@media (max-width: 900px) {\n  .modal-overlay[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%] {\n    flex-direction: column !important;\n    overflow-y: auto !important;\n  }\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .info-column[_ngcontent-%COMP%] {\n  flex: 1 !important;\n  padding: 24px !important;\n  display: flex !important;\n  flex-direction: column !important;\n  gap: 18px !important;\n  border-right: 1px solid #1e4535 !important;\n  overflow-y: auto !important;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .info-column[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 6px;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .info-column[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: #1e4535;\n  border-radius: 4px;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .info-column[_ngcontent-%COMP%]   .info-section[_ngcontent-%COMP%] {\n  display: flex !important;\n  flex-direction: column !important;\n  gap: 6px !important;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .info-column[_ngcontent-%COMP%]   .info-section[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 0.75rem !important;\n  color: #94a3b8 !important;\n  text-transform: uppercase !important;\n  font-weight: 700 !important;\n  display: flex !important;\n  align-items: center !important;\n  letter-spacing: 0.04em !important;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .info-column[_ngcontent-%COMP%]   .info-section[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   .icon-inline[_ngcontent-%COMP%] {\n  font-size: 16px !important;\n  width: 16px !important;\n  height: 16px !important;\n  margin-right: 6px !important;\n  color: #4ade80 !important;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .info-column[_ngcontent-%COMP%]   .info-section[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0 !important;\n  color: #e2e8f0 !important;\n  font-size: 0.92rem !important;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .info-column[_ngcontent-%COMP%]   .info-section[_ngcontent-%COMP%]   .text-box[_ngcontent-%COMP%] {\n  background: #142e23 !important;\n  border: 1px solid #1e4535 !important;\n  padding: 12px 14px !important;\n  border-radius: 8px !important;\n  color: #cbd5e1 !important;\n  font-size: 0.88rem !important;\n  line-height: 1.5 !important;\n  white-space: pre-line !important;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .info-column[_ngcontent-%COMP%]   .info-section[_ngcontent-%COMP%]   .text-box.analyst[_ngcontent-%COMP%] {\n  border-color: rgba(74, 222, 128, 0.4) !important;\n  background-color: #11281e !important;\n  color: #ffffff !important;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .info-column[_ngcontent-%COMP%]   .info-section[_ngcontent-%COMP%]   .status-badge[_ngcontent-%COMP%] {\n  align-self: flex-start !important;\n  padding: 4px 12px !important;\n  border-radius: 6px !important;\n  font-size: 0.78rem !important;\n  font-weight: 800 !important;\n  text-transform: uppercase !important;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .info-column[_ngcontent-%COMP%]   .info-section[_ngcontent-%COMP%]   .status-badge.pendente[_ngcontent-%COMP%] {\n  background-color: rgba(234, 179, 8, 0.2) !important;\n  color: #fde047 !important;\n  border: 1px solid rgba(234, 179, 8, 0.4) !important;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .info-column[_ngcontent-%COMP%]   .info-section[_ngcontent-%COMP%]   .status-badge.concluido[_ngcontent-%COMP%], \n.modal-overlay[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .info-column[_ngcontent-%COMP%]   .info-section[_ngcontent-%COMP%]   .status-badge.deferido[_ngcontent-%COMP%] {\n  background-color: rgba(74, 222, 128, 0.2) !important;\n  color: #4ade80 !important;\n  border: 1px solid rgba(74, 222, 128, 0.4) !important;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .info-column[_ngcontent-%COMP%]   .info-section[_ngcontent-%COMP%]   .status-badge.indeferido[_ngcontent-%COMP%], \n.modal-overlay[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .info-column[_ngcontent-%COMP%]   .info-section[_ngcontent-%COMP%]   .status-badge.cancelado[_ngcontent-%COMP%] {\n  background-color: rgba(248, 113, 113, 0.2) !important;\n  color: #f87171 !important;\n  border: 1px solid rgba(248, 113, 113, 0.4) !important;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .info-column[_ngcontent-%COMP%]   .info-section[_ngcontent-%COMP%]   .docs-list[_ngcontent-%COMP%] {\n  display: flex !important;\n  flex-direction: column !important;\n  gap: 8px !important;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .info-column[_ngcontent-%COMP%]   .info-section[_ngcontent-%COMP%]   .docs-list[_ngcontent-%COMP%]   .doc-item[_ngcontent-%COMP%] {\n  display: flex !important;\n  align-items: center !important;\n  gap: 10px !important;\n  background-color: #142e23 !important;\n  border: 1px solid #1e4535 !important;\n  padding: 10px 14px !important;\n  border-radius: 6px !important;\n  color: #86efac !important;\n  text-decoration: none !important;\n  font-size: 0.85rem !important;\n  font-weight: 600 !important;\n  transition: all 0.2s ease !important;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .info-column[_ngcontent-%COMP%]   .info-section[_ngcontent-%COMP%]   .docs-list[_ngcontent-%COMP%]   .doc-item[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  flex: 1 !important;\n  overflow: hidden !important;\n  text-overflow: ellipsis !important;\n  white-space: nowrap !important;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .info-column[_ngcontent-%COMP%]   .info-section[_ngcontent-%COMP%]   .docs-list[_ngcontent-%COMP%]   .doc-item[_ngcontent-%COMP%]   .download-icon[_ngcontent-%COMP%] {\n  font-size: 16px !important;\n  width: 16px !important;\n  height: 16px !important;\n  color: #4ade80 !important;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .info-column[_ngcontent-%COMP%]   .info-section[_ngcontent-%COMP%]   .docs-list[_ngcontent-%COMP%]   .doc-item[_ngcontent-%COMP%]:hover {\n  background-color: #1a382c !important;\n  border-color: #4ade80 !important;\n  color: #ffffff !important;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .info-column[_ngcontent-%COMP%]   .info-section[_ngcontent-%COMP%]   .no-docs[_ngcontent-%COMP%] {\n  color: #64748b !important;\n  font-size: 0.85rem !important;\n  font-style: italic !important;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .info-column[_ngcontent-%COMP%]   .info-row[_ngcontent-%COMP%] {\n  display: flex !important;\n  gap: 16px !important;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .info-column[_ngcontent-%COMP%]   .info-row[_ngcontent-%COMP%]   .info-section[_ngcontent-%COMP%] {\n  flex: 1 !important;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .map-column[_ngcontent-%COMP%] {\n  flex: 1.3 !important;\n  display: flex !important;\n  flex-direction: column !important;\n  position: relative !important;\n  background-color: #0b1913 !important;\n  min-height: 420px !important;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .map-column[_ngcontent-%COMP%]   .mapa-view[_ngcontent-%COMP%] {\n  width: 100% !important;\n  height: 100% !important;\n  min-height: 420px !important;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .map-column[_ngcontent-%COMP%]   .map-legend[_ngcontent-%COMP%] {\n  position: absolute !important;\n  bottom: 16px !important;\n  right: 16px !important;\n  background-color: rgba(15, 35, 27, 0.95) !important;\n  -webkit-backdrop-filter: blur(4px);\n  backdrop-filter: blur(4px);\n  border: 1px solid #1e4535 !important;\n  padding: 12px 16px !important;\n  border-radius: 8px !important;\n  z-index: 1000 !important;\n  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.5) !important;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .map-column[_ngcontent-%COMP%]   .map-legend[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0 0 8px 0 !important;\n  font-size: 0.78rem !important;\n  color: #a7f3d0 !important;\n  text-transform: uppercase !important;\n  font-weight: 800 !important;\n  letter-spacing: 0.05em !important;\n  border-bottom: 1px solid rgba(46, 125, 50, 0.3) !important;\n  padding-bottom: 4px !important;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .map-column[_ngcontent-%COMP%]   .map-legend[_ngcontent-%COMP%]   .legend-item[_ngcontent-%COMP%] {\n  display: flex !important;\n  align-items: center !important;\n  gap: 10px !important;\n  margin-top: 6px !important;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .map-column[_ngcontent-%COMP%]   .map-legend[_ngcontent-%COMP%]   .legend-item[_ngcontent-%COMP%]   .color-box[_ngcontent-%COMP%] {\n  width: 14px !important;\n  height: 14px !important;\n  border-radius: 3px !important;\n  display: inline-block !important;\n  border: 1px solid rgba(255, 255, 255, 0.3) !important;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .map-column[_ngcontent-%COMP%]   .map-legend[_ngcontent-%COMP%]   .legend-item[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 0.8rem !important;\n  color: #e2e8f0 !important;\n  font-weight: 500 !important;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%] {\n  padding: 14px 24px !important;\n  background-color: #142e23 !important;\n  border-top: 1px solid #1e4535 !important;\n  display: flex !important;\n  justify-content: flex-end !important;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%] {\n  background-color: #1e4535 !important;\n  color: #ffffff !important;\n  font-weight: 700 !important;\n  padding: 0 20px !important;\n  height: 38px !important;\n  border-radius: 6px !important;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-card[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%]:hover {\n  background-color: #265743 !important;\n}\n/*# sourceMappingURL=visualizar-contestacao-modal.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(VisualizarContestacaoModalComponent, [{
    type: Component,
    args: [{ selector: "app-visualizar-contestacao-modal", standalone: true, imports: [CommonModule, MatIconModule, MatButtonModule], template: `<div class="modal-overlay" (click)="onFechar()">\r
  <div class="modal-card" (click)="$event.stopPropagation()">\r
    <!-- Header -->\r
    <div class="modal-header">\r
      <div class="title-group">\r
        <h3>Detalhes da Contesta\xE7\xE3o #{{ contestacao.id_contestacao }}</h3>\r
        <span class="type-tag" [ngClass]="contestacao.id_propriedade ? 'propriedade' : 'gleba'">\r
          {{ contestacao.id_propriedade ? 'Propriedade' : 'Gleba' }}\r
        </span>\r
      </div>\r
      <button mat-icon-button (click)="onFechar()">\r
        <mat-icon>close</mat-icon>\r
      </button>\r
    </div>\r
\r
    <!-- Body Layout Dividido em Duas Colunas -->\r
    <div class="modal-body">\r
      <!-- Coluna Esquerda: Informa\xE7\xF5es Gerais -->\r
      <div class="info-column">\r
        <div class="info-section">\r
          <label>Alvo / Im\xF3vel</label>\r
          <p><strong>{{ contestacao.nome_produtor }}</strong></p>\r
        </div>\r
\r
        <div class="info-section">\r
          <label>C\xF3digo CAR</label>\r
          <p>{{ contestacao.codigo_car || 'N\xE3o informado' }}</p>\r
        </div>\r
\r
        <div class="info-row">\r
          <div class="info-section">\r
            <label>\xC1rea Demarcada</label>\r
            <p><strong>{{ contestacao.tamanho_area_demarcada_ha | number:'1.2-4' }} ha</strong></p>\r
          </div>\r
          <div class="info-section">\r
            <label>\xC1rea Detectada</label>\r
            <p><strong>{{ (contestacao.tamanho_area_detectada_ha | number:'1.2-4') || '0.00' }} ha</strong></p>\r
          </div>\r
        </div>\r
\r
        <div class="info-section">\r
          <label>Status Atual</label>\r
          <span class="status-badge" [ngClass]="contestacao.status_contestacao.toLowerCase()">\r
            {{ contestacao.status_contestacao }}\r
          </span>\r
        </div>\r
\r
        <div class="info-section">\r
          <label>Justificativa do Produtor</label>\r
          <div class="text-box">\r
            {{ contestacao.descricao_motivo }}\r
          </div>\r
        </div>\r
\r
        <!-- Parecer do Analista (Se houver) -->\r
        @if (contestacao.parecer_analista) {\r
          <div class="info-section">\r
            <label><mat-icon class="icon-inline">rate_review</mat-icon> Parecer do Analista</label>\r
            <div class="text-box analyst">\r
              {{ contestacao.parecer_analista }}\r
            </div>\r
          </div>\r
        }\r
\r
        <!-- Documentos Anexados -->\r
        <div class="info-section">\r
          <label>Documentos Anexados</label>\r
          @if (contestacao.documentos_anexados && contestacao.documentos_anexados.length > 0) {\r
            <div class="docs-list">\r
              @for (doc of contestacao.documentos_anexados; track doc) {\r
                <a [href]="doc" target="_blank" class="doc-item">\r
                  <mat-icon>description</mat-icon>\r
                  <span>{{ obterNomeArquivo(doc) }}</span>\r
                  <mat-icon class="download-icon">open_in_new</mat-icon>\r
                </a>\r
              }\r
            </div>\r
          } @else {\r
            <p class="no-docs">Nenhum documento anexado.</p>\r
          }\r
        </div>\r
      </div>\r
\r
      <!-- Coluna Direita: Mapa e Legenda -->\r
      <div class="map-column">\r
        <div id="mapa-detalhe-contestacao" class="mapa-view"></div>\r
\r
        <!-- Legenda Informativa das Camadas Din\xE2micas -->\r
        <div class="map-legend">\r
          <h4>Legenda do Mapa</h4>\r
          @for (item of contestacao.legenda_mapa; track item.chave) {\r
            <div class="legend-item">\r
              <span class="color-box" [style.background-color]="item.cor_hex"></span>\r
              <span>{{ item.nome }}</span>\r
            </div>\r
          }\r
        </div>\r
      </div>\r
    </div>\r
\r
    <!-- Footer -->\r
    <div class="modal-footer">\r
      <button mat-flat-button class="close-btn" (click)="onFechar()">Fechar</button>\r
    </div>\r
  </div>\r
</div>\r
`, styles: ['@charset "UTF-8";\n\n/* src/app/pages/contestacoes/modal/visualizar-contestacao/visualizar-contestacao-modal.component.scss */\n.modal-overlay {\n  position: fixed !important;\n  top: 0 !important;\n  left: 0 !important;\n  width: 100vw !important;\n  height: 100vh !important;\n  background-color: rgba(0, 0, 0, 0.8) !important;\n  -webkit-backdrop-filter: blur(4px);\n  backdrop-filter: blur(4px);\n  display: flex !important;\n  justify-content: center !important;\n  align-items: center !important;\n  z-index: 99999 !important;\n  padding: 20px !important;\n  box-sizing: border-box !important;\n}\n.modal-overlay .modal-card {\n  background-color: #0f231b !important;\n  border: 1px solid #1e4535 !important;\n  border-radius: 12px !important;\n  width: 1100px !important;\n  max-width: 95vw !important;\n  max-height: 90vh !important;\n  display: flex !important;\n  flex-direction: column !important;\n  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.7) !important;\n  overflow: hidden !important;\n}\n.modal-overlay .modal-card .modal-header {\n  padding: 16px 24px !important;\n  background-color: #142e23 !important;\n  border-bottom: 1px solid #1e4535 !important;\n  display: flex !important;\n  justify-content: space-between !important;\n  align-items: center !important;\n}\n.modal-overlay .modal-card .modal-header .title-group {\n  display: flex !important;\n  align-items: center !important;\n  gap: 12px !important;\n}\n.modal-overlay .modal-card .modal-header .title-group h3 {\n  margin: 0 !important;\n  color: #ffffff !important;\n  font-size: 1.2rem !important;\n  font-weight: 700 !important;\n}\n.modal-overlay .modal-card .modal-header .title-group .type-tag {\n  padding: 3px 10px !important;\n  border-radius: 4px !important;\n  font-size: 0.72rem !important;\n  font-weight: 800 !important;\n  text-transform: uppercase !important;\n  letter-spacing: 0.05em !important;\n}\n.modal-overlay .modal-card .modal-header .title-group .type-tag.propriedade {\n  background-color: rgba(59, 130, 246, 0.2) !important;\n  color: #60a5fa !important;\n  border: 1px solid #3b82f6 !important;\n}\n.modal-overlay .modal-card .modal-header .title-group .type-tag.gleba {\n  background-color: rgba(168, 85, 247, 0.2) !important;\n  color: #c084fc !important;\n  border: 1px solid #a855f7 !important;\n}\n.modal-overlay .modal-card .modal-header button {\n  color: #94a3b8 !important;\n}\n.modal-overlay .modal-card .modal-header button:hover {\n  color: #ffffff !important;\n}\n.modal-overlay .modal-card .modal-body {\n  display: flex !important;\n  flex: 1 !important;\n  overflow: hidden !important;\n}\n@media (max-width: 900px) {\n  .modal-overlay .modal-card .modal-body {\n    flex-direction: column !important;\n    overflow-y: auto !important;\n  }\n}\n.modal-overlay .modal-card .modal-body .info-column {\n  flex: 1 !important;\n  padding: 24px !important;\n  display: flex !important;\n  flex-direction: column !important;\n  gap: 18px !important;\n  border-right: 1px solid #1e4535 !important;\n  overflow-y: auto !important;\n}\n.modal-overlay .modal-card .modal-body .info-column::-webkit-scrollbar {\n  width: 6px;\n}\n.modal-overlay .modal-card .modal-body .info-column::-webkit-scrollbar-thumb {\n  background: #1e4535;\n  border-radius: 4px;\n}\n.modal-overlay .modal-card .modal-body .info-column .info-section {\n  display: flex !important;\n  flex-direction: column !important;\n  gap: 6px !important;\n}\n.modal-overlay .modal-card .modal-body .info-column .info-section label {\n  font-size: 0.75rem !important;\n  color: #94a3b8 !important;\n  text-transform: uppercase !important;\n  font-weight: 700 !important;\n  display: flex !important;\n  align-items: center !important;\n  letter-spacing: 0.04em !important;\n}\n.modal-overlay .modal-card .modal-body .info-column .info-section label .icon-inline {\n  font-size: 16px !important;\n  width: 16px !important;\n  height: 16px !important;\n  margin-right: 6px !important;\n  color: #4ade80 !important;\n}\n.modal-overlay .modal-card .modal-body .info-column .info-section p {\n  margin: 0 !important;\n  color: #e2e8f0 !important;\n  font-size: 0.92rem !important;\n}\n.modal-overlay .modal-card .modal-body .info-column .info-section .text-box {\n  background: #142e23 !important;\n  border: 1px solid #1e4535 !important;\n  padding: 12px 14px !important;\n  border-radius: 8px !important;\n  color: #cbd5e1 !important;\n  font-size: 0.88rem !important;\n  line-height: 1.5 !important;\n  white-space: pre-line !important;\n}\n.modal-overlay .modal-card .modal-body .info-column .info-section .text-box.analyst {\n  border-color: rgba(74, 222, 128, 0.4) !important;\n  background-color: #11281e !important;\n  color: #ffffff !important;\n}\n.modal-overlay .modal-card .modal-body .info-column .info-section .status-badge {\n  align-self: flex-start !important;\n  padding: 4px 12px !important;\n  border-radius: 6px !important;\n  font-size: 0.78rem !important;\n  font-weight: 800 !important;\n  text-transform: uppercase !important;\n}\n.modal-overlay .modal-card .modal-body .info-column .info-section .status-badge.pendente {\n  background-color: rgba(234, 179, 8, 0.2) !important;\n  color: #fde047 !important;\n  border: 1px solid rgba(234, 179, 8, 0.4) !important;\n}\n.modal-overlay .modal-card .modal-body .info-column .info-section .status-badge.concluido,\n.modal-overlay .modal-card .modal-body .info-column .info-section .status-badge.deferido {\n  background-color: rgba(74, 222, 128, 0.2) !important;\n  color: #4ade80 !important;\n  border: 1px solid rgba(74, 222, 128, 0.4) !important;\n}\n.modal-overlay .modal-card .modal-body .info-column .info-section .status-badge.indeferido,\n.modal-overlay .modal-card .modal-body .info-column .info-section .status-badge.cancelado {\n  background-color: rgba(248, 113, 113, 0.2) !important;\n  color: #f87171 !important;\n  border: 1px solid rgba(248, 113, 113, 0.4) !important;\n}\n.modal-overlay .modal-card .modal-body .info-column .info-section .docs-list {\n  display: flex !important;\n  flex-direction: column !important;\n  gap: 8px !important;\n}\n.modal-overlay .modal-card .modal-body .info-column .info-section .docs-list .doc-item {\n  display: flex !important;\n  align-items: center !important;\n  gap: 10px !important;\n  background-color: #142e23 !important;\n  border: 1px solid #1e4535 !important;\n  padding: 10px 14px !important;\n  border-radius: 6px !important;\n  color: #86efac !important;\n  text-decoration: none !important;\n  font-size: 0.85rem !important;\n  font-weight: 600 !important;\n  transition: all 0.2s ease !important;\n}\n.modal-overlay .modal-card .modal-body .info-column .info-section .docs-list .doc-item span {\n  flex: 1 !important;\n  overflow: hidden !important;\n  text-overflow: ellipsis !important;\n  white-space: nowrap !important;\n}\n.modal-overlay .modal-card .modal-body .info-column .info-section .docs-list .doc-item .download-icon {\n  font-size: 16px !important;\n  width: 16px !important;\n  height: 16px !important;\n  color: #4ade80 !important;\n}\n.modal-overlay .modal-card .modal-body .info-column .info-section .docs-list .doc-item:hover {\n  background-color: #1a382c !important;\n  border-color: #4ade80 !important;\n  color: #ffffff !important;\n}\n.modal-overlay .modal-card .modal-body .info-column .info-section .no-docs {\n  color: #64748b !important;\n  font-size: 0.85rem !important;\n  font-style: italic !important;\n}\n.modal-overlay .modal-card .modal-body .info-column .info-row {\n  display: flex !important;\n  gap: 16px !important;\n}\n.modal-overlay .modal-card .modal-body .info-column .info-row .info-section {\n  flex: 1 !important;\n}\n.modal-overlay .modal-card .modal-body .map-column {\n  flex: 1.3 !important;\n  display: flex !important;\n  flex-direction: column !important;\n  position: relative !important;\n  background-color: #0b1913 !important;\n  min-height: 420px !important;\n}\n.modal-overlay .modal-card .modal-body .map-column .mapa-view {\n  width: 100% !important;\n  height: 100% !important;\n  min-height: 420px !important;\n}\n.modal-overlay .modal-card .modal-body .map-column .map-legend {\n  position: absolute !important;\n  bottom: 16px !important;\n  right: 16px !important;\n  background-color: rgba(15, 35, 27, 0.95) !important;\n  -webkit-backdrop-filter: blur(4px);\n  backdrop-filter: blur(4px);\n  border: 1px solid #1e4535 !important;\n  padding: 12px 16px !important;\n  border-radius: 8px !important;\n  z-index: 1000 !important;\n  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.5) !important;\n}\n.modal-overlay .modal-card .modal-body .map-column .map-legend h4 {\n  margin: 0 0 8px 0 !important;\n  font-size: 0.78rem !important;\n  color: #a7f3d0 !important;\n  text-transform: uppercase !important;\n  font-weight: 800 !important;\n  letter-spacing: 0.05em !important;\n  border-bottom: 1px solid rgba(46, 125, 50, 0.3) !important;\n  padding-bottom: 4px !important;\n}\n.modal-overlay .modal-card .modal-body .map-column .map-legend .legend-item {\n  display: flex !important;\n  align-items: center !important;\n  gap: 10px !important;\n  margin-top: 6px !important;\n}\n.modal-overlay .modal-card .modal-body .map-column .map-legend .legend-item .color-box {\n  width: 14px !important;\n  height: 14px !important;\n  border-radius: 3px !important;\n  display: inline-block !important;\n  border: 1px solid rgba(255, 255, 255, 0.3) !important;\n}\n.modal-overlay .modal-card .modal-body .map-column .map-legend .legend-item span {\n  font-size: 0.8rem !important;\n  color: #e2e8f0 !important;\n  font-weight: 500 !important;\n}\n.modal-overlay .modal-card .modal-footer {\n  padding: 14px 24px !important;\n  background-color: #142e23 !important;\n  border-top: 1px solid #1e4535 !important;\n  display: flex !important;\n  justify-content: flex-end !important;\n}\n.modal-overlay .modal-card .modal-footer .close-btn {\n  background-color: #1e4535 !important;\n  color: #ffffff !important;\n  font-weight: 700 !important;\n  padding: 0 20px !important;\n  height: 38px !important;\n  border-radius: 6px !important;\n}\n.modal-overlay .modal-card .modal-footer .close-btn:hover {\n  background-color: #265743 !important;\n}\n/*# sourceMappingURL=visualizar-contestacao-modal.component.css.map */\n'] }]
  }], () => [{ type: ChangeDetectorRef }], { contestacao: [{
    type: Input,
    args: [{ required: true }]
  }], fechar: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(VisualizarContestacaoModalComponent, { className: "VisualizarContestacaoModalComponent", filePath: "src/app/pages/contestacoes/modal/visualizar-contestacao/visualizar-contestacao-modal.component.ts", lineNumber: 24 });
})();

export {
  VisualizarContestacaoModalComponent
};
//# sourceMappingURL=chunk-JEGERKRL.mjs.map
