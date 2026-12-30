import './polyfills.server.mjs';
import {
  DashboardAnalistaService
} from "./chunk-P4PWATK4.mjs";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-AKAQXEPG.mjs";
import {
  ActivatedRoute,
  Router
} from "./chunk-XAMIG3WM.mjs";
import {
  MatIcon,
  MatIconModule
} from "./chunk-ASAWKJB6.mjs";
import {
  MatButton,
  MatButtonModule
} from "./chunk-EI4IHVXM.mjs";
import "./chunk-2DLQOQ5H.mjs";
import {
  CommonModule,
  DatePipe,
  DecimalPipe,
  NgClass,
  isPlatformBrowser
} from "./chunk-OF4M3TVI.mjs";
import {
  Component,
  PLATFORM_ID,
  ViewChild,
  finalize,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵpipeBind3,
  ɵɵproperty,
  ɵɵqueryRefresh,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵviewQuery
} from "./chunk-D6EDYFVF.mjs";
import "./chunk-ML5XS5HX.mjs";

// src/app/pages/monitoramento/analista/components/glebas-list/gleba-detalhe/gleba-detalhe.ts
var _c0 = ["mapaElement"];
function AppGlebaDetalheComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275element(1, "mat-spinner", 6);
    \u0275\u0275elementEnd();
  }
}
function AppGlebaDetalheComponent_Conditional_7_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "strong");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", (tmp_3_0 = ctx_r1.detalhe()) == null ? null : tmp_3_0.finalidade, " \xB7 ", ctx);
  }
}
function AppGlebaDetalheComponent_Conditional_7_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 7);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx);
  }
}
function AppGlebaDetalheComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275conditionalCreate(1, AppGlebaDetalheComponent_Conditional_7_Conditional_1_Template, 2, 2, "strong");
    \u0275\u0275conditionalCreate(2, AppGlebaDetalheComponent_Conditional_7_Conditional_2_Template, 2, 1, "span", 7);
    \u0275\u0275elementStart(3, "button", 8);
    \u0275\u0275listener("click", function AppGlebaDetalheComponent_Conditional_7_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.emitirAtestado());
    });
    \u0275\u0275elementStart(4, "mat-icon");
    \u0275\u0275text(5, "verified");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, " Emitir Atestado no Ledger ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_1_0;
    let tmp_2_0;
    let tmp_3_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_1_0 = (tmp_1_0 = ctx_r1.detalhe()) == null ? null : tmp_1_0.safra) ? 1 : -1, tmp_1_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_2_0 = (tmp_2_0 = ctx_r1.detalhe()) == null ? null : tmp_2_0.motivo_emissao) ? 2 : -1, tmp_2_0);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !((tmp_3_0 = ctx_r1.detalhe()) == null ? null : tmp_3_0.pode_emitir) || ctx_r1.carregando());
  }
}
function AppGlebaDetalheComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9)(1, "div", 10)(2, "span", 11);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "h2");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 12);
    \u0275\u0275text(7, " Produtor: ");
    \u0275\u0275elementStart(8, "strong");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275text(10);
    \u0275\u0275elementStart(11, "span", 13);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(13, "div", 14)(14, "div", 15)(15, "span", 16);
    \u0275\u0275text(16, "Munic\xEDpio / UF");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "span", 17);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 15)(20, "span", 16);
    \u0275\u0275text(21, "\xC1rea Medida");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "span", 18);
    \u0275\u0275text(23);
    \u0275\u0275pipe(24, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 15)(26, "span", 16);
    \u0275\u0275text(27, "Cultura Declarada");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "span", 17);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(30, "div", 19)(31, "div", 20)(32, "div", 21)(33, "mat-icon");
    \u0275\u0275text(34, "map");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "h3");
    \u0275\u0275text(36, "An\xE1lise Espacial de Per\xEDmetro");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(37, "div", 22, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "div", 23)(40, "div", 24)(41, "div", 21)(42, "mat-icon");
    \u0275\u0275text(43, "gavel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "h3");
    \u0275\u0275text(45, "Sobreposi\xE7\xF5es e Restri\xE7\xF5es Sociobientais");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(46, "ul", 25)(47, "li")(48, "mat-icon");
    \u0275\u0275text(49);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "span");
    \u0275\u0275text(51, "Desmatamento PRODES: ");
    \u0275\u0275elementStart(52, "strong");
    \u0275\u0275text(53);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(54, "li")(55, "mat-icon");
    \u0275\u0275text(56);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "span");
    \u0275\u0275text(58, "Embargos IBAMA / ICMBio: ");
    \u0275\u0275elementStart(59, "strong");
    \u0275\u0275text(60);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(61, "li")(62, "mat-icon");
    \u0275\u0275text(63);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(64, "span");
    \u0275\u0275text(65, "Terras Ind\xEDgenas (FUNAI): ");
    \u0275\u0275elementStart(66, "strong");
    \u0275\u0275text(67);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(68, "li")(69, "mat-icon");
    \u0275\u0275text(70);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(71, "span");
    \u0275\u0275text(72, "Unidades de Conserva\xE7\xE3o: ");
    \u0275\u0275elementStart(73, "strong");
    \u0275\u0275text(74);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(75, "div", 24)(76, "div", 21)(77, "mat-icon");
    \u0275\u0275text(78, "psychology");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(79, "h3");
    \u0275\u0275text(80, "M\xE9tricas Agrometeorol\xF3gicas & IA");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(81, "div", 26)(82, "div", 27)(83, "span", 28);
    \u0275\u0275text(84, "NDVI M\xE9dio (30d)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(85, "span", 29);
    \u0275\u0275text(86);
    \u0275\u0275pipe(87, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(88, "div", 27)(89, "span", 28);
    \u0275\u0275text(90, "EVI M\xE9dio");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(91, "span", 29);
    \u0275\u0275text(92);
    \u0275\u0275pipe(93, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(94, "div", 27)(95, "span", 28);
    \u0275\u0275text(96, "Estiagem / Veranico");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(97, "span", 29);
    \u0275\u0275text(98);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(99, "div", 30)(100, "div", 21)(101, "mat-icon");
    \u0275\u0275text(102, "lock");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(103, "h3");
    \u0275\u0275text(104, "Rastreabilidade no Ledger");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(105, "div", 31)(106, "p")(107, "strong");
    \u0275\u0275text(108, "\xDAltima Auditoria:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(109);
    \u0275\u0275pipe(110, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(111, "p", 32)(112, "strong");
    \u0275\u0275text(113, "Hash SHA-256:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(114, "code");
    \u0275\u0275text(115);
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    const g_r3 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.obterClasseBadge(g_r3.status_conformidade));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", g_r3.status_conformidade, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(g_r3.codigo_gleba);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(g_r3.produtor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" (", g_r3.cpf_cnpj, ") | CAR: ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(g_r3.car_codigo);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate2("", g_r3.municipio, " / ", g_r3.uf);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind3(24, 33, g_r3.area_ha, "1.2-2", "pt-BR"), " ha");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(g_r3.cultura_declarada || "N\xE3o informada");
    \u0275\u0275advance(18);
    \u0275\u0275classProp("danger", g_r3.conflito_prodes);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(g_r3.conflito_prodes ? "error" : "check_circle");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(g_r3.conflito_prodes ? "DETECTADO" : "Sem registros");
    \u0275\u0275advance();
    \u0275\u0275classProp("danger", g_r3.conflito_socioambiental);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(g_r3.conflito_socioambiental ? "error" : "check_circle");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(g_r3.conflito_socioambiental ? "EMBARGADO" : "Regular");
    \u0275\u0275advance();
    \u0275\u0275classProp("danger", g_r3.terra_indigena);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(g_r3.terra_indigena ? "error" : "check_circle");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(g_r3.terra_indigena ? "SOBREPOSI\xC7\xC3O" : "Livre");
    \u0275\u0275advance();
    \u0275\u0275classProp("danger", g_r3.unidade_conservacao);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(g_r3.unidade_conservacao ? "error" : "check_circle");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(g_r3.unidade_conservacao ? "SOBREPOSI\xC7\xC3O" : "Livre");
    \u0275\u0275advance(12);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(87, 37, g_r3.ndvi_medio, "1.2-2"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(93, 40, g_r3.evi_medio, "1.2-2"));
    \u0275\u0275advance(2);
    \u0275\u0275classProp("warn", g_r3.veranico_dias > 10);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", g_r3.veranico_dias, " dias");
    \u0275\u0275advance(11);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(110, 43, g_r3.data_ultima_auditoria, "dd/MM/yyyy HH:mm"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(g_r3.ultimo_hash_ledger || "Pendente de valida\xE7\xE3o");
  }
}
var AppGlebaDetalheComponent = class _AppGlebaDetalheComponent {
  route = inject(ActivatedRoute);
  router = inject(Router);
  apiService = inject(DashboardAnalistaService);
  platformId = inject(PLATFORM_ID);
  detalhe = signal(null, ...ngDevMode ? [{ debugName: "detalhe" }] : []);
  carregando = signal(true, ...ngDevMode ? [{ debugName: "carregando" }] : []);
  idGleba = 0;
  mapaElement;
  mapInstance;
  // Alterado para 'any' para evitar dependência de tipo direta no SSR
  ngOnInit() {
    const idParam = this.route.snapshot.paramMap.get("id");
    if (idParam) {
      this.idGleba = Number(idParam);
      this.carregarDetalhes();
    } else {
      this.voltar();
    }
  }
  carregarDetalhes() {
    this.carregando.set(true);
    this.apiService.obterDetalheGleba(this.idGleba).pipe(finalize(() => this.carregando.set(false))).subscribe({
      next: (res) => {
        this.detalhe.set(res);
        setTimeout(() => {
          if (res?.geojson_geometria) {
            this.inicializarMapaGeometria(res.geojson_geometria);
          }
        }, 0);
      },
      error: (err) => {
        console.error("Erro ao carregar detalhamento da gleba:", err);
        this.detalhe.set(null);
      }
    });
  }
  async inicializarMapaGeometria(geojsonStr) {
    if (!isPlatformBrowser(this.platformId) || !this.mapaElement || !geojsonStr)
      return;
    const L = await import("./chunk-WEHJX5ZE.mjs");
    if (this.mapInstance) {
      this.mapInstance.remove();
    }
    this.mapInstance = L.map(this.mapaElement.nativeElement, {
      zoomControl: true
    });
    L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
      attribution: "Esri, Maxar, Earthstar Geographics"
    }).addTo(this.mapInstance);
    try {
      const geojson = JSON.parse(geojsonStr);
      const camadaGleba = L.geoJSON(geojson, {
        style: {
          color: "#22c55e",
          weight: 3,
          fillColor: "#16a34a",
          fillOpacity: 0.35
        }
      }).addTo(this.mapInstance);
      this.mapInstance.fitBounds(camadaGleba.getBounds(), { padding: [20, 20] });
    } catch (e) {
      console.error("Erro ao renderizar GeoJSON no mapa:", e);
    }
  }
  emitirAtestado() {
    if (!this.detalhe()?.pode_emitir || this.carregando())
      return;
    if (!confirm("Confirma a emiss\xE3o do Atestado de Conformidade e registro da hash no Ledger?"))
      return;
    this.carregando.set(true);
    this.apiService.emitirAtestadoConformidade(this.idGleba).pipe(finalize(() => this.carregando.set(false))).subscribe({
      next: () => {
        alert("Atestado emitido e registrado no Ledger imut\xE1vel com sucesso!");
        this.carregarDetalhes();
      },
      error: (err) => alert(`Erro ao emitir atestado: ${err?.error?.detail || "Erro interno."}`)
    });
  }
  voltar() {
    this.router.navigate(["/glebas"]);
  }
  obterClasseBadge(status) {
    switch (status) {
      case "Conforme":
        return "sucesso";
      case "Pendente":
        return "alerta";
      case "Com Conflito":
        return "critico";
      default:
        return "padrao";
    }
  }
  static \u0275fac = function AppGlebaDetalheComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AppGlebaDetalheComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AppGlebaDetalheComponent, selectors: [["app-gleba-detalhe"]], viewQuery: function AppGlebaDetalheComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuery(_c0, 5);
    }
    if (rf & 2) {
      let _t;
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.mapaElement = _t.first);
    }
  }, decls: 9, vars: 3, consts: [["mapaElement", ""], [1, "detalhe-container"], [1, "ia-loading-overlay"], [1, "top-bar"], ["mat-button", "", 3, "click"], [1, "actions"], ["diameter", "40"], ["role", "status"], ["mat-flat-button", "", "color", "primary", 3, "click", "disabled"], [1, "header-card"], [1, "title-section"], [1, "badge", 3, "ngClass"], [1, "subtitle"], [1, "font-mono"], [1, "meta-grid"], [1, "meta-item"], [1, "label"], [1, "value"], [1, "value", "font-bold"], [1, "grid-layout"], [1, "card", "map-card"], [1, "card-header"], [1, "gis-map-container"], [1, "right-column"], [1, "card"], [1, "checklist"], [1, "metrics-grid"], [1, "metric-box"], [1, "m-label"], [1, "m-value"], [1, "card", "ledger-card"], [1, "ledger-info"], [1, "hash-text"]], template: function AppGlebaDetalheComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 1);
      \u0275\u0275conditionalCreate(1, AppGlebaDetalheComponent_Conditional_1_Template, 2, 0, "div", 2);
      \u0275\u0275elementStart(2, "div", 3)(3, "button", 4);
      \u0275\u0275listener("click", function AppGlebaDetalheComponent_Template_button_click_3_listener() {
        return ctx.voltar();
      });
      \u0275\u0275elementStart(4, "mat-icon");
      \u0275\u0275text(5, "arrow_back");
      \u0275\u0275elementEnd();
      \u0275\u0275text(6, " Voltar para Lista ");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(7, AppGlebaDetalheComponent_Conditional_7_Template, 7, 3, "div", 5);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(8, AppGlebaDetalheComponent_Conditional_8_Template, 116, 46);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      let tmp_2_0;
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.carregando() ? 1 : -1);
      \u0275\u0275advance(6);
      \u0275\u0275conditional(ctx.detalhe() ? 7 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_2_0 = ctx.detalhe()) ? 8 : -1, tmp_2_0);
    }
  }, dependencies: [CommonModule, NgClass, MatIconModule, MatIcon, MatButtonModule, MatButton, MatProgressSpinnerModule, MatProgressSpinner, DecimalPipe, DatePipe], styles: ["\n\n.detalhe-container[_ngcontent-%COMP%] {\n  position: relative;\n  padding: 1.5rem;\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.top-bar[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.top-bar[_ngcontent-%COMP%]   .actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.75rem;\n}\n.header-card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 1.5rem;\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);\n}\n.header-card[_ngcontent-%COMP%]   .title-section[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0.5rem 0 0.25rem 0;\n  font-size: 1.5rem;\n  color: #0f172a;\n}\n.header-card[_ngcontent-%COMP%]   .title-section[_ngcontent-%COMP%]   .subtitle[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #64748b;\n  font-size: 0.875rem;\n}\n.header-card[_ngcontent-%COMP%]   .meta-grid[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 2rem;\n}\n.header-card[_ngcontent-%COMP%]   .meta-grid[_ngcontent-%COMP%]   .meta-item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  text-align: right;\n}\n.header-card[_ngcontent-%COMP%]   .meta-grid[_ngcontent-%COMP%]   .meta-item[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: #64748b;\n}\n.header-card[_ngcontent-%COMP%]   .meta-grid[_ngcontent-%COMP%]   .meta-item[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%] {\n  font-size: 0.95rem;\n  color: #1e293b;\n}\n.grid-layout[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 420px;\n  gap: 1.25rem;\n}\n.card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 1.25rem;\n  margin-bottom: 1.25rem;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);\n}\n.card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  margin-bottom: 1rem;\n}\n.card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #15803d;\n}\n.card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1rem;\n  color: #0f172a;\n}\n.gis-placeholder[_ngcontent-%COMP%] {\n  background: #f8fafc;\n  border: 2px dashed #cbd5e1;\n  border-radius: 8px;\n  min-height: 450px;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n  color: #64748b;\n}\n.gis-placeholder[_ngcontent-%COMP%]   .map-icon[_ngcontent-%COMP%] {\n  font-size: 4rem;\n  width: 4rem;\n  height: 4rem;\n  margin-bottom: 1rem;\n  color: #94a3b8;\n}\n.gis-placeholder[_ngcontent-%COMP%]   .subtext[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: #94a3b8;\n}\n.checklist[_ngcontent-%COMP%] {\n  list-style: none;\n  padding: 0;\n  margin: 0;\n}\n.checklist[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  padding: 0.625rem 0;\n  border-bottom: 1px solid #f1f5f9;\n  font-size: 0.875rem;\n  color: #166534;\n}\n.checklist[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #166534;\n}\n.checklist[_ngcontent-%COMP%]   li.danger[_ngcontent-%COMP%] {\n  color: #9f1239;\n}\n.checklist[_ngcontent-%COMP%]   li.danger[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #e11d48;\n}\n.metrics-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 0.75rem;\n}\n.metrics-grid[_ngcontent-%COMP%]   .metric-box[_ngcontent-%COMP%] {\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  padding: 0.75rem;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n}\n.metrics-grid[_ngcontent-%COMP%]   .metric-box[_ngcontent-%COMP%]   .m-label[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  color: #64748b;\n}\n.metrics-grid[_ngcontent-%COMP%]   .metric-box[_ngcontent-%COMP%]   .m-value[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  font-weight: 700;\n  color: #0f172a;\n}\n.metrics-grid[_ngcontent-%COMP%]   .metric-box.warn[_ngcontent-%COMP%] {\n  background: #fffbeb;\n  border-color: #fde68a;\n}\n.metrics-grid[_ngcontent-%COMP%]   .metric-box.warn[_ngcontent-%COMP%]   .m-value[_ngcontent-%COMP%] {\n  color: #b45309;\n}\n.ledger-card[_ngcontent-%COMP%]   .ledger-info[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: #334155;\n}\n.ledger-card[_ngcontent-%COMP%]   .ledger-info[_ngcontent-%COMP%]   .hash-text[_ngcontent-%COMP%] {\n  word-break: break-all;\n}\n.ledger-card[_ngcontent-%COMP%]   .ledger-info[_ngcontent-%COMP%]   .hash-text[_ngcontent-%COMP%]   code[_ngcontent-%COMP%] {\n  background: #f1f5f9;\n  padding: 2px 6px;\n  border-radius: 4px;\n  font-family: monospace;\n}\n.badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 3px 10px;\n  border-radius: 12px;\n  font-size: 0.75rem;\n  font-weight: 600;\n}\n.badge.sucesso[_ngcontent-%COMP%] {\n  background: #dcfce7;\n  color: #166534;\n}\n.badge.alerta[_ngcontent-%COMP%] {\n  background: #fef3c7;\n  color: #92400e;\n}\n.badge.critico[_ngcontent-%COMP%] {\n  background: #ffe4e6;\n  color: #9f1239;\n}\n.badge.padrao[_ngcontent-%COMP%] {\n  background: #f1f5f9;\n  color: #475569;\n}\n.gis-map-container[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 420px;\n  border-radius: 8px;\n  border: 1px solid #cbd5e1;\n  overflow: hidden;\n  z-index: 1;\n}\n/*# sourceMappingURL=gleba-detalhe.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AppGlebaDetalheComponent, [{
    type: Component,
    args: [{ selector: "app-gleba-detalhe", standalone: true, imports: [
      CommonModule,
      MatIconModule,
      MatButtonModule,
      MatProgressSpinnerModule
    ], template: `<div class="detalhe-container">\r
  @if (carregando()) {\r
    <div class="ia-loading-overlay">\r
      <mat-spinner diameter="40"></mat-spinner>\r
    </div>\r
  }\r
\r
  <!-- BARRA DE NAVEGA\xC7\xC3O E A\xC7\xD5ES -->\r
  <div class="top-bar">\r
    <button mat-button (click)="voltar()">\r
      <mat-icon>arrow_back</mat-icon>\r
      Voltar para Lista\r
    </button>\r
    @if (detalhe()) {\r
      <div class="actions">\r
        @if (detalhe()?.safra; as safra) { <strong>{{ detalhe()?.finalidade }} \xB7 {{ safra }}</strong> }\r
        @if (detalhe()?.motivo_emissao; as motivo) { <span role="status">{{ motivo }}</span> }\r
        <button mat-flat-button color="primary" [disabled]="!detalhe()?.pode_emitir || carregando()" (click)="emitirAtestado()">\r
          <mat-icon>verified</mat-icon>\r
          Emitir Atestado no Ledger\r
        </button>\r
      </div>\r
    }\r
  </div>\r
\r
  @if (detalhe(); as g) {\r
    <!-- CABE\xC7ALHO DA GLEBA -->\r
    <div class="header-card">\r
      <div class="title-section">\r
        <span class="badge" [ngClass]="obterClasseBadge(g.status_conformidade)">\r
          {{ g.status_conformidade }}\r
        </span>\r
        <h2>{{ g.codigo_gleba }}</h2>\r
        <p class="subtitle">\r
          Produtor: <strong>{{ g.produtor }}</strong> ({{ g.cpf_cnpj }}) | CAR: <span\r
          class="font-mono">{{ g.car_codigo }}</span>\r
        </p>\r
      </div>\r
      <div class="meta-grid">\r
        <div class="meta-item">\r
          <span class="label">Munic\xEDpio / UF</span>\r
          <span class="value">{{ g.municipio }} / {{ g.uf }}</span>\r
        </div>\r
        <div class="meta-item">\r
          <span class="label">\xC1rea Medida</span>\r
          <span class="value font-bold">{{ g.area_ha | number:'1.2-2':'pt-BR' }} ha</span>\r
        </div>\r
        <div class="meta-item">\r
          <span class="label">Cultura Declarada</span>\r
          <span class="value">{{ g.cultura_declarada || 'N\xE3o informada' }}</span>\r
        </div>\r
      </div>\r
    </div>\r
\r
    <!-- PAINEL DIVIDIDO: GIS E REGULAT\xD3RIO -->\r
    <div class="grid-layout">\r
      <!-- PAINEL ESQUERDO: MAPA GIS DE SOBREPOSI\xC7\xD5ES -->\r
      <div class="card map-card">\r
        <div class="card-header">\r
          <mat-icon>map</mat-icon>\r
          <h3>An\xE1lise Espacial de Per\xEDmetro</h3>\r
        </div>\r
        <div #mapaElement class="gis-map-container">\r
          \r
        </div>\r
    </div>\r
\r
    <!-- PAINEL DIREITO: VETORES DE CONFLITO E SENSORIAMENTO -->\r
    <div class="right-column">\r
      <!-- CARD CONFLITOS AMBIENTAIS -->\r
      <div class="card">\r
        <div class="card-header">\r
          <mat-icon>gavel</mat-icon>\r
          <h3>Sobreposi\xE7\xF5es e Restri\xE7\xF5es Sociobientais</h3>\r
        </div>\r
        <ul class="checklist">\r
          <li [class.danger]="g.conflito_prodes">\r
            <mat-icon>{{ g.conflito_prodes ? 'error' : 'check_circle' }}</mat-icon>\r
            <span>Desmatamento PRODES: <strong>{{ g.conflito_prodes ? 'DETECTADO' : 'Sem registros' }}</strong></span>\r
          </li>\r
          <li [class.danger]="g.conflito_socioambiental">\r
            <mat-icon>{{ g.conflito_socioambiental ? 'error' : 'check_circle' }}</mat-icon>\r
            <span>Embargos IBAMA / ICMBio: <strong>{{ g.conflito_socioambiental ? 'EMBARGADO' : 'Regular' }}</strong></span>\r
          </li>\r
          <li [class.danger]="g.terra_indigena">\r
            <mat-icon>{{ g.terra_indigena ? 'error' : 'check_circle' }}</mat-icon>\r
            <span>Terras Ind\xEDgenas (FUNAI): <strong>{{ g.terra_indigena ? 'SOBREPOSI\xC7\xC3O' : 'Livre' }}</strong></span>\r
          </li>\r
          <li [class.danger]="g.unidade_conservacao">\r
            <mat-icon>{{ g.unidade_conservacao ? 'error' : 'check_circle' }}</mat-icon>\r
            <span>Unidades de Conserva\xE7\xE3o: <strong>{{ g.unidade_conservacao ? 'SOBREPOSI\xC7\xC3O' : 'Livre' }}</strong></span>\r
          </li>\r
        </ul>\r
      </div>\r
\r
      <!-- CARD SENSORIAMENTO REMOTO & IA -->\r
      <div class="card">\r
        <div class="card-header">\r
          <mat-icon>psychology</mat-icon>\r
          <h3>M\xE9tricas Agrometeorol\xF3gicas & IA</h3>\r
        </div>\r
        <div class="metrics-grid">\r
          <div class="metric-box">\r
            <span class="m-label">NDVI M\xE9dio (30d)</span>\r
            <span class="m-value">{{ g.ndvi_medio | number:'1.2-2' }}</span>\r
          </div>\r
          <div class="metric-box">\r
            <span class="m-label">EVI M\xE9dio</span>\r
            <span class="m-value">{{ g.evi_medio | number:'1.2-2' }}</span>\r
          </div>\r
          <div class="metric-box" [class.warn]="g.veranico_dias > 10">\r
            <span class="m-label">Estiagem / Veranico</span>\r
            <span class="m-value">{{ g.veranico_dias }} dias</span>\r
          </div>\r
        </div>\r
      </div>\r
\r
      <!-- CARD AUDITORIA LEDGER -->\r
      <div class="card ledger-card">\r
        <div class="card-header">\r
          <mat-icon>lock</mat-icon>\r
          <h3>Rastreabilidade no Ledger</h3>\r
        </div>\r
        <div class="ledger-info">\r
          <p><strong>\xDAltima Auditoria:</strong> {{ g.data_ultima_auditoria | date:'dd/MM/yyyy HH:mm' }}</p>\r
          <p class="hash-text"><strong>Hash SHA-256:</strong>\r
            <code>{{ g.ultimo_hash_ledger || 'Pendente de valida\xE7\xE3o' }}</code></p>\r
        </div>\r
      </div>\r
    </div>\r
    </div>\r
  }\r
</div>\r
`, styles: ["/* src/app/pages/monitoramento/analista/components/glebas-list/gleba-detalhe/gleba-detalhe.scss */\n.detalhe-container {\n  position: relative;\n  padding: 1.5rem;\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.top-bar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.top-bar .actions {\n  display: flex;\n  gap: 0.75rem;\n}\n.header-card {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 1.5rem;\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);\n}\n.header-card .title-section h2 {\n  margin: 0.5rem 0 0.25rem 0;\n  font-size: 1.5rem;\n  color: #0f172a;\n}\n.header-card .title-section .subtitle {\n  margin: 0;\n  color: #64748b;\n  font-size: 0.875rem;\n}\n.header-card .meta-grid {\n  display: flex;\n  gap: 2rem;\n}\n.header-card .meta-grid .meta-item {\n  display: flex;\n  flex-direction: column;\n  text-align: right;\n}\n.header-card .meta-grid .meta-item .label {\n  font-size: 0.75rem;\n  color: #64748b;\n}\n.header-card .meta-grid .meta-item .value {\n  font-size: 0.95rem;\n  color: #1e293b;\n}\n.grid-layout {\n  display: grid;\n  grid-template-columns: 1fr 420px;\n  gap: 1.25rem;\n}\n.card {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 1.25rem;\n  margin-bottom: 1.25rem;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);\n}\n.card .card-header {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  margin-bottom: 1rem;\n}\n.card .card-header mat-icon {\n  color: #15803d;\n}\n.card .card-header h3 {\n  margin: 0;\n  font-size: 1rem;\n  color: #0f172a;\n}\n.gis-placeholder {\n  background: #f8fafc;\n  border: 2px dashed #cbd5e1;\n  border-radius: 8px;\n  min-height: 450px;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n  color: #64748b;\n}\n.gis-placeholder .map-icon {\n  font-size: 4rem;\n  width: 4rem;\n  height: 4rem;\n  margin-bottom: 1rem;\n  color: #94a3b8;\n}\n.gis-placeholder .subtext {\n  font-size: 0.75rem;\n  color: #94a3b8;\n}\n.checklist {\n  list-style: none;\n  padding: 0;\n  margin: 0;\n}\n.checklist li {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  padding: 0.625rem 0;\n  border-bottom: 1px solid #f1f5f9;\n  font-size: 0.875rem;\n  color: #166534;\n}\n.checklist li mat-icon {\n  color: #166534;\n}\n.checklist li.danger {\n  color: #9f1239;\n}\n.checklist li.danger mat-icon {\n  color: #e11d48;\n}\n.metrics-grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 0.75rem;\n}\n.metrics-grid .metric-box {\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  padding: 0.75rem;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n}\n.metrics-grid .metric-box .m-label {\n  font-size: 0.7rem;\n  color: #64748b;\n}\n.metrics-grid .metric-box .m-value {\n  font-size: 1.1rem;\n  font-weight: 700;\n  color: #0f172a;\n}\n.metrics-grid .metric-box.warn {\n  background: #fffbeb;\n  border-color: #fde68a;\n}\n.metrics-grid .metric-box.warn .m-value {\n  color: #b45309;\n}\n.ledger-card .ledger-info {\n  font-size: 0.85rem;\n  color: #334155;\n}\n.ledger-card .ledger-info .hash-text {\n  word-break: break-all;\n}\n.ledger-card .ledger-info .hash-text code {\n  background: #f1f5f9;\n  padding: 2px 6px;\n  border-radius: 4px;\n  font-family: monospace;\n}\n.badge {\n  display: inline-block;\n  padding: 3px 10px;\n  border-radius: 12px;\n  font-size: 0.75rem;\n  font-weight: 600;\n}\n.badge.sucesso {\n  background: #dcfce7;\n  color: #166534;\n}\n.badge.alerta {\n  background: #fef3c7;\n  color: #92400e;\n}\n.badge.critico {\n  background: #ffe4e6;\n  color: #9f1239;\n}\n.badge.padrao {\n  background: #f1f5f9;\n  color: #475569;\n}\n.gis-map-container {\n  width: 100%;\n  height: 420px;\n  border-radius: 8px;\n  border: 1px solid #cbd5e1;\n  overflow: hidden;\n  z-index: 1;\n}\n/*# sourceMappingURL=gleba-detalhe.css.map */\n"] }]
  }], null, { mapaElement: [{
    type: ViewChild,
    args: ["mapaElement"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AppGlebaDetalheComponent, { className: "AppGlebaDetalheComponent", filePath: "src/app/pages/monitoramento/analista/components/glebas-list/gleba-detalhe/gleba-detalhe.ts", lineNumber: 55 });
})();
export {
  AppGlebaDetalheComponent
};
//# sourceMappingURL=chunk-QL3UU26T.mjs.map
