import './polyfills.server.mjs';
import {
  require_wellknown
} from "./chunk-UXGCHMYK.mjs";
import {
  require_terraformer_wkt_parser
} from "./chunk-GYQIIFLQ.mjs";
import {
  MatIcon,
  MatIconModule
} from "./chunk-CHRBSP5S.mjs";
import {
  MatButton,
  MatButtonModule
} from "./chunk-52AIZPC2.mjs";
import {
  CommonModule,
  DecimalPipe,
  NgClass,
  isPlatformBrowser
} from "./chunk-3WEWMDMD.mjs";
import {
  ChangeDetectorRef,
  Component,
  Input,
  PLATFORM_ID,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵNgOnChangesFeature,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵpipe,
  ɵɵpipeBind3,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-W6DPN5J2.mjs";
import {
  __toESM
} from "./chunk-ML5XS5HX.mjs";

// src/app/pages/produtor/gleba-detalhe/gleba-detalhe.ts
var import_wellknown = __toESM(require_wellknown());
var wktParser = __toESM(require_terraformer_wkt_parser());
var _forTrack0 = ($index, $item) => $item.descricao;
function GlebaDetalheComponent_For_129_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33);
    \u0275\u0275element(1, "div", 34);
    \u0275\u0275elementStart(2, "span", 35);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 36);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const act_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", act_r1.tipo);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(act_r1.descricao);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(act_r1.dataHora);
  }
}
var GlebaDetalheComponent = class _GlebaDetalheComponent {
  gleba;
  // Injeção do token do ciclo de plataforma para identificar se estamos no Servidor ou no Navegador
  platformId = inject(PLATFORM_ID);
  cdr = inject(ChangeDetectorRef);
  map;
  // Tipado como 'any' para não exigir o import estático do Leaflet no topo
  geoJsonLayer;
  idMapaUnico = `mini-mapa-gleba-detalhe`;
  LeafletCore;
  latPadrao = -13.97581;
  lonPadrao = -59.757567;
  ngOnChanges(changes) {
    if (isPlatformBrowser(this.platformId) && changes["gleba"] && !changes["gleba"].firstChange) {
      this.atualizarMapaGeometria();
    }
  }
  ngAfterViewInit() {
    if (!isPlatformBrowser(this.platformId))
      return;
    this.inicializarMiniMapa();
  }
  async inicializarMiniMapa() {
    try {
      const leafletModule = await import("./chunk-WEHJX5ZE.mjs");
      this.LeafletCore = leafletModule.default || leafletModule;
      const centro = [this.latPadrao, this.lonPadrao];
      this.map = this.LeafletCore.map("mini-mapa-gleba-detalhe", {
        center: centro,
        zoom: 4,
        zoomControl: true
      });
      this.LeafletCore.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
        attribution: "Tiles \xA9 Esri",
        maxZoom: 19,
        maxNativeZoom: 18
      }).addTo(this.map);
      this.geoJsonLayer = this.LeafletCore.geoJSON(null, {
        style: (feature) => this.obterEstiloPoligono(feature),
        //  onEachFeature: (feature: any, layer: any) => this.vincularPopupInformativo(feature, layer),
        coordsToLatLng: (coords) => {
          const longitude = coords[0];
          const latitude = coords[1];
          return new this.LeafletCore.LatLng(latitude, longitude);
        }
      }).addTo(this.map);
      if (this.gleba) {
        this.desenharPoligonosGlebas();
      }
    } catch (error) {
      console.error("Erro ao inicializar mapa do produtor via afterNextRender:", error);
    }
  }
  atualizarMapaGeometria() {
    if (!this.map || !this.gleba.idGleba)
      return;
    this.geoJsonLayer.clearLayers();
    try {
      const geoJsonData = import_wellknown.default.parse(this.gleba.geometria);
      this.geoJsonLayer.addData(geoJsonData);
      const limites = this.geoJsonLayer.getBounds();
      if (limites.isValid()) {
        this.map.fitBounds(limites, { padding: [15, 15] });
      }
    } catch (e) {
      console.error("Erro ao processar WKT no mini-mapa:", e);
    }
  }
  copiarCar(codigoCar) {
    if (isPlatformBrowser(this.platformId)) {
      navigator.clipboard.writeText(codigoCar);
    }
  }
  obterEstiloPoligono(feature) {
    const status = feature.properties.status;
    let corBorda = "#16a34a";
    let corPreenchimento = "#22c55e";
    if (status === "N\xE3o conforme" || status === "Bloqueada") {
      corBorda = "#dc2626";
      corPreenchimento = "#ef4444";
    } else if (status === "Aten\xE7\xE3o" || status === "Em an\xE1lise") {
      corBorda = "#ea580c";
      corPreenchimento = "#f97316";
    }
    return {
      color: corBorda,
      weight: 2,
      fillColor: corPreenchimento,
      fillOpacity: 0.3,
      dashArray: status === "Em an\xE1lise" ? "5, 5" : void 0
    };
  }
  ngOnDestroy() {
    if (this.map) {
      this.map.remove();
    }
  }
  desenharPoligonosGlebas() {
    if (!this.map || !this.geoJsonLayer || !this.gleba)
      return;
    this.geoJsonLayer.clearLayers();
    const recursosGeoJson = [];
    try {
      if (!this.gleba.geometria)
        return;
      const geoJsonGeometria = wktParser.parse(this.gleba.geometria);
      recursosGeoJson.push({
        type: "Feature",
        geometry: geoJsonGeometria,
        properties: {
          id_gleba: this.gleba.idGleba,
          codigo_car: this.gleba.codigoCar,
          cultura: this.gleba.culturaDeclarada
        }
      });
    } catch (error) {
      console.error(`Falha ao converter WKT no dashboard:`, error);
    }
    if (recursosGeoJson.length > 0) {
      this.geoJsonLayer.addData({
        type: "FeatureCollection",
        features: recursosGeoJson
      });
      this.geoJsonLayer.setStyle((feature) => {
        const statusVmg = feature?.properties?.status;
        if (statusVmg === "NAO_CONFORME") {
          return {
            color: "#dc2626",
            // Borda Vermelha (Inconformidade Crítica)
            fillColor: "#ef4444",
            // Preenchimento Vermelho translúcido
            fillOpacity: 0.35,
            weight: 2
          };
        } else if (statusVmg === "ATENCAO") {
          return {
            color: "#ea580c",
            // Borda Laranja
            fillColor: "#f97316",
            // Preenchimento Laranja
            fillOpacity: 0.35,
            weight: 2
          };
        } else {
          return {
            color: "#16a34a",
            // Borda Verde Agro Brasil
            fillColor: "#22c55e",
            // Preenchimento Verde
            fillOpacity: 0.3,
            weight: 2
          };
        }
      });
      const limites = this.geoJsonLayer.getBounds();
      if (limites.isValid()) {
        setTimeout(() => {
          this.map.fitBounds(limites, { padding: [30, 30] });
          this.map.invalidateSize();
          this.cdr.detectChanges();
        }, 50);
      }
    }
  }
  obterClasseNo(status) {
    if (!status)
      return "todo";
    switch (status.toUpperCase()) {
      case "CONCLUIDO":
        return "done";
      case "EM_ANDAMENTO":
        return "working";
      case "FORA_ZARC":
        return "alert-node";
      case "ALERTA":
        return "alert-node";
      case "DIVERGENTE":
        return "alert-node";
      case "CONDIZENTE":
        return "done";
      case "REVISAO_MANUAL":
        return "alert-node";
      case "BLOQUEADO":
        return "alert-node";
      case "COMPATIVEL":
        return "done";
      case "PENDENTE":
      default:
        return "todo";
    }
  }
  obterIconeNo(status) {
    if (!status)
      return "radio_button_unchecked";
    switch (status.toUpperCase()) {
      case "CONCLUIDO":
        return "check_circle";
      case "EM_ANDAMENTO":
        return "schedule";
      case "FORA_ZARC":
        return "gpp_bad";
      case "ALERTA":
        return "gpp_bad";
      case "DIVERGENTE":
        return "gpp_bad";
      case "CONDIZENTE":
        return "check_circle";
      case "REVISAO_MANUAL":
        return "gpp_bad";
      case "BLOQUEADO":
        return "gpp_bad";
      case "COMPATIVEL":
        return "check_circle";
      case "PENDENTE":
      default:
        return "radio_button_unchecked";
    }
  }
  obterTextoNo(status) {
    if (!status)
      return "Pendente";
    switch (status.toUpperCase()) {
      case "CONCLUIDO":
        return "Conclu\xEDdo";
      case "ALERTA":
        return "Alerta";
      case "EM_ANDAMENTO":
        return "Em andamento";
      case "FORA_ZARC":
        return "Fora ZARC";
      case "DIVERGENTE":
        return "Divergente";
      case "CONDIZENTE":
        return "Condizente";
      case "REVISAO_MANUAL":
        return "Revis\xE3o Manual";
      case "BLOQUEADO":
        return "Bloqueado";
      case "COMPATIVEL":
        return "Compativel";
      case "PENDENTE":
      default:
        return "Pendente";
    }
  }
  obterClasseConector(statusAtual, proximoStatus) {
    if (!statusAtual || !proximoStatus)
      return "todo";
    const atual = statusAtual.toUpperCase();
    const proximo = proximoStatus.toUpperCase();
    if (atual === "CONCLUIDO" && proximo === "CONCLUIDO")
      return "done";
    if (atual === "CONCLUIDO" && proximo === "EM_ANDAMENTO")
      return "in-progress";
    if (atual === "FORA_ZARC" || proximo === "FORA_ZARC")
      return "alert-line";
    if (atual === "ALERTA")
      return "alert-line";
    return "todo";
  }
  static \u0275fac = function GlebaDetalheComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GlebaDetalheComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _GlebaDetalheComponent, selectors: [["app-gleba-detalhe"]], inputs: { gleba: "gleba" }, features: [\u0275\u0275NgOnChangesFeature], decls: 130, vars: 40, consts: [[1, "vmg-detalhe-gleba-card-grid"], [1, "bloco-info-mapa-wrapper"], [1, "mini-mapa-frame"], ["id", "mini-mapa-gleba-detalhe", 2, "width", "100%", "height", "100%", "border-radius", "8px"], ["type", "button", 1, "btn-expand-map"], [1, "metadados-gleba-content"], [1, "sub-label-top"], [1, "titulo-gleba"], [1, "status-badge-vmg", 3, "ngClass"], [1, "metadados-items-grid"], [1, "meta-item"], [1, "icon-green"], [1, "meta-info"], [1, "lbl"], [1, "val"], [1, "val", "car-flex"], [1, "copy-icon", 3, "click"], [1, "txt-atualizacao"], [1, "botoes-acoes-row"], ["mat-stroked-button", "", "type", "button", 1, "btn-detalhes-completos"], ["mat-stroked-button", "", "type", "button", 1, "btn-baixar-atestado-laudo"], [1, "bloco-esteira-atividades-wrapper"], [1, "secao-esteira-vmg"], [1, "timeline-horizontal-vmg-row"], [1, "step-node", 3, "ngClass"], [1, "icon-step"], [1, "step-name"], [1, "step-status"], [1, "line-connector", 3, "ngClass"], [1, "secao-ultimas-atividades"], [1, "header-atividades-row"], ["type", "button", 1, "link-ver-todas"], [1, "atividades-timeline-vertical-list"], [1, "atividade-item-row"], [1, "status-bullet", 3, "ngClass"], [1, "atividade-desc"], [1, "atividade-timestamp"]], template: function GlebaDetalheComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2);
      \u0275\u0275element(3, "div", 3);
      \u0275\u0275elementStart(4, "button", 4)(5, "mat-icon");
      \u0275\u0275text(6, "fullscreen");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(7, "div", 5)(8, "span", 6);
      \u0275\u0275text(9, "Gleba selecionada");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "h2", 7);
      \u0275\u0275text(11);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "span", 8);
      \u0275\u0275text(13);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "div", 9)(15, "div", 10)(16, "mat-icon", 11);
      \u0275\u0275text(17, "location_on");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "div", 12)(19, "span", 13);
      \u0275\u0275text(20, "Munic\xEDpio");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "span", 14);
      \u0275\u0275text(22);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(23, "div", 10)(24, "mat-icon", 11);
      \u0275\u0275text(25, "agriculture");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "div", 12)(27, "span", 13);
      \u0275\u0275text(28, "Cultura");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "span", 14);
      \u0275\u0275text(30);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(31, "div", 10)(32, "mat-icon", 11);
      \u0275\u0275text(33, "layers");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "div", 12)(35, "span", 13);
      \u0275\u0275text(36, "CAR");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(37, "span", 15);
      \u0275\u0275text(38);
      \u0275\u0275elementStart(39, "mat-icon", 16);
      \u0275\u0275listener("click", function GlebaDetalheComponent_Template_mat_icon_click_39_listener() {
        return ctx.copiarCar(ctx.gleba.codigoCar);
      });
      \u0275\u0275text(40, "content_copy");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(41, "div", 10)(42, "mat-icon", 11);
      \u0275\u0275text(43, "aspect_ratio");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(44, "div", 12)(45, "span", 13);
      \u0275\u0275text(46, "\xC1rea (ha)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(47, "span", 14);
      \u0275\u0275text(48);
      \u0275\u0275pipe(49, "number");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(50, "p", 17);
      \u0275\u0275text(51);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(52, "div", 18)(53, "button", 19);
      \u0275\u0275text(54, " Ver detalhes completos ");
      \u0275\u0275elementStart(55, "mat-icon");
      \u0275\u0275text(56, "open_in_new");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(57, "button", 20);
      \u0275\u0275text(58, " Baixar atestado ");
      \u0275\u0275elementStart(59, "mat-icon");
      \u0275\u0275text(60, "download");
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275elementStart(61, "div", 21)(62, "div", 22)(63, "h3");
      \u0275\u0275text(64, "Status das An\xE1lises");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(65, "div", 23)(66, "div", 24)(67, "mat-icon", 25);
      \u0275\u0275text(68);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(69, "span", 26);
      \u0275\u0275text(70, "Geometria");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(71, "span", 27);
      \u0275\u0275text(72);
      \u0275\u0275elementEnd()();
      \u0275\u0275element(73, "div", 28);
      \u0275\u0275elementStart(74, "div", 24)(75, "mat-icon", 25);
      \u0275\u0275text(76);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(77, "span", 26);
      \u0275\u0275text(78, "Consulta CAR");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(79, "span", 27);
      \u0275\u0275text(80);
      \u0275\u0275elementEnd()();
      \u0275\u0275element(81, "div", 28);
      \u0275\u0275elementStart(82, "div", 24)(83, "mat-icon", 25);
      \u0275\u0275text(84);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(85, "span", 26);
      \u0275\u0275text(86, "Ambiental");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(87, "span", 27);
      \u0275\u0275text(88);
      \u0275\u0275elementEnd()();
      \u0275\u0275element(89, "div", 28);
      \u0275\u0275elementStart(90, "div", 24)(91, "mat-icon", 25);
      \u0275\u0275text(92);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(93, "span", 26);
      \u0275\u0275text(94, "Cultura (IA)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(95, "span", 27);
      \u0275\u0275text(96);
      \u0275\u0275elementEnd()();
      \u0275\u0275element(97, "div", 28);
      \u0275\u0275elementStart(98, "div", 24)(99, "mat-icon", 25);
      \u0275\u0275text(100);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(101, "span", 26);
      \u0275\u0275text(102, "ZARC");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(103, "span", 27);
      \u0275\u0275text(104);
      \u0275\u0275elementEnd()();
      \u0275\u0275element(105, "div", 28);
      \u0275\u0275elementStart(106, "div", 24)(107, "mat-icon", 25);
      \u0275\u0275text(108);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(109, "span", 26);
      \u0275\u0275text(110, "Produtividade");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(111, "span", 27);
      \u0275\u0275text(112);
      \u0275\u0275elementEnd()();
      \u0275\u0275element(113, "div", 28);
      \u0275\u0275elementStart(114, "div", 24)(115, "mat-icon", 25);
      \u0275\u0275text(116);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(117, "span", 26);
      \u0275\u0275text(118, "Atestado");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(119, "span", 27);
      \u0275\u0275text(120);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(121, "div", 29)(122, "div", 30)(123, "h3");
      \u0275\u0275text(124, "\xDAltimas atividades");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(125, "button", 31);
      \u0275\u0275text(126, "Ver todas");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(127, "div", 32);
      \u0275\u0275repeaterCreate(128, GlebaDetalheComponent_For_129_Template, 6, 3, "div", 33, _forTrack0);
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(11);
      \u0275\u0275textInterpolate2("", ctx.gleba.codigo, " - ", ctx.gleba.nomeGleba);
      \u0275\u0275advance();
      \u0275\u0275property("ngClass", ctx.gleba.status.toLowerCase().replace(" ", "-"));
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.gleba.status, " ");
      \u0275\u0275advance(9);
      \u0275\u0275textInterpolate(ctx.gleba.municipio);
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate(ctx.gleba.culturaDeclarada);
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate1(" ", ctx.gleba.codigoCar, " ");
      \u0275\u0275advance(10);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind3(49, 36, ctx.gleba.areaHa, "1.1-2", "pt-BR"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1("\xDAltima atualiza\xE7\xE3o: ", ctx.gleba.ultimaAtualizacao);
      \u0275\u0275advance(15);
      \u0275\u0275property("ngClass", ctx.obterClasseNo(ctx.gleba.statusPassos.geometria));
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.obterIconeNo(ctx.gleba.statusPassos.geometria));
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(ctx.obterTextoNo(ctx.gleba.statusPassos.geometria));
      \u0275\u0275advance();
      \u0275\u0275property("ngClass", ctx.obterClasseConector(ctx.gleba.statusPassos.geometria, ctx.gleba.statusPassos.consultaCar));
      \u0275\u0275advance();
      \u0275\u0275property("ngClass", ctx.obterClasseNo(ctx.gleba.statusPassos.consultaCar));
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.obterIconeNo(ctx.gleba.statusPassos.consultaCar));
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(ctx.obterTextoNo(ctx.gleba.statusPassos.consultaCar));
      \u0275\u0275advance();
      \u0275\u0275property("ngClass", ctx.obterClasseConector(ctx.gleba.statusPassos.consultaCar, ctx.gleba.statusPassos.ambiental));
      \u0275\u0275advance();
      \u0275\u0275property("ngClass", ctx.obterClasseNo(ctx.gleba.statusPassos.ambiental));
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.obterIconeNo(ctx.gleba.statusPassos.ambiental));
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(ctx.obterTextoNo(ctx.gleba.statusPassos.ambiental));
      \u0275\u0275advance();
      \u0275\u0275property("ngClass", ctx.obterClasseConector(ctx.gleba.statusPassos.ambiental, ctx.gleba.statusPassos.culturaIa));
      \u0275\u0275advance();
      \u0275\u0275property("ngClass", ctx.obterClasseNo(ctx.gleba.statusPassos.culturaIa));
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.obterIconeNo(ctx.gleba.statusPassos.culturaIa));
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(ctx.obterTextoNo(ctx.gleba.statusPassos.culturaIa));
      \u0275\u0275advance();
      \u0275\u0275property("ngClass", ctx.obterClasseConector(ctx.gleba.statusPassos.culturaIa, ctx.gleba.statusPassos.zarc));
      \u0275\u0275advance();
      \u0275\u0275property("ngClass", ctx.obterClasseNo(ctx.gleba.statusPassos.zarc));
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.obterIconeNo(ctx.gleba.statusPassos.zarc));
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(ctx.obterTextoNo(ctx.gleba.statusPassos.zarc));
      \u0275\u0275advance();
      \u0275\u0275property("ngClass", ctx.obterClasseConector(ctx.gleba.statusPassos.zarc, ctx.gleba.statusPassos.produtividade));
      \u0275\u0275advance();
      \u0275\u0275property("ngClass", ctx.obterClasseNo(ctx.gleba.statusPassos.produtividade));
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.obterIconeNo(ctx.gleba.statusPassos.produtividade));
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(ctx.obterTextoNo(ctx.gleba.statusPassos.produtividade));
      \u0275\u0275advance();
      \u0275\u0275property("ngClass", ctx.obterClasseConector(ctx.gleba.statusPassos.produtividade, ctx.gleba.statusPassos.atestado));
      \u0275\u0275advance();
      \u0275\u0275property("ngClass", ctx.obterClasseNo(ctx.gleba.statusPassos.atestado));
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.gleba.statusPassos.atestado === "CONCLUIDO" ? "description" : "article");
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(ctx.gleba.statusPassos.atestado === "CONCLUIDO" ? "Emitido" : "Pendente");
      \u0275\u0275advance(8);
      \u0275\u0275repeater(ctx.gleba.ultimasAtividades);
    }
  }, dependencies: [CommonModule, NgClass, MatButtonModule, MatButton, MatIconModule, MatIcon, DecimalPipe], styles: ['@charset "UTF-8";\n\n\n\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 4.5fr 5.5fr;\n  gap: 2rem;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 1.5rem;\n  margin-top: 1.5rem;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.02);\n  font-family: "Inter", sans-serif;\n  box-sizing: border-box;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-info-mapa-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 1.5rem;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-info-mapa-wrapper[_ngcontent-%COMP%]   .mini-mapa-frame[_ngcontent-%COMP%] {\n  width: 200px;\n  height: 220px;\n  background: #f1f5f9;\n  border-radius: 8px;\n  position: relative;\n  flex-shrink: 0;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-info-mapa-wrapper[_ngcontent-%COMP%]   .mini-mapa-frame[_ngcontent-%COMP%]   .btn-expand-map[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 8px;\n  right: 8px;\n  background: #ffffff;\n  border: none;\n  border-radius: 6px;\n  width: 32px;\n  height: 32px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  z-index: 1000;\n  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-info-mapa-wrapper[_ngcontent-%COMP%]   .mini-mapa-frame[_ngcontent-%COMP%]   .btn-expand-map[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  color: #475569;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-info-mapa-wrapper[_ngcontent-%COMP%]   .metadados-gleba-content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  flex-grow: 1;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-info-mapa-wrapper[_ngcontent-%COMP%]   .metadados-gleba-content[_ngcontent-%COMP%]   .sub-label-top[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: #64748b;\n  font-weight: 500;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-info-mapa-wrapper[_ngcontent-%COMP%]   .metadados-gleba-content[_ngcontent-%COMP%]   .titulo-gleba[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 700;\n  color: #0f172a;\n  margin: 2px 0 6px 0;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-info-mapa-wrapper[_ngcontent-%COMP%]   .metadados-gleba-content[_ngcontent-%COMP%]   .status-badge-vmg[_ngcontent-%COMP%] {\n  display: inline-block;\n  align-self: flex-start;\n  font-size: 0.725rem;\n  font-weight: 700;\n  padding: 3px 10px;\n  border-radius: 6px;\n  text-transform: uppercase;\n  margin-bottom: 1rem;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-info-mapa-wrapper[_ngcontent-%COMP%]   .metadados-gleba-content[_ngcontent-%COMP%]   .status-badge-vmg.conforme[_ngcontent-%COMP%] {\n  background: #dcfce7;\n  color: #16a34a;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-info-mapa-wrapper[_ngcontent-%COMP%]   .metadados-gleba-content[_ngcontent-%COMP%]   .status-badge-vmg.alerta[_ngcontent-%COMP%] {\n  background: #fee2e2;\n  color: #dc2626;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-info-mapa-wrapper[_ngcontent-%COMP%]   .metadados-gleba-content[_ngcontent-%COMP%]   .metadados-items-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 0.85rem;\n  margin-bottom: 1rem;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-info-mapa-wrapper[_ngcontent-%COMP%]   .metadados-gleba-content[_ngcontent-%COMP%]   .metadados-items-grid[_ngcontent-%COMP%]   .meta-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 6px;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-info-mapa-wrapper[_ngcontent-%COMP%]   .metadados-gleba-content[_ngcontent-%COMP%]   .metadados-items-grid[_ngcontent-%COMP%]   .meta-item[_ngcontent-%COMP%]   .icon-green[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  color: #16a34a;\n  margin-top: 2px;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-info-mapa-wrapper[_ngcontent-%COMP%]   .metadados-gleba-content[_ngcontent-%COMP%]   .metadados-items-grid[_ngcontent-%COMP%]   .meta-item[_ngcontent-%COMP%]   .meta-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-info-mapa-wrapper[_ngcontent-%COMP%]   .metadados-gleba-content[_ngcontent-%COMP%]   .metadados-items-grid[_ngcontent-%COMP%]   .meta-item[_ngcontent-%COMP%]   .meta-info[_ngcontent-%COMP%]   .lbl[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  color: #94a3b8;\n  font-weight: 500;\n  text-transform: uppercase;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-info-mapa-wrapper[_ngcontent-%COMP%]   .metadados-gleba-content[_ngcontent-%COMP%]   .metadados-items-grid[_ngcontent-%COMP%]   .meta-item[_ngcontent-%COMP%]   .meta-info[_ngcontent-%COMP%]   .val[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  font-weight: 600;\n  color: #334155;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-info-mapa-wrapper[_ngcontent-%COMP%]   .metadados-gleba-content[_ngcontent-%COMP%]   .metadados-items-grid[_ngcontent-%COMP%]   .meta-item[_ngcontent-%COMP%]   .meta-info[_ngcontent-%COMP%]   .val.car-flex[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-info-mapa-wrapper[_ngcontent-%COMP%]   .metadados-gleba-content[_ngcontent-%COMP%]   .metadados-items-grid[_ngcontent-%COMP%]   .meta-item[_ngcontent-%COMP%]   .meta-info[_ngcontent-%COMP%]   .val.car-flex[_ngcontent-%COMP%]   .copy-icon[_ngcontent-%COMP%] {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n  color: #94a3b8;\n  cursor: pointer;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-info-mapa-wrapper[_ngcontent-%COMP%]   .metadados-gleba-content[_ngcontent-%COMP%]   .metadados-items-grid[_ngcontent-%COMP%]   .meta-item[_ngcontent-%COMP%]   .meta-info[_ngcontent-%COMP%]   .val.car-flex[_ngcontent-%COMP%]   .copy-icon[_ngcontent-%COMP%]:hover {\n  color: #475569;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-info-mapa-wrapper[_ngcontent-%COMP%]   .metadados-gleba-content[_ngcontent-%COMP%]   .txt-atualizacao[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: #94a3b8;\n  margin: 0 0 1rem 0;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-info-mapa-wrapper[_ngcontent-%COMP%]   .metadados-gleba-content[_ngcontent-%COMP%]   .botoes-acoes-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-info-mapa-wrapper[_ngcontent-%COMP%]   .metadados-gleba-content[_ngcontent-%COMP%]   .botoes-acoes-row[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  height: 38px;\n  font-size: 0.775rem;\n  font-weight: 600;\n  border-radius: 6px;\n  border-color: #cbd5e1;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-info-mapa-wrapper[_ngcontent-%COMP%]   .metadados-gleba-content[_ngcontent-%COMP%]   .botoes-acoes-row[_ngcontent-%COMP%]   button.btn-detalhes-completos[_ngcontent-%COMP%] {\n  color: #16a34a;\n  border-color: rgba(22, 163, 74, 0.3);\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-info-mapa-wrapper[_ngcontent-%COMP%]   .metadados-gleba-content[_ngcontent-%COMP%]   .botoes-acoes-row[_ngcontent-%COMP%]   button.btn-baixar-atestado-laudo[_ngcontent-%COMP%] {\n  color: #475569;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-info-mapa-wrapper[_ngcontent-%COMP%]   .metadados-gleba-content[_ngcontent-%COMP%]   .botoes-acoes-row[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   .icon-inline[_ngcontent-%COMP%] {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n  margin-left: 4px;\n  vertical-align: middle;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-esteira-atividades-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  border-left: 1px solid #f1f5f9;\n  padding-left: 1.5rem;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-esteira-atividades-wrapper[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n  font-weight: 700;\n  color: #334155;\n  margin: 0 0 1rem 0;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-esteira-atividades-wrapper[_ngcontent-%COMP%]   .timeline-horizontal-vmg-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  width: 100%;\n  margin-bottom: 1.5rem;\n  box-sizing: border-box;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-esteira-atividades-wrapper[_ngcontent-%COMP%]   .timeline-horizontal-vmg-row[_ngcontent-%COMP%]   .step-node[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  min-width: 65px;\n  flex-shrink: 0;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-esteira-atividades-wrapper[_ngcontent-%COMP%]   .timeline-horizontal-vmg-row[_ngcontent-%COMP%]   .step-node[_ngcontent-%COMP%]   .icon-step[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n  margin-bottom: 4px;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-esteira-atividades-wrapper[_ngcontent-%COMP%]   .timeline-horizontal-vmg-row[_ngcontent-%COMP%]   .step-node[_ngcontent-%COMP%]   .step-name[_ngcontent-%COMP%] {\n  font-size: 0.65rem;\n  color: #64748b;\n  font-weight: 500;\n  white-space: nowrap;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-esteira-atividades-wrapper[_ngcontent-%COMP%]   .timeline-horizontal-vmg-row[_ngcontent-%COMP%]   .step-node[_ngcontent-%COMP%]   .step-status[_ngcontent-%COMP%] {\n  font-size: 0.6rem;\n  font-weight: 600;\n  white-space: nowrap;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-esteira-atividades-wrapper[_ngcontent-%COMP%]   .timeline-horizontal-vmg-row[_ngcontent-%COMP%]   .step-node.done[_ngcontent-%COMP%]   .icon-step[_ngcontent-%COMP%], \n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-esteira-atividades-wrapper[_ngcontent-%COMP%]   .timeline-horizontal-vmg-row[_ngcontent-%COMP%]   .step-node.done[_ngcontent-%COMP%]   .step-status[_ngcontent-%COMP%] {\n  color: #16a34a;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-esteira-atividades-wrapper[_ngcontent-%COMP%]   .timeline-horizontal-vmg-row[_ngcontent-%COMP%]   .step-node.working[_ngcontent-%COMP%]   .icon-step[_ngcontent-%COMP%], \n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-esteira-atividades-wrapper[_ngcontent-%COMP%]   .timeline-horizontal-vmg-row[_ngcontent-%COMP%]   .step-node.working[_ngcontent-%COMP%]   .step-status[_ngcontent-%COMP%] {\n  color: #ea580c;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-esteira-atividades-wrapper[_ngcontent-%COMP%]   .timeline-horizontal-vmg-row[_ngcontent-%COMP%]   .step-node.todo[_ngcontent-%COMP%]   .icon-step[_ngcontent-%COMP%], \n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-esteira-atividades-wrapper[_ngcontent-%COMP%]   .timeline-horizontal-vmg-row[_ngcontent-%COMP%]   .step-node.todo[_ngcontent-%COMP%]   .step-status[_ngcontent-%COMP%] {\n  color: #cbd5e1;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-esteira-atividades-wrapper[_ngcontent-%COMP%]   .timeline-horizontal-vmg-row[_ngcontent-%COMP%]   .step-node.alert-node[_ngcontent-%COMP%]   .icon-step[_ngcontent-%COMP%], \n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-esteira-atividades-wrapper[_ngcontent-%COMP%]   .timeline-horizontal-vmg-row[_ngcontent-%COMP%]   .step-node.alert-node[_ngcontent-%COMP%]   .step-status[_ngcontent-%COMP%] {\n  color: #dc2626 !important;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-esteira-atividades-wrapper[_ngcontent-%COMP%]   .timeline-horizontal-vmg-row[_ngcontent-%COMP%]   .line-connector[_ngcontent-%COMP%] {\n  flex-grow: 1;\n  height: 2px;\n  margin: -24px 4px 0 4px;\n  min-width: 10px;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-esteira-atividades-wrapper[_ngcontent-%COMP%]   .timeline-horizontal-vmg-row[_ngcontent-%COMP%]   .line-connector.done[_ngcontent-%COMP%] {\n  background-color: #16a34a;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-esteira-atividades-wrapper[_ngcontent-%COMP%]   .timeline-horizontal-vmg-row[_ngcontent-%COMP%]   .line-connector.in-progress[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #16a34a 0%,\n      #ea580c 100%);\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-esteira-atividades-wrapper[_ngcontent-%COMP%]   .timeline-horizontal-vmg-row[_ngcontent-%COMP%]   .line-connector.todo[_ngcontent-%COMP%] {\n  background-color: #e2e8f0;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-esteira-atividades-wrapper[_ngcontent-%COMP%]   .timeline-horizontal-vmg-row[_ngcontent-%COMP%]   .line-connector.alert-line[_ngcontent-%COMP%] {\n  background-color: #fca5a5 !important;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-esteira-atividades-wrapper[_ngcontent-%COMP%]   .secao-ultimas-atividades[_ngcontent-%COMP%]   .header-atividades-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 0.75rem;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-esteira-atividades-wrapper[_ngcontent-%COMP%]   .secao-ultimas-atividades[_ngcontent-%COMP%]   .header-atividades-row[_ngcontent-%COMP%]   .link-ver-todas[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  font-size: 0.75rem;\n  color: #16a34a;\n  font-weight: 600;\n  cursor: pointer;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-esteira-atividades-wrapper[_ngcontent-%COMP%]   .secao-ultimas-atividades[_ngcontent-%COMP%]   .atividades-timeline-vertical-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.65rem;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-esteira-atividades-wrapper[_ngcontent-%COMP%]   .secao-ultimas-atividades[_ngcontent-%COMP%]   .atividades-timeline-vertical-list[_ngcontent-%COMP%]   .atividade-item-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  font-size: 0.8rem;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-esteira-atividades-wrapper[_ngcontent-%COMP%]   .secao-ultimas-atividades[_ngcontent-%COMP%]   .atividades-timeline-vertical-list[_ngcontent-%COMP%]   .atividade-item-row[_ngcontent-%COMP%]   .status-bullet[_ngcontent-%COMP%] {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  margin-right: 10px;\n  flex-shrink: 0;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-esteira-atividades-wrapper[_ngcontent-%COMP%]   .secao-ultimas-atividades[_ngcontent-%COMP%]   .atividades-timeline-vertical-list[_ngcontent-%COMP%]   .atividade-item-row[_ngcontent-%COMP%]   .status-bullet.sucesso[_ngcontent-%COMP%] {\n  background-color: #16a34a;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-esteira-atividades-wrapper[_ngcontent-%COMP%]   .secao-ultimas-atividades[_ngcontent-%COMP%]   .atividades-timeline-vertical-list[_ngcontent-%COMP%]   .atividade-item-row[_ngcontent-%COMP%]   .status-bullet.info[_ngcontent-%COMP%] {\n  background-color: #2563eb;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-esteira-atividades-wrapper[_ngcontent-%COMP%]   .secao-ultimas-atividades[_ngcontent-%COMP%]   .atividades-timeline-vertical-list[_ngcontent-%COMP%]   .atividade-item-row[_ngcontent-%COMP%]   .status-bullet.alerta[_ngcontent-%COMP%] {\n  background-color: #dc2626;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-esteira-atividades-wrapper[_ngcontent-%COMP%]   .secao-ultimas-atividades[_ngcontent-%COMP%]   .atividades-timeline-vertical-list[_ngcontent-%COMP%]   .atividade-item-row[_ngcontent-%COMP%]   .atividade-desc[_ngcontent-%COMP%] {\n  color: #475569;\n  font-weight: 500;\n  flex-grow: 1;\n}\n.vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-esteira-atividades-wrapper[_ngcontent-%COMP%]   .secao-ultimas-atividades[_ngcontent-%COMP%]   .atividades-timeline-vertical-list[_ngcontent-%COMP%]   .atividade-item-row[_ngcontent-%COMP%]   .atividade-timestamp[_ngcontent-%COMP%] {\n  color: #94a3b8;\n  font-size: 0.75rem;\n}\n@media (max-width: 1200px) {\n  .vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .vmg-detalhe-gleba-card-grid[_ngcontent-%COMP%]   .bloco-esteira-atividades-wrapper[_ngcontent-%COMP%] {\n    border-left: none;\n    padding-left: 0;\n    margin-top: 1.5rem;\n  }\n}\n/*# sourceMappingURL=gleba-detalhe.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GlebaDetalheComponent, [{
    type: Component,
    args: [{ selector: "app-gleba-detalhe", standalone: true, imports: [CommonModule, MatButtonModule, MatIconModule], template: `<div class="vmg-detalhe-gleba-card-grid">\r
\r
  <!-- BLOCO DA ESQUERDA: MINI MAPA E METADADOS CADASTRAIS -->\r
  <div class="bloco-info-mapa-wrapper">\r
    <div class="mini-mapa-frame">\r
      <div id="mini-mapa-gleba-detalhe" style="width: 100%; height: 100%; border-radius: 8px;"></div>\r
      <button class="btn-expand-map" type="button">\r
        <mat-icon>fullscreen</mat-icon>\r
      </button>\r
    </div>\r
\r
    <div class="metadados-gleba-content">\r
      <span class="sub-label-top">Gleba selecionada</span>\r
      <h2 class="titulo-gleba">{{ gleba.codigo }} - {{ gleba.nomeGleba }}</h2>\r
\r
      <span class="status-badge-vmg" [ngClass]="gleba.status.toLowerCase().replace(' ', '-')">\r
        {{ gleba.status }}\r
      </span>\r
\r
      <div class="metadados-items-grid">\r
        <div class="meta-item">\r
          <mat-icon class="icon-green">location_on</mat-icon>\r
          <div class="meta-info">\r
            <span class="lbl">Munic\xEDpio</span>\r
            <span class="val">{{ gleba.municipio }}</span>\r
          </div>\r
        </div>\r
        <div class="meta-item">\r
          <mat-icon class="icon-green">agriculture</mat-icon>\r
          <div class="meta-info">\r
            <span class="lbl">Cultura</span>\r
            <span class="val">{{ gleba.culturaDeclarada }}</span>\r
          </div>\r
        </div>\r
        <div class="meta-item">\r
          <mat-icon class="icon-green">layers</mat-icon>\r
          <div class="meta-info">\r
            <span class="lbl">CAR</span>\r
            <span class="val car-flex">\r
              {{ gleba.codigoCar }}\r
              <mat-icon class="copy-icon" (click)="copiarCar(gleba.codigoCar)">content_copy</mat-icon>\r
            </span>\r
          </div>\r
        </div>\r
        <div class="meta-item">\r
          <mat-icon class="icon-green">aspect_ratio</mat-icon>\r
          <div class="meta-info">\r
            <span class="lbl">\xC1rea (ha)</span>\r
            <span class="val">{{ gleba.areaHa | number:'1.1-2':'pt-BR' }}</span>\r
          </div>\r
        </div>\r
      </div>\r
\r
      <p class="txt-atualizacao">\xDAltima atualiza\xE7\xE3o: {{ gleba.ultimaAtualizacao }}</p>\r
\r
      <div class="botoes-acoes-row">\r
        <button mat-stroked-button class="btn-detalhes-completos" type="button">\r
          Ver detalhes completos <mat-icon>open_in_new</mat-icon>\r
        </button>\r
        <button mat-stroked-button class="btn-baixar-atestado-laudo" type="button">\r
          Baixar atestado <mat-icon>download</mat-icon>\r
        </button>\r
      </div>\r
    </div>\r
  </div>\r
\r
  <!-- BLOCO DA DIREITA: ESTEIRA HORIZONTAL DE AN\xC1LISES E HIST\xD3RICO -->\r
  <div class="bloco-esteira-atividades-wrapper">\r
    <div class="secao-esteira-vmg">\r
      <h3>Status das An\xE1lises</h3>\r
\r
      <div class="timeline-horizontal-vmg-row">\r
\r
        <!-- Passo 1: Geometria -->\r
        <div class="step-node" [ngClass]="obterClasseNo(gleba.statusPassos.geometria)">\r
          <mat-icon class="icon-step">{{ obterIconeNo(gleba.statusPassos.geometria) }}</mat-icon>\r
          <span class="step-name">Geometria</span>\r
          <span class="step-status">{{ obterTextoNo(gleba.statusPassos.geometria) }}</span>\r
        </div>\r
        <div class="line-connector" [ngClass]="obterClasseConector(gleba.statusPassos.geometria, gleba.statusPassos.consultaCar)"></div>\r
\r
        <!-- Passo 2: Consulta CAR -->\r
        <div class="step-node" [ngClass]="obterClasseNo(gleba.statusPassos.consultaCar)">\r
          <mat-icon class="icon-step">{{ obterIconeNo(gleba.statusPassos.consultaCar) }}</mat-icon>\r
          <span class="step-name">Consulta CAR</span>\r
          <span class="step-status">{{ obterTextoNo(gleba.statusPassos.consultaCar) }}</span>\r
        </div>\r
        <div class="line-connector" [ngClass]="obterClasseConector(gleba.statusPassos.consultaCar, gleba.statusPassos.ambiental)"></div>\r
\r
        <!-- Passo 3: Ambiental -->\r
        <div class="step-node" [ngClass]="obterClasseNo(gleba.statusPassos.ambiental)">\r
          <mat-icon class="icon-step">{{ obterIconeNo(gleba.statusPassos.ambiental) }}</mat-icon>\r
          <span class="step-name">Ambiental</span>\r
          <span class="step-status">{{ obterTextoNo(gleba.statusPassos.ambiental) }}</span>\r
        </div>\r
        <div class="line-connector" [ngClass]="obterClasseConector(gleba.statusPassos.ambiental, gleba.statusPassos.culturaIa)"></div >\r
\r
        <!-- Passo 4: Cultura (IA) -->\r
        <div class="step-node" [ngClass]="obterClasseNo(gleba.statusPassos.culturaIa)">\r
          <mat-icon class="icon-step">{{ obterIconeNo(gleba.statusPassos.culturaIa) }}</mat-icon>\r
          <span class="step-name">Cultura (IA)</span>\r
          <span class="step-status">{{ obterTextoNo(gleba.statusPassos.culturaIa) }}</span>\r
        </div>\r
        <div class="line-connector" [ngClass]="obterClasseConector(gleba.statusPassos.culturaIa, gleba.statusPassos.zarc)"></div>\r
\r
        <!-- Passo 5: ZARC -->\r
        <div class="step-node" [ngClass]="obterClasseNo(gleba.statusPassos.zarc)">\r
          <mat-icon class="icon-step">{{ obterIconeNo(gleba.statusPassos.zarc) }}</mat-icon>\r
          <span class="step-name">ZARC</span>\r
          <span class="step-status">{{ obterTextoNo(gleba.statusPassos.zarc) }}</span>\r
        </div>\r
        <div class="line-connector" [ngClass]="obterClasseConector(gleba.statusPassos.zarc, gleba.statusPassos.produtividade)"></div>\r
\r
        <!-- Passo 6: Produtividade -->\r
        <div class="step-node" [ngClass]="obterClasseNo(gleba.statusPassos.produtividade)">\r
          <mat-icon class="icon-step">{{ obterIconeNo(gleba.statusPassos.produtividade) }}</mat-icon>\r
          <span class="step-name">Produtividade</span>\r
          <span class="step-status">{{ obterTextoNo(gleba.statusPassos.produtividade) }}</span>\r
        </div>\r
        <div class="line-connector" [ngClass]="obterClasseConector(gleba.statusPassos.produtividade, gleba.statusPassos.atestado)"></div>\r
\r
        <!-- Passo 7: Atestado -->\r
        <div class="step-node" [ngClass]="obterClasseNo(gleba.statusPassos.atestado)">\r
          <mat-icon class="icon-step">{{ gleba.statusPassos.atestado === 'CONCLUIDO' ? 'description' : 'article' }}</mat-icon>\r
          <span class="step-name">Atestado</span>\r
          <span class="step-status">{{ gleba.statusPassos.atestado === 'CONCLUIDO' ? 'Emitido' : 'Pendente' }}</span>\r
        </div>\r
\r
      </div>\r
    </div>\r
\r
    <!-- ULTIMAS ATIVIDADES COM TIMELINE SEPARADA EM DIVS -->\r
    <div class="secao-ultimas-atividades">\r
      <div class="header-atividades-row">\r
        <h3>\xDAltimas atividades</h3>\r
        <button class="link-ver-todas" type="button">Ver todas</button>\r
      </div>\r
\r
      <div class="atividades-timeline-vertical-list">\r
        @for (act of gleba.ultimasAtividades; track act.descricao) {\r
          <div class="atividade-item-row">\r
            <div class="status-bullet" [ngClass]="act.tipo"></div>\r
            <span class="atividade-desc">{{ act.descricao }}</span>\r
            <span class="atividade-timestamp">{{ act.dataHora }}</span>\r
          </div>\r
        }\r
      </div>\r
    </div>\r
\r
  </div>\r
\r
</div>\r
`, styles: ['@charset "UTF-8";\n\n/* src/app/pages/produtor/gleba-detalhe/gleba-detalhe.scss */\n.vmg-detalhe-gleba-card-grid {\n  display: grid;\n  grid-template-columns: 4.5fr 5.5fr;\n  gap: 2rem;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 1.5rem;\n  margin-top: 1.5rem;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.02);\n  font-family: "Inter", sans-serif;\n  box-sizing: border-box;\n}\n.vmg-detalhe-gleba-card-grid .bloco-info-mapa-wrapper {\n  display: flex;\n  gap: 1.5rem;\n}\n.vmg-detalhe-gleba-card-grid .bloco-info-mapa-wrapper .mini-mapa-frame {\n  width: 200px;\n  height: 220px;\n  background: #f1f5f9;\n  border-radius: 8px;\n  position: relative;\n  flex-shrink: 0;\n}\n.vmg-detalhe-gleba-card-grid .bloco-info-mapa-wrapper .mini-mapa-frame .btn-expand-map {\n  position: absolute;\n  bottom: 8px;\n  right: 8px;\n  background: #ffffff;\n  border: none;\n  border-radius: 6px;\n  width: 32px;\n  height: 32px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  z-index: 1000;\n  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);\n}\n.vmg-detalhe-gleba-card-grid .bloco-info-mapa-wrapper .mini-mapa-frame .btn-expand-map mat-icon {\n  font-size: 18px;\n  color: #475569;\n}\n.vmg-detalhe-gleba-card-grid .bloco-info-mapa-wrapper .metadados-gleba-content {\n  display: flex;\n  flex-direction: column;\n  flex-grow: 1;\n}\n.vmg-detalhe-gleba-card-grid .bloco-info-mapa-wrapper .metadados-gleba-content .sub-label-top {\n  font-size: 0.75rem;\n  color: #64748b;\n  font-weight: 500;\n}\n.vmg-detalhe-gleba-card-grid .bloco-info-mapa-wrapper .metadados-gleba-content .titulo-gleba {\n  font-size: 1.2rem;\n  font-weight: 700;\n  color: #0f172a;\n  margin: 2px 0 6px 0;\n}\n.vmg-detalhe-gleba-card-grid .bloco-info-mapa-wrapper .metadados-gleba-content .status-badge-vmg {\n  display: inline-block;\n  align-self: flex-start;\n  font-size: 0.725rem;\n  font-weight: 700;\n  padding: 3px 10px;\n  border-radius: 6px;\n  text-transform: uppercase;\n  margin-bottom: 1rem;\n}\n.vmg-detalhe-gleba-card-grid .bloco-info-mapa-wrapper .metadados-gleba-content .status-badge-vmg.conforme {\n  background: #dcfce7;\n  color: #16a34a;\n}\n.vmg-detalhe-gleba-card-grid .bloco-info-mapa-wrapper .metadados-gleba-content .status-badge-vmg.alerta {\n  background: #fee2e2;\n  color: #dc2626;\n}\n.vmg-detalhe-gleba-card-grid .bloco-info-mapa-wrapper .metadados-gleba-content .metadados-items-grid {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 0.85rem;\n  margin-bottom: 1rem;\n}\n.vmg-detalhe-gleba-card-grid .bloco-info-mapa-wrapper .metadados-gleba-content .metadados-items-grid .meta-item {\n  display: flex;\n  align-items: flex-start;\n  gap: 6px;\n}\n.vmg-detalhe-gleba-card-grid .bloco-info-mapa-wrapper .metadados-gleba-content .metadados-items-grid .meta-item .icon-green {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  color: #16a34a;\n  margin-top: 2px;\n}\n.vmg-detalhe-gleba-card-grid .bloco-info-mapa-wrapper .metadados-gleba-content .metadados-items-grid .meta-item .meta-info {\n  display: flex;\n  flex-direction: column;\n}\n.vmg-detalhe-gleba-card-grid .bloco-info-mapa-wrapper .metadados-gleba-content .metadados-items-grid .meta-item .meta-info .lbl {\n  font-size: 0.7rem;\n  color: #94a3b8;\n  font-weight: 500;\n  text-transform: uppercase;\n}\n.vmg-detalhe-gleba-card-grid .bloco-info-mapa-wrapper .metadados-gleba-content .metadados-items-grid .meta-item .meta-info .val {\n  font-size: 0.85rem;\n  font-weight: 600;\n  color: #334155;\n}\n.vmg-detalhe-gleba-card-grid .bloco-info-mapa-wrapper .metadados-gleba-content .metadados-items-grid .meta-item .meta-info .val.car-flex {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.vmg-detalhe-gleba-card-grid .bloco-info-mapa-wrapper .metadados-gleba-content .metadados-items-grid .meta-item .meta-info .val.car-flex .copy-icon {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n  color: #94a3b8;\n  cursor: pointer;\n}\n.vmg-detalhe-gleba-card-grid .bloco-info-mapa-wrapper .metadados-gleba-content .metadados-items-grid .meta-item .meta-info .val.car-flex .copy-icon:hover {\n  color: #475569;\n}\n.vmg-detalhe-gleba-card-grid .bloco-info-mapa-wrapper .metadados-gleba-content .txt-atualizacao {\n  font-size: 0.75rem;\n  color: #94a3b8;\n  margin: 0 0 1rem 0;\n}\n.vmg-detalhe-gleba-card-grid .bloco-info-mapa-wrapper .metadados-gleba-content .botoes-acoes-row {\n  display: flex;\n  gap: 0.5rem;\n}\n.vmg-detalhe-gleba-card-grid .bloco-info-mapa-wrapper .metadados-gleba-content .botoes-acoes-row button {\n  height: 38px;\n  font-size: 0.775rem;\n  font-weight: 600;\n  border-radius: 6px;\n  border-color: #cbd5e1;\n}\n.vmg-detalhe-gleba-card-grid .bloco-info-mapa-wrapper .metadados-gleba-content .botoes-acoes-row button.btn-detalhes-completos {\n  color: #16a34a;\n  border-color: rgba(22, 163, 74, 0.3);\n}\n.vmg-detalhe-gleba-card-grid .bloco-info-mapa-wrapper .metadados-gleba-content .botoes-acoes-row button.btn-baixar-atestado-laudo {\n  color: #475569;\n}\n.vmg-detalhe-gleba-card-grid .bloco-info-mapa-wrapper .metadados-gleba-content .botoes-acoes-row button .icon-inline {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n  margin-left: 4px;\n  vertical-align: middle;\n}\n.vmg-detalhe-gleba-card-grid .bloco-esteira-atividades-wrapper {\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  border-left: 1px solid #f1f5f9;\n  padding-left: 1.5rem;\n}\n.vmg-detalhe-gleba-card-grid .bloco-esteira-atividades-wrapper h3 {\n  font-size: 0.9rem;\n  font-weight: 700;\n  color: #334155;\n  margin: 0 0 1rem 0;\n}\n.vmg-detalhe-gleba-card-grid .bloco-esteira-atividades-wrapper .timeline-horizontal-vmg-row {\n  display: flex;\n  align-items: center;\n  width: 100%;\n  margin-bottom: 1.5rem;\n  box-sizing: border-box;\n}\n.vmg-detalhe-gleba-card-grid .bloco-esteira-atividades-wrapper .timeline-horizontal-vmg-row .step-node {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  min-width: 65px;\n  flex-shrink: 0;\n}\n.vmg-detalhe-gleba-card-grid .bloco-esteira-atividades-wrapper .timeline-horizontal-vmg-row .step-node .icon-step {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n  margin-bottom: 4px;\n}\n.vmg-detalhe-gleba-card-grid .bloco-esteira-atividades-wrapper .timeline-horizontal-vmg-row .step-node .step-name {\n  font-size: 0.65rem;\n  color: #64748b;\n  font-weight: 500;\n  white-space: nowrap;\n}\n.vmg-detalhe-gleba-card-grid .bloco-esteira-atividades-wrapper .timeline-horizontal-vmg-row .step-node .step-status {\n  font-size: 0.6rem;\n  font-weight: 600;\n  white-space: nowrap;\n}\n.vmg-detalhe-gleba-card-grid .bloco-esteira-atividades-wrapper .timeline-horizontal-vmg-row .step-node.done .icon-step,\n.vmg-detalhe-gleba-card-grid .bloco-esteira-atividades-wrapper .timeline-horizontal-vmg-row .step-node.done .step-status {\n  color: #16a34a;\n}\n.vmg-detalhe-gleba-card-grid .bloco-esteira-atividades-wrapper .timeline-horizontal-vmg-row .step-node.working .icon-step,\n.vmg-detalhe-gleba-card-grid .bloco-esteira-atividades-wrapper .timeline-horizontal-vmg-row .step-node.working .step-status {\n  color: #ea580c;\n}\n.vmg-detalhe-gleba-card-grid .bloco-esteira-atividades-wrapper .timeline-horizontal-vmg-row .step-node.todo .icon-step,\n.vmg-detalhe-gleba-card-grid .bloco-esteira-atividades-wrapper .timeline-horizontal-vmg-row .step-node.todo .step-status {\n  color: #cbd5e1;\n}\n.vmg-detalhe-gleba-card-grid .bloco-esteira-atividades-wrapper .timeline-horizontal-vmg-row .step-node.alert-node .icon-step,\n.vmg-detalhe-gleba-card-grid .bloco-esteira-atividades-wrapper .timeline-horizontal-vmg-row .step-node.alert-node .step-status {\n  color: #dc2626 !important;\n}\n.vmg-detalhe-gleba-card-grid .bloco-esteira-atividades-wrapper .timeline-horizontal-vmg-row .line-connector {\n  flex-grow: 1;\n  height: 2px;\n  margin: -24px 4px 0 4px;\n  min-width: 10px;\n}\n.vmg-detalhe-gleba-card-grid .bloco-esteira-atividades-wrapper .timeline-horizontal-vmg-row .line-connector.done {\n  background-color: #16a34a;\n}\n.vmg-detalhe-gleba-card-grid .bloco-esteira-atividades-wrapper .timeline-horizontal-vmg-row .line-connector.in-progress {\n  background:\n    linear-gradient(\n      90deg,\n      #16a34a 0%,\n      #ea580c 100%);\n}\n.vmg-detalhe-gleba-card-grid .bloco-esteira-atividades-wrapper .timeline-horizontal-vmg-row .line-connector.todo {\n  background-color: #e2e8f0;\n}\n.vmg-detalhe-gleba-card-grid .bloco-esteira-atividades-wrapper .timeline-horizontal-vmg-row .line-connector.alert-line {\n  background-color: #fca5a5 !important;\n}\n.vmg-detalhe-gleba-card-grid .bloco-esteira-atividades-wrapper .secao-ultimas-atividades .header-atividades-row {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 0.75rem;\n}\n.vmg-detalhe-gleba-card-grid .bloco-esteira-atividades-wrapper .secao-ultimas-atividades .header-atividades-row .link-ver-todas {\n  background: none;\n  border: none;\n  font-size: 0.75rem;\n  color: #16a34a;\n  font-weight: 600;\n  cursor: pointer;\n}\n.vmg-detalhe-gleba-card-grid .bloco-esteira-atividades-wrapper .secao-ultimas-atividades .atividades-timeline-vertical-list {\n  display: flex;\n  flex-direction: column;\n  gap: 0.65rem;\n}\n.vmg-detalhe-gleba-card-grid .bloco-esteira-atividades-wrapper .secao-ultimas-atividades .atividades-timeline-vertical-list .atividade-item-row {\n  display: flex;\n  align-items: center;\n  font-size: 0.8rem;\n}\n.vmg-detalhe-gleba-card-grid .bloco-esteira-atividades-wrapper .secao-ultimas-atividades .atividades-timeline-vertical-list .atividade-item-row .status-bullet {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  margin-right: 10px;\n  flex-shrink: 0;\n}\n.vmg-detalhe-gleba-card-grid .bloco-esteira-atividades-wrapper .secao-ultimas-atividades .atividades-timeline-vertical-list .atividade-item-row .status-bullet.sucesso {\n  background-color: #16a34a;\n}\n.vmg-detalhe-gleba-card-grid .bloco-esteira-atividades-wrapper .secao-ultimas-atividades .atividades-timeline-vertical-list .atividade-item-row .status-bullet.info {\n  background-color: #2563eb;\n}\n.vmg-detalhe-gleba-card-grid .bloco-esteira-atividades-wrapper .secao-ultimas-atividades .atividades-timeline-vertical-list .atividade-item-row .status-bullet.alerta {\n  background-color: #dc2626;\n}\n.vmg-detalhe-gleba-card-grid .bloco-esteira-atividades-wrapper .secao-ultimas-atividades .atividades-timeline-vertical-list .atividade-item-row .atividade-desc {\n  color: #475569;\n  font-weight: 500;\n  flex-grow: 1;\n}\n.vmg-detalhe-gleba-card-grid .bloco-esteira-atividades-wrapper .secao-ultimas-atividades .atividades-timeline-vertical-list .atividade-item-row .atividade-timestamp {\n  color: #94a3b8;\n  font-size: 0.75rem;\n}\n@media (max-width: 1200px) {\n  .vmg-detalhe-gleba-card-grid {\n    grid-template-columns: 1fr;\n  }\n  .vmg-detalhe-gleba-card-grid .bloco-esteira-atividades-wrapper {\n    border-left: none;\n    padding-left: 0;\n    margin-top: 1.5rem;\n  }\n}\n/*# sourceMappingURL=gleba-detalhe.css.map */\n'] }]
  }], null, { gleba: [{
    type: Input,
    args: [{ required: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(GlebaDetalheComponent, { className: "GlebaDetalheComponent", filePath: "src/app/pages/produtor/gleba-detalhe/gleba-detalhe.ts", lineNumber: 28 });
})();

export {
  GlebaDetalheComponent
};
//# sourceMappingURL=chunk-N5DWZAVI.mjs.map
