import './polyfills.server.mjs';
import {
  RelatorioService
} from "./chunk-LWDSM7CM.mjs";
import {
  DashboardAnalistaService
} from "./chunk-KEBULVAN.mjs";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-UGNRRCAS.mjs";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
} from "./chunk-KP3D33X5.mjs";
import {
  MatIcon,
  MatIconModule
} from "./chunk-YTIJEWFR.mjs";
import {
  MatButtonModule
} from "./chunk-EZIPWNBP.mjs";
import "./chunk-X37ZZTG6.mjs";
import {
  CommonModule,
  DecimalPipe,
  NgClass
} from "./chunk-TNGPTFJL.mjs";
import {
  Component,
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
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind3,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-TNOAQXMK.mjs";
import "./chunk-ML5XS5HX.mjs";

// src/app/pages/contestacoes/analista/contestacao.relatorio.component/contestacao.relatorio.component.ts
var _forTrack0 = ($index, $item) => $item.tipo;
var _forTrack1 = ($index, $item) => $item.analista;
var _forTrack2 = ($index, $item) => $item.id_contestacao;
function ContestacaoRelatorioComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275element(1, "mat-spinner", 37);
    \u0275\u0275elementEnd();
  }
}
function ContestacaoRelatorioComponent_For_21_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 41);
    \u0275\u0275text(1, "Vigente");
    \u0275\u0275elementEnd();
  }
}
function ContestacaoRelatorioComponent_For_21_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 42);
    \u0275\u0275text(1, "Conclu\xEDda");
    \u0275\u0275elementEnd();
  }
}
function ContestacaoRelatorioComponent_For_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 38);
    \u0275\u0275listener("click", function ContestacaoRelatorioComponent_For_21_Template_button_click_0_listener() {
      const safra_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.selecionarSafra(safra_r2));
    });
    \u0275\u0275elementStart(1, "span", 39);
    \u0275\u0275text(2, "\u2666");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 40);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(5, ContestacaoRelatorioComponent_For_21_Conditional_5_Template, 2, 0, "span", 41)(6, ContestacaoRelatorioComponent_For_21_Conditional_6_Template, 2, 0, "span", 42);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const safra_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r2.safraSelecionada() === safra_r2);
    \u0275\u0275advance();
    \u0275\u0275classProp("vigente", ctx_r2.isSafraVigente(safra_r2));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(safra_r2);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isSafraVigente(safra_r2) ? 5 : 6);
  }
}
function ContestacaoRelatorioComponent_Conditional_54_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25)(1, "div", 43)(2, "span", 44);
    \u0275\u0275text(3, "\u23F3 SLA M\xE9dio");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 45);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 46);
    \u0275\u0275text(7, "An\xE1lise automatizada VMG");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 43)(9, "span", 44);
    \u0275\u0275text(10, "\u2696\uFE0F Deferimentos");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span", 45);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 46);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 43)(16, "span", 44);
    \u0275\u0275text(17, "\u{1F6D1} Indeferimentos");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span", 45);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "span", 47);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 43)(23, "span", 44);
    \u0275\u0275text(24, "\u{1F5FA}\uFE0F \xC1rea Contestada");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "span", 45);
    \u0275\u0275text(26);
    \u0275\u0275pipe(27, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "span", 48);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const kpis_r4 = ctx;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", kpis_r4.sla_medio_dias || 0, " Dias");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1("", kpis_r4.pct_deferimento || 0, "%");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", kpis_r4.total_deferidas, " Deferidas de ", kpis_r4.total_contestacoes);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", kpis_r4.pct_indeferimento || 0, "%");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", kpis_r4.total_indeferidas, " Recusadas");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind3(27, 8, kpis_r4.area_total_contestada_ha, "1.2-2", "pt-BR"), " ha");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", kpis_r4.total_pendentes, " Em an\xE1lise");
  }
}
function ContestacaoRelatorioComponent_For_62_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 30)(1, "div", 49)(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 50);
    \u0275\u0275element(7, "div", 51);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r5 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r5.tipo);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", item_r5.quantidade, " (", item_r5.percentual, "%)");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", item_r5.percentual, "%");
  }
}
function ContestacaoRelatorioComponent_ForEmpty_63_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 31);
    \u0275\u0275text(1, "Nenhuma tipologia mapeada nesta safra.");
    \u0275\u0275elementEnd();
  }
}
function ContestacaoRelatorioComponent_For_70_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 30)(1, "div", 49)(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 50);
    \u0275\u0275element(7, "div", 52);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const analista_r6 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(analista_r6.analista);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", analista_r6.julgados, " Julgados");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", analista_r6.julgados / 20 * 100, "%");
  }
}
function ContestacaoRelatorioComponent_ForEmpty_71_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 31);
    \u0275\u0275text(1, "Nenhum atendimento registrado por analista.");
    \u0275\u0275elementEnd();
  }
}
function ContestacaoRelatorioComponent_For_96_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 59);
  }
}
function ContestacaoRelatorioComponent_For_96_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon");
    \u0275\u0275text(1, "description");
    \u0275\u0275elementEnd();
    \u0275\u0275text(2, " Laudo PDF ");
  }
}
function ContestacaoRelatorioComponent_For_96_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td", 53);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 54);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 55);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td", 56);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td", 56);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td")(14, "span", 57);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "td", 36)(17, "button", 58);
    \u0275\u0275listener("click", function ContestacaoRelatorioComponent_For_96_Template_button_click_17_listener() {
      const item_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.baixarPdfLaudo(item_r8.id_contestacao));
    });
    \u0275\u0275conditionalCreate(18, ContestacaoRelatorioComponent_For_96_Conditional_18_Template, 1, 0, "mat-spinner", 59)(19, ContestacaoRelatorioComponent_For_96_Conditional_19_Template, 3, 0);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const item_r8 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r8.protocolo);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r8.codigo_car);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r8.produtor);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind3(9, 9, item_r8.area_demarcada_ha, "1.2-2", "pt-BR"), " ha");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind3(12, 13, item_r8.area_detectada_ha, "1.2-2", "pt-BR"), " ha");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", item_r8.status.toLowerCase());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r8.status, " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r2.exportandoPdfId() === item_r8.id_contestacao);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.exportandoPdfId() === item_r8.id_contestacao ? 18 : 19);
  }
}
function ContestacaoRelatorioComponent_ForEmpty_97_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 60);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Nenhum laudo ou contesta\xE7\xE3o localizada na safra ", ctx_r2.safraSelecionada(), ".");
  }
}
var ContestacaoRelatorioComponent = class _ContestacaoRelatorioComponent {
  relatorioService = inject(RelatorioService);
  dashboardAnalistaService = inject(DashboardAnalistaService);
  carregando = signal(false, ...ngDevMode ? [{ debugName: "carregando" }] : []);
  exportandoPdfId = signal(null, ...ngDevMode ? [{ debugName: "exportandoPdfId" }] : []);
  dadosDashboard = signal(null, ...ngDevMode ? [{ debugName: "dadosDashboard" }] : []);
  // Safras Dinâmicas do Banco de Dados
  listaSafras = signal([], ...ngDevMode ? [{ debugName: "listaSafras" }] : []);
  safraVigenteSistema = signal("2026/2027", ...ngDevMode ? [{ debugName: "safraVigenteSistema" }] : []);
  safraSelecionada = signal("2026/2027", ...ngDevMode ? [{ debugName: "safraSelecionada" }] : []);
  // Filtros Reativos Secundários
  statusSelecionado = signal("", ...ngDevMode ? [{ debugName: "statusSelecionado" }] : []);
  buscaCar = signal("", ...ngDevMode ? [{ debugName: "buscaCar" }] : []);
  dataInicio = signal("", ...ngDevMode ? [{ debugName: "dataInicio" }] : []);
  dataFim = signal("", ...ngDevMode ? [{ debugName: "dataFim" }] : []);
  ngOnInit() {
    this.carregarSafrasDinamicas();
  }
  /**
   * 🟢 Busca todas as safras cadastradas no backend via DashboardAnalistaService
   */
  carregarSafrasDinamicas() {
    this.dashboardAnalistaService.obterSafrasDisponiveis().subscribe({
      next: (safras) => {
        if (safras && safras.length > 0) {
          this.listaSafras.set(safras);
          this.safraVigenteSistema.set(safras[0]);
          this.safraSelecionada.set(safras[0]);
        }
        this.carregarRelatorio();
      },
      error: (err) => {
        console.error("Erro ao carregar safras din\xE2micas no relat\xF3rio:", err);
        this.listaSafras.set(["2026/2027", "2025/2026", "2024/2025"]);
        this.carregarRelatorio();
      }
    });
  }
  selecionarSafra(safra) {
    if (this.safraSelecionada() !== safra) {
      this.safraSelecionada.set(safra);
      this.carregarRelatorio();
    }
  }
  isSafraVigente(safra) {
    return safra === this.safraVigenteSistema();
  }
  carregarRelatorio() {
    this.carregando.set(true);
    const filtros = {
      safra: this.safraSelecionada(),
      status: this.statusSelecionado() || void 0,
      codigo_car: this.buscaCar().trim() || void 0,
      data_inicio: this.dataInicio() || void 0,
      data_fim: this.dataFim() || void 0
    };
    this.relatorioService.obterDashboardAnalista(filtros).subscribe({
      next: (dados) => {
        this.dadosDashboard.set(dados);
        this.carregando.set(false);
      },
      error: (err) => {
        console.error("Erro ao carregar dados do relat\xF3rio:", err);
        this.carregando.set(false);
      }
    });
  }
  limparFiltros() {
    if (this.listaSafras().length > 0) {
      this.safraSelecionada.set(this.listaSafras()[0]);
    }
    this.statusSelecionado.set("");
    this.buscaCar.set("");
    this.dataInicio.set("");
    this.dataFim.set("");
    this.carregarRelatorio();
  }
  baixarPdfLaudo(idContestacao) {
    this.exportandoPdfId.set(idContestacao);
    this.relatorioService.exportarContestacaoPdf(idContestacao).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `Laudo_Contestacao_AgroProds_${idContestacao}.pdf`;
        a.click();
        window.URL.revokeObjectURL(url);
        this.exportandoPdfId.set(null);
      },
      error: (err) => {
        console.error("Erro ao baixar PDF da contesta\xE7\xE3o:", err);
        this.exportandoPdfId.set(null);
      }
    });
  }
  static \u0275fac = function ContestacaoRelatorioComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ContestacaoRelatorioComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ContestacaoRelatorioComponent, selectors: [["app-contestacao-relatorio"]], decls: 98, vars: 10, consts: [[1, "dashboard-card", "relatorios-main-card"], [1, "ia-loading-overlay"], [1, "card-header"], [1, "header-title-container"], [1, "card-title-custom"], [1, "title-icon"], [1, "subtext"], [1, "btn-refresh", 3, "click"], [1, "safras-pills-container"], [1, "safras-label"], [1, "pills-wrapper"], ["type", "button", 1, "safra-pill-btn", 3, "active"], [1, "filtros-container"], [1, "filtro-item"], [3, "ngModelChange", "ngModel"], ["value", ""], ["value", "PENDENTE"], ["value", "DEFERIDO"], ["value", "INDEFERIDO"], [1, "filtro-item", "search-item"], ["type", "text", "placeholder", "Buscar CAR...", 3, "ngModelChange", "keyup.enter", "ngModel"], ["type", "date", 3, "ngModelChange", "ngModel"], [1, "filtro-acoes"], [1, "btn-aplicar", 3, "click"], [1, "btn-limpar", 3, "click"], [1, "kpi-grid"], [1, "charts-grid"], [1, "chart-card"], [1, "chart-header"], [1, "chart-body"], [1, "progress-row"], [1, "no-data"], [1, "table-section"], [1, "table-header-title"], [1, "table-responsive-wrapper"], [1, "dashboard-table"], [1, "text-center"], ["diameter", "40"], ["type", "button", 1, "safra-pill-btn", 3, "click"], [1, "dot-status"], [1, "safra-texto"], [1, "badge-vigente"], [1, "badge-concluida"], [1, "kpi-card"], [1, "kpi-label"], [1, "kpi-value"], [1, "kpi-sub", "green"], [1, "kpi-sub", "red"], [1, "kpi-sub", "yellow"], [1, "progress-info"], [1, "progress-bar-bg"], [1, "progress-bar-fill"], [1, "progress-bar-fill", "green-fill"], [1, "td-protocolo"], [1, "td-car", "font-mono"], [1, "td-produtor"], [1, "td-area"], [1, "status-badge", 3, "ngClass"], ["type", "button", 1, "btn-laudo", 3, "click", "disabled"], ["diameter", "16"], ["colspan", "7", 1, "empty-row"]], template: function ContestacaoRelatorioComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275conditionalCreate(1, ContestacaoRelatorioComponent_Conditional_1_Template, 2, 0, "div", 1);
      \u0275\u0275elementStart(2, "div", 2)(3, "div", 3)(4, "h3", 4)(5, "mat-icon", 5);
      \u0275\u0275text(6, "analytics");
      \u0275\u0275elementEnd();
      \u0275\u0275text(7, " Painel de Relat\xF3rios & Auditoria de Contesta\xE7\xF5es ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "span", 6);
      \u0275\u0275text(9, "Vis\xE3o anal\xEDtica, SLA de atendimento, conformidade ambiental e emiss\xE3o de laudos oficiais");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(10, "button", 7);
      \u0275\u0275listener("click", function ContestacaoRelatorioComponent_Template_button_click_10_listener() {
        return ctx.carregarRelatorio();
      });
      \u0275\u0275elementStart(11, "mat-icon");
      \u0275\u0275text(12, "refresh");
      \u0275\u0275elementEnd();
      \u0275\u0275text(13, " Atualizar M\xE9tricas ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(14, "div", 8)(15, "span", 9)(16, "mat-icon");
      \u0275\u0275text(17, "grain");
      \u0275\u0275elementEnd();
      \u0275\u0275text(18, " Safra Analisada:");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "div", 10);
      \u0275\u0275repeaterCreate(20, ContestacaoRelatorioComponent_For_21_Template, 7, 6, "button", 11, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(22, "div", 12)(23, "div", 13)(24, "label");
      \u0275\u0275text(25, "Status Decis\xE3o");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "select", 14);
      \u0275\u0275listener("ngModelChange", function ContestacaoRelatorioComponent_Template_select_ngModelChange_26_listener($event) {
        ctx.statusSelecionado.set($event);
        return ctx.carregarRelatorio();
      });
      \u0275\u0275elementStart(27, "option", 15);
      \u0275\u0275text(28, "Todos");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "option", 16);
      \u0275\u0275text(30, "Pendente");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(31, "option", 17);
      \u0275\u0275text(32, "Deferido");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(33, "option", 18);
      \u0275\u0275text(34, "Indeferido");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(35, "div", 19)(36, "label");
      \u0275\u0275text(37, "C\xF3digo CAR / Im\xF3vel");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(38, "input", 20);
      \u0275\u0275listener("ngModelChange", function ContestacaoRelatorioComponent_Template_input_ngModelChange_38_listener($event) {
        return ctx.buscaCar.set($event);
      })("keyup.enter", function ContestacaoRelatorioComponent_Template_input_keyup_enter_38_listener() {
        return ctx.carregarRelatorio();
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(39, "div", 13)(40, "label");
      \u0275\u0275text(41, "Data In\xEDcio");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(42, "input", 21);
      \u0275\u0275listener("ngModelChange", function ContestacaoRelatorioComponent_Template_input_ngModelChange_42_listener($event) {
        return ctx.dataInicio.set($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(43, "div", 13)(44, "label");
      \u0275\u0275text(45, "Data Fim");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(46, "input", 21);
      \u0275\u0275listener("ngModelChange", function ContestacaoRelatorioComponent_Template_input_ngModelChange_46_listener($event) {
        return ctx.dataFim.set($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(47, "div", 22)(48, "button", 23);
      \u0275\u0275listener("click", function ContestacaoRelatorioComponent_Template_button_click_48_listener() {
        return ctx.carregarRelatorio();
      });
      \u0275\u0275elementStart(49, "mat-icon");
      \u0275\u0275text(50, "search");
      \u0275\u0275elementEnd();
      \u0275\u0275text(51, " Filtrar ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(52, "button", 24);
      \u0275\u0275listener("click", function ContestacaoRelatorioComponent_Template_button_click_52_listener() {
        return ctx.limparFiltros();
      });
      \u0275\u0275text(53, "Limpar");
      \u0275\u0275elementEnd()()();
      \u0275\u0275conditionalCreate(54, ContestacaoRelatorioComponent_Conditional_54_Template, 30, 12, "div", 25);
      \u0275\u0275elementStart(55, "div", 26)(56, "div", 27)(57, "div", 28)(58, "h4");
      \u0275\u0275text(59);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(60, "div", 29);
      \u0275\u0275repeaterCreate(61, ContestacaoRelatorioComponent_For_62_Template, 8, 5, "div", 30, _forTrack0, false, ContestacaoRelatorioComponent_ForEmpty_63_Template, 2, 0, "p", 31);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(64, "div", 27)(65, "div", 28)(66, "h4");
      \u0275\u0275text(67, "\u23F1\uFE0F Hist\xF3rico de Atendimento por Analista");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(68, "div", 29);
      \u0275\u0275repeaterCreate(69, ContestacaoRelatorioComponent_For_70_Template, 8, 4, "div", 30, _forTrack1, false, ContestacaoRelatorioComponent_ForEmpty_71_Template, 2, 0, "p", 31);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(72, "div", 32)(73, "div", 33)(74, "h4");
      \u0275\u0275text(75, "\u{1F4CB} Listagem de Laudos e Contesta\xE7\xF5es Processadas");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(76, "div", 34)(77, "table", 35)(78, "thead")(79, "tr")(80, "th");
      \u0275\u0275text(81, "Protocolo");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(82, "th");
      \u0275\u0275text(83, "C\xF3digo CAR");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(84, "th");
      \u0275\u0275text(85, "Produtor / Alvo");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(86, "th");
      \u0275\u0275text(87, "\xC1rea Demarcada");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(88, "th");
      \u0275\u0275text(89, "\xC1rea Detectada");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(90, "th");
      \u0275\u0275text(91, "Status Decis\xE3o");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(92, "th", 36);
      \u0275\u0275text(93, "A\xE7\xF5es");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(94, "tbody");
      \u0275\u0275repeaterCreate(95, ContestacaoRelatorioComponent_For_96_Template, 20, 17, "tr", null, _forTrack2, false, ContestacaoRelatorioComponent_ForEmpty_97_Template, 3, 1, "tr");
      \u0275\u0275elementEnd()()()()();
    }
    if (rf & 2) {
      let tmp_6_0;
      let tmp_8_0;
      let tmp_9_0;
      let tmp_10_0;
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.carregando() ? 1 : -1);
      \u0275\u0275advance(19);
      \u0275\u0275repeater(ctx.listaSafras());
      \u0275\u0275advance(6);
      \u0275\u0275property("ngModel", ctx.statusSelecionado());
      \u0275\u0275advance(12);
      \u0275\u0275property("ngModel", ctx.buscaCar());
      \u0275\u0275advance(4);
      \u0275\u0275property("ngModel", ctx.dataInicio());
      \u0275\u0275advance(4);
      \u0275\u0275property("ngModel", ctx.dataFim());
      \u0275\u0275advance(8);
      \u0275\u0275conditional((tmp_6_0 = (tmp_6_0 = ctx.dadosDashboard()) == null ? null : tmp_6_0.kpis) ? 54 : -1, tmp_6_0);
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate1("\u{1F4CC} Tipologia de Conflitos Ambientais (Safra ", ctx.safraSelecionada(), ")");
      \u0275\u0275advance(2);
      \u0275\u0275repeater((tmp_8_0 = ctx.dadosDashboard()) == null ? null : tmp_8_0.tipologia_conflitos);
      \u0275\u0275advance(8);
      \u0275\u0275repeater((tmp_9_0 = ctx.dadosDashboard()) == null ? null : tmp_9_0.produtividade_analistas);
      \u0275\u0275advance(26);
      \u0275\u0275repeater((tmp_10_0 = ctx.dadosDashboard()) == null ? null : tmp_10_0.listagem);
    }
  }, dependencies: [
    CommonModule,
    NgClass,
    FormsModule,
    NgSelectOption,
    \u0275NgSelectMultipleOption,
    DefaultValueAccessor,
    SelectControlValueAccessor,
    NgControlStatus,
    NgModel,
    MatButtonModule,
    MatIconModule,
    MatIcon,
    MatProgressSpinnerModule,
    MatProgressSpinner,
    DecimalPipe
  ], styles: ['@charset "UTF-8";\n\n\n\n.relatorios-main-card[_ngcontent-%COMP%] {\n  position: relative !important;\n  background: #112217 !important;\n  border: 1px solid #1e3827 !important;\n  border-radius: 12px !important;\n  padding: 24px !important;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3) !important;\n  color: #e2e8f0 !important;\n}\n.relatorios-main-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%] {\n  display: flex !important;\n  justify-content: space-between !important;\n  align-items: center !important;\n  margin-bottom: 20px !important;\n}\n.relatorios-main-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .header-title-container[_ngcontent-%COMP%]   .card-title-custom[_ngcontent-%COMP%] {\n  font-size: 1.25rem !important;\n  font-weight: 800 !important;\n  color: #ffffff !important;\n  display: flex !important;\n  align-items: center !important;\n  gap: 8px !important;\n  margin: 0 !important;\n}\n.relatorios-main-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .header-title-container[_ngcontent-%COMP%]   .card-title-custom[_ngcontent-%COMP%]   .title-icon[_ngcontent-%COMP%] {\n  color: #4ade80 !important;\n}\n.relatorios-main-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .header-title-container[_ngcontent-%COMP%]   .subtext[_ngcontent-%COMP%] {\n  font-size: 0.82rem !important;\n  color: #94a3b8 !important;\n  margin-top: 4px !important;\n}\n.relatorios-main-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .btn-refresh[_ngcontent-%COMP%] {\n  background-color: #0b1a10 !important;\n  border: 1px solid #1e3827 !important;\n  color: #86efac !important;\n  padding: 8px 14px !important;\n  border-radius: 6px !important;\n  cursor: pointer !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  gap: 6px !important;\n  font-size: 0.82rem !important;\n  font-weight: 700 !important;\n}\n.relatorios-main-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .btn-refresh[_ngcontent-%COMP%]:hover {\n  background-color: #162c1e !important;\n  border-color: #4ade80 !important;\n  color: #ffffff !important;\n}\n.filtros-container[_ngcontent-%COMP%] {\n  background: #0b1a10 !important;\n  border: 1px solid #1e3827 !important;\n  border-radius: 8px !important;\n  padding: 14px 18px !important;\n  display: flex !important;\n  align-items: flex-end !important;\n  gap: 14px !important;\n  margin-bottom: 20px !important;\n  flex-wrap: wrap !important;\n}\n.filtros-container[_ngcontent-%COMP%]   .filtro-item[_ngcontent-%COMP%] {\n  display: flex !important;\n  flex-direction: column !important;\n  gap: 4px !important;\n}\n.filtros-container[_ngcontent-%COMP%]   .filtro-item[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 0.75rem !important;\n  font-weight: 700 !important;\n  color: #94a3b8 !important;\n  text-transform: uppercase !important;\n}\n.filtros-container[_ngcontent-%COMP%]   .filtro-item[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], \n.filtros-container[_ngcontent-%COMP%]   .filtro-item[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  background: #112217 !important;\n  border: 1px solid #1e3827 !important;\n  border-radius: 6px !important;\n  color: #ffffff !important;\n  padding: 8px 12px !important;\n  font-size: 0.85rem !important;\n  outline: none !important;\n}\n.filtros-container[_ngcontent-%COMP%]   .filtro-item[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus, \n.filtros-container[_ngcontent-%COMP%]   .filtro-item[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus {\n  border-color: #4ade80 !important;\n}\n.filtros-container[_ngcontent-%COMP%]   .search-item[_ngcontent-%COMP%] {\n  flex: 1 !important;\n  min-width: 200px !important;\n}\n.filtros-container[_ngcontent-%COMP%]   .filtro-acoes[_ngcontent-%COMP%] {\n  display: flex !important;\n  gap: 8px !important;\n}\n.filtros-container[_ngcontent-%COMP%]   .filtro-acoes[_ngcontent-%COMP%]   .btn-aplicar[_ngcontent-%COMP%] {\n  background: #166534 !important;\n  border: 1px solid #15803d !important;\n  color: #ffffff !important;\n  padding: 8px 16px !important;\n  border-radius: 6px !important;\n  font-weight: 700 !important;\n  cursor: pointer !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  gap: 4px !important;\n}\n.filtros-container[_ngcontent-%COMP%]   .filtro-acoes[_ngcontent-%COMP%]   .btn-aplicar[_ngcontent-%COMP%]:hover {\n  background: #22c55e !important;\n}\n.filtros-container[_ngcontent-%COMP%]   .filtro-acoes[_ngcontent-%COMP%]   .btn-limpar[_ngcontent-%COMP%] {\n  background: transparent !important;\n  border: 1px solid rgba(255, 255, 255, 0.2) !important;\n  color: #94a3b8 !important;\n  padding: 8px 12px !important;\n  border-radius: 6px !important;\n  cursor: pointer !important;\n}\n.filtros-container[_ngcontent-%COMP%]   .filtro-acoes[_ngcontent-%COMP%]   .btn-limpar[_ngcontent-%COMP%]:hover {\n  color: #ffffff !important;\n}\n.kpi-grid[_ngcontent-%COMP%] {\n  display: grid !important;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)) !important;\n  gap: 16px !important;\n  margin-bottom: 24px !important;\n}\n.kpi-grid[_ngcontent-%COMP%]   .kpi-card[_ngcontent-%COMP%] {\n  background: #0b1a10 !important;\n  border: 1px solid #1e3827 !important;\n  border-radius: 10px !important;\n  padding: 16px !important;\n  display: flex !important;\n  flex-direction: column !important;\n}\n.kpi-grid[_ngcontent-%COMP%]   .kpi-card[_ngcontent-%COMP%]   .kpi-label[_ngcontent-%COMP%] {\n  font-size: 0.8rem !important;\n  font-weight: 700 !important;\n  color: #cbd5e1 !important;\n}\n.kpi-grid[_ngcontent-%COMP%]   .kpi-card[_ngcontent-%COMP%]   .kpi-value[_ngcontent-%COMP%] {\n  font-size: 1.6rem !important;\n  font-weight: 800 !important;\n  color: #ffffff !important;\n  margin: 8px 0 4px 0 !important;\n  font-family: "JetBrains Mono", monospace !important;\n}\n.kpi-grid[_ngcontent-%COMP%]   .kpi-card[_ngcontent-%COMP%]   .kpi-sub[_ngcontent-%COMP%] {\n  font-size: 0.75rem !important;\n}\n.kpi-grid[_ngcontent-%COMP%]   .kpi-card[_ngcontent-%COMP%]   .kpi-sub.green[_ngcontent-%COMP%] {\n  color: #4ade80 !important;\n}\n.kpi-grid[_ngcontent-%COMP%]   .kpi-card[_ngcontent-%COMP%]   .kpi-sub.red[_ngcontent-%COMP%] {\n  color: #f87171 !important;\n}\n.kpi-grid[_ngcontent-%COMP%]   .kpi-card[_ngcontent-%COMP%]   .kpi-sub.yellow[_ngcontent-%COMP%] {\n  color: #fde047 !important;\n}\n.charts-grid[_ngcontent-%COMP%] {\n  display: grid !important;\n  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr)) !important;\n  gap: 20px !important;\n  margin-bottom: 24px !important;\n}\n.charts-grid[_ngcontent-%COMP%]   .chart-card[_ngcontent-%COMP%] {\n  background: #0b1a10 !important;\n  border: 1px solid #1e3827 !important;\n  border-radius: 10px !important;\n  padding: 18px !important;\n}\n.charts-grid[_ngcontent-%COMP%]   .chart-card[_ngcontent-%COMP%]   .chart-header[_ngcontent-%COMP%] {\n  border-bottom: 1px solid #1e3827 !important;\n  padding-bottom: 10px !important;\n  margin-bottom: 14px !important;\n}\n.charts-grid[_ngcontent-%COMP%]   .chart-card[_ngcontent-%COMP%]   .chart-header[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0 !important;\n  font-size: 0.95rem !important;\n  color: #86efac !important;\n  font-weight: 700 !important;\n}\n.charts-grid[_ngcontent-%COMP%]   .chart-card[_ngcontent-%COMP%]   .progress-row[_ngcontent-%COMP%] {\n  margin-bottom: 12px !important;\n}\n.charts-grid[_ngcontent-%COMP%]   .chart-card[_ngcontent-%COMP%]   .progress-row[_ngcontent-%COMP%]   .progress-info[_ngcontent-%COMP%] {\n  display: flex !important;\n  justify-content: space-between !important;\n  font-size: 0.82rem !important;\n  margin-bottom: 4px !important;\n  color: #cbd5e1 !important;\n}\n.charts-grid[_ngcontent-%COMP%]   .chart-card[_ngcontent-%COMP%]   .progress-row[_ngcontent-%COMP%]   .progress-bar-bg[_ngcontent-%COMP%] {\n  background: #112217 !important;\n  border-radius: 4px !important;\n  height: 8px !important;\n  overflow: hidden !important;\n}\n.charts-grid[_ngcontent-%COMP%]   .chart-card[_ngcontent-%COMP%]   .progress-row[_ngcontent-%COMP%]   .progress-bar-bg[_ngcontent-%COMP%]   .progress-bar-fill[_ngcontent-%COMP%] {\n  background: #3b82f6 !important;\n  height: 100% !important;\n  border-radius: 4px !important;\n}\n.charts-grid[_ngcontent-%COMP%]   .chart-card[_ngcontent-%COMP%]   .progress-row[_ngcontent-%COMP%]   .progress-bar-bg[_ngcontent-%COMP%]   .progress-bar-fill.green-fill[_ngcontent-%COMP%] {\n  background: #22c55e !important;\n}\n.table-section[_ngcontent-%COMP%] {\n  background: #0b1a10 !important;\n  border: 1px solid #1e3827 !important;\n  border-radius: 10px !important;\n  padding: 18px !important;\n}\n.table-section[_ngcontent-%COMP%]   .table-header-title[_ngcontent-%COMP%] {\n  margin-bottom: 14px !important;\n}\n.table-section[_ngcontent-%COMP%]   .table-header-title[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0 !important;\n  color: #86efac !important;\n  font-size: 0.95rem !important;\n  font-weight: 700 !important;\n}\n.table-section[_ngcontent-%COMP%]   .dashboard-table[_ngcontent-%COMP%] {\n  width: 100% !important;\n  border-collapse: collapse !important;\n  font-size: 0.85rem !important;\n}\n.table-section[_ngcontent-%COMP%]   .dashboard-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background: #112217 !important;\n  color: #86efac !important;\n  padding: 12px 14px !important;\n  text-transform: uppercase !important;\n  font-size: 0.72rem !important;\n  font-weight: 800 !important;\n  border-bottom: 2px solid #1e3827 !important;\n}\n.table-section[_ngcontent-%COMP%]   .dashboard-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 12px 14px !important;\n  border-bottom: 1px solid #183321 !important;\n  color: #e2e8f0 !important;\n}\n.table-section[_ngcontent-%COMP%]   .dashboard-table[_ngcontent-%COMP%]   .td-protocolo[_ngcontent-%COMP%] {\n  font-family: "JetBrains Mono", monospace !important;\n  font-weight: 700 !important;\n  color: #ffffff !important;\n}\n.table-section[_ngcontent-%COMP%]   .dashboard-table[_ngcontent-%COMP%]   .status-badge[_ngcontent-%COMP%] {\n  padding: 3px 8px !important;\n  border-radius: 4px !important;\n  font-size: 0.72rem !important;\n  font-weight: 800 !important;\n  text-transform: uppercase !important;\n}\n.table-section[_ngcontent-%COMP%]   .dashboard-table[_ngcontent-%COMP%]   .status-badge.deferido[_ngcontent-%COMP%] {\n  background: rgba(74, 222, 128, 0.2) !important;\n  color: #4ade80 !important;\n}\n.table-section[_ngcontent-%COMP%]   .dashboard-table[_ngcontent-%COMP%]   .status-badge.indeferido[_ngcontent-%COMP%] {\n  background: rgba(248, 113, 113, 0.2) !important;\n  color: #f87171 !important;\n}\n.table-section[_ngcontent-%COMP%]   .dashboard-table[_ngcontent-%COMP%]   .status-badge.pendente[_ngcontent-%COMP%] {\n  background: rgba(253, 224, 71, 0.2) !important;\n  color: #fde047 !important;\n}\n.table-section[_ngcontent-%COMP%]   .dashboard-table[_ngcontent-%COMP%]   .btn-laudo[_ngcontent-%COMP%] {\n  background: #112217 !important;\n  border: 1px solid #1e3827 !important;\n  color: #86efac !important;\n  padding: 6px 12px !important;\n  border-radius: 6px !important;\n  font-size: 0.78rem !important;\n  font-weight: 700 !important;\n  cursor: pointer !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  gap: 4px !important;\n}\n.table-section[_ngcontent-%COMP%]   .dashboard-table[_ngcontent-%COMP%]   .btn-laudo[_ngcontent-%COMP%]:hover:not(:disabled) {\n  border-color: #4ade80 !important;\n  color: #ffffff !important;\n  background: #162c1e !important;\n}\n.ia-loading-overlay[_ngcontent-%COMP%] {\n  position: absolute !important;\n  inset: 0 !important;\n  background: rgba(17, 34, 23, 0.85) !important;\n  -webkit-backdrop-filter: blur(2px) !important;\n  backdrop-filter: blur(2px) !important;\n  display: flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  z-index: 10 !important;\n  border-radius: 12px !important;\n}\n.safras-pills-container[_ngcontent-%COMP%] {\n  display: flex !important;\n  align-items: center !important;\n  gap: 12px !important;\n  margin-bottom: 20px !important;\n  background: #0b1a10 !important;\n  border: 1px solid #1e3827 !important;\n  border-radius: 10px !important;\n  padding: 12px 16px !important;\n  overflow-x: auto !important;\n}\n.safras-pills-container[_ngcontent-%COMP%]   .safras-label[_ngcontent-%COMP%] {\n  display: flex !important;\n  align-items: center !important;\n  gap: 6px !important;\n  font-size: 0.82rem !important;\n  font-weight: 800 !important;\n  color: #86efac !important;\n  text-transform: uppercase !important;\n  white-space: nowrap !important;\n}\n.safras-pills-container[_ngcontent-%COMP%]   .safras-label[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px !important;\n  width: 18px !important;\n  height: 18px !important;\n}\n.safras-pills-container[_ngcontent-%COMP%]   .pills-wrapper[_ngcontent-%COMP%] {\n  display: flex !important;\n  align-items: center !important;\n  gap: 10px !important;\n}\n.safras-pills-container[_ngcontent-%COMP%]   .pills-wrapper[_ngcontent-%COMP%]   .safra-pill-btn[_ngcontent-%COMP%] {\n  background: #112217 !important;\n  border: 1px solid #1e3827 !important;\n  border-radius: 8px !important;\n  padding: 8px 14px !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  gap: 8px !important;\n  cursor: pointer !important;\n  transition: all 0.2s ease-in-out !important;\n}\n.safras-pills-container[_ngcontent-%COMP%]   .pills-wrapper[_ngcontent-%COMP%]   .safra-pill-btn[_ngcontent-%COMP%]   .dot-status[_ngcontent-%COMP%] {\n  font-size: 10px !important;\n  color: #f97316 !important;\n}\n.safras-pills-container[_ngcontent-%COMP%]   .pills-wrapper[_ngcontent-%COMP%]   .safra-pill-btn[_ngcontent-%COMP%]   .dot-status.vigente[_ngcontent-%COMP%] {\n  color: #4ade80 !important;\n}\n.safras-pills-container[_ngcontent-%COMP%]   .pills-wrapper[_ngcontent-%COMP%]   .safra-pill-btn[_ngcontent-%COMP%]   .safra-texto[_ngcontent-%COMP%] {\n  font-size: 0.88rem !important;\n  font-weight: 800 !important;\n  color: #e2e8f0 !important;\n}\n.safras-pills-container[_ngcontent-%COMP%]   .pills-wrapper[_ngcontent-%COMP%]   .safra-pill-btn[_ngcontent-%COMP%]   .badge-vigente[_ngcontent-%COMP%] {\n  background: rgba(74, 222, 128, 0.2) !important;\n  color: #4ade80 !important;\n  border: 1px solid rgba(74, 222, 128, 0.4) !important;\n  padding: 2px 8px !important;\n  border-radius: 4px !important;\n  font-size: 0.68rem !important;\n  font-weight: 800 !important;\n  text-transform: uppercase !important;\n}\n.safras-pills-container[_ngcontent-%COMP%]   .pills-wrapper[_ngcontent-%COMP%]   .safra-pill-btn[_ngcontent-%COMP%]   .badge-concluida[_ngcontent-%COMP%] {\n  background: rgba(148, 163, 184, 0.15) !important;\n  color: #cbd5e1 !important;\n  border: 1px solid rgba(148, 163, 184, 0.3) !important;\n  padding: 2px 8px !important;\n  border-radius: 4px !important;\n  font-size: 0.68rem !important;\n  font-weight: 700 !important;\n  text-transform: uppercase !important;\n}\n.safras-pills-container[_ngcontent-%COMP%]   .pills-wrapper[_ngcontent-%COMP%]   .safra-pill-btn[_ngcontent-%COMP%]:hover {\n  border-color: #4ade80 !important;\n  background: #162c1e !important;\n}\n.safras-pills-container[_ngcontent-%COMP%]   .pills-wrapper[_ngcontent-%COMP%]   .safra-pill-btn.active[_ngcontent-%COMP%] {\n  background: #0f2e1d !important;\n  border-color: #4ade80 !important;\n  box-shadow: 0 0 0 1px #4ade80 !important;\n}\n.safras-pills-container[_ngcontent-%COMP%]   .pills-wrapper[_ngcontent-%COMP%]   .safra-pill-btn.active[_ngcontent-%COMP%]   .safra-texto[_ngcontent-%COMP%] {\n  color: #ffffff !important;\n}\n/*# sourceMappingURL=contestacao.relatorio.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ContestacaoRelatorioComponent, [{
    type: Component,
    args: [{ selector: "app-contestacao-relatorio", standalone: true, imports: [
      CommonModule,
      FormsModule,
      MatButtonModule,
      MatIconModule,
      MatProgressSpinnerModule
    ], template: `<div class="dashboard-card relatorios-main-card">\r
  @if (carregando()) {\r
    <div class="ia-loading-overlay">\r
      <mat-spinner diameter="40"></mat-spinner>\r
    </div>\r
  }\r
\r
  <!-- \u{1F3F7}\uFE0F HEADER DA TELA -->\r
  <div class="card-header">\r
    <div class="header-title-container">\r
      <h3 class="card-title-custom">\r
        <mat-icon class="title-icon">analytics</mat-icon> Painel de Relat\xF3rios & Auditoria de Contesta\xE7\xF5es\r
      </h3>\r
      <span class="subtext">Vis\xE3o anal\xEDtica, SLA de atendimento, conformidade ambiental e emiss\xE3o de laudos oficiais</span>\r
    </div>\r
    <button class="btn-refresh" (click)="carregarRelatorio()">\r
      <mat-icon>refresh</mat-icon> Atualizar M\xE9tricas\r
    </button>\r
  </div>\r
\r
  <!-- \u{1F33E} P\xCDLULAS DE SAFRAS DIN\xC2MICAS DO BANCO DE DADOS -->\r
  <div class="safras-pills-container">\r
    <span class="safras-label"><mat-icon>grain</mat-icon> Safra Analisada:</span>\r
    <div class="pills-wrapper">\r
      @for (safra of listaSafras(); track safra) {\r
        <button\r
          type="button"\r
          class="safra-pill-btn"\r
          [class.active]="safraSelecionada() === safra"\r
          (click)="selecionarSafra(safra)">\r
          <span class="dot-status" [class.vigente]="isSafraVigente(safra)">\u2666</span>\r
          <span class="safra-texto">{{ safra }}</span>\r
          @if (isSafraVigente(safra)) {\r
            <span class="badge-vigente">Vigente</span>\r
          } @else {\r
            <span class="badge-concluida">Conclu\xEDda</span>\r
          }\r
        </button>\r
      }\r
    </div>\r
  </div>\r
\r
  <!-- \u{1F50D} FILTROS COMPLEMENTARES (Status, Busca CAR, Per\xEDodo) -->\r
  <div class="filtros-container">\r
    <div class="filtro-item">\r
      <label>Status Decis\xE3o</label>\r
      <select [ngModel]="statusSelecionado()" (ngModelChange)="statusSelecionado.set($event); carregarRelatorio()">\r
        <option value="">Todos</option>\r
        <option value="PENDENTE">Pendente</option>\r
        <option value="DEFERIDO">Deferido</option>\r
        <option value="INDEFERIDO">Indeferido</option>\r
      </select>\r
    </div>\r
\r
    <div class="filtro-item search-item">\r
      <label>C\xF3digo CAR / Im\xF3vel</label>\r
      <input\r
        type="text"\r
        placeholder="Buscar CAR..."\r
        [ngModel]="buscaCar()"\r
        (ngModelChange)="buscaCar.set($event)"\r
        (keyup.enter)="carregarRelatorio()" />\r
    </div>\r
\r
    <div class="filtro-item">\r
      <label>Data In\xEDcio</label>\r
      <input type="date" [ngModel]="dataInicio()" (ngModelChange)="dataInicio.set($event)" />\r
    </div>\r
\r
    <div class="filtro-item">\r
      <label>Data Fim</label>\r
      <input type="date" [ngModel]="dataFim()" (ngModelChange)="dataFim.set($event)" />\r
    </div>\r
\r
    <div class="filtro-acoes">\r
      <button class="btn-aplicar" (click)="carregarRelatorio()">\r
        <mat-icon>search</mat-icon> Filtrar\r
      </button>\r
      <button class="btn-limpar" (click)="limparFiltros()">Limpar</button>\r
    </div>\r
  </div>\r
\r
  <!-- \u{1F4CA} CARDS DE KPIS -->\r
  @if (dadosDashboard()?.kpis; as kpis) {\r
    <div class="kpi-grid">\r
      <div class="kpi-card">\r
        <span class="kpi-label">\u23F3 SLA M\xE9dio</span>\r
        <span class="kpi-value">{{ kpis.sla_medio_dias || 0 }} Dias</span>\r
        <span class="kpi-sub green">An\xE1lise automatizada VMG</span>\r
      </div>\r
\r
      <div class="kpi-card">\r
        <span class="kpi-label">\u2696\uFE0F Deferimentos</span>\r
        <span class="kpi-value">{{ kpis.pct_deferimento || 0 }}%</span>\r
        <span class="kpi-sub green">{{ kpis.total_deferidas }} Deferidas de {{ kpis.total_contestacoes }}</span>\r
      </div>\r
\r
      <div class="kpi-card">\r
        <span class="kpi-label">\u{1F6D1} Indeferimentos</span>\r
        <span class="kpi-value">{{ kpis.pct_indeferimento || 0 }}%</span>\r
        <span class="kpi-sub red">{{ kpis.total_indeferidas }} Recusadas</span>\r
      </div>\r
\r
      <div class="kpi-card">\r
        <span class="kpi-label">\u{1F5FA}\uFE0F \xC1rea Contestada</span>\r
        <span class="kpi-value">{{ kpis.area_total_contestada_ha | number:'1.2-2':'pt-BR' }} ha</span>\r
        <span class="kpi-sub yellow">{{ kpis.total_pendentes }} Em an\xE1lise</span>\r
      </div>\r
    </div>\r
  }\r
\r
  <!-- \u{1F4CC} PAIN\xC9IS DE AN\xC1LISE GR\xC1FICA -->\r
  <div class="charts-grid">\r
    <div class="chart-card">\r
      <div class="chart-header">\r
        <h4>\u{1F4CC} Tipologia de Conflitos Ambientais (Safra {{ safraSelecionada() }})</h4>\r
      </div>\r
      <div class="chart-body">\r
        @for (item of dadosDashboard()?.tipologia_conflitos; track item.tipo) {\r
          <div class="progress-row">\r
            <div class="progress-info">\r
              <span>{{ item.tipo }}</span>\r
              <strong>{{ item.quantidade }} ({{ item.percentual }}%)</strong>\r
            </div>\r
            <div class="progress-bar-bg">\r
              <div class="progress-bar-fill" [style.width.%]="item.percentual"></div>\r
            </div>\r
          </div>\r
        } @empty {\r
          <p class="no-data">Nenhuma tipologia mapeada nesta safra.</p>\r
        }\r
      </div>\r
    </div>\r
\r
    <div class="chart-card">\r
      <div class="chart-header">\r
        <h4>\u23F1\uFE0F Hist\xF3rico de Atendimento por Analista</h4>\r
      </div>\r
      <div class="chart-body">\r
        @for (analista of dadosDashboard()?.produtividade_analistas; track analista.analista) {\r
          <div class="progress-row">\r
            <div class="progress-info">\r
              <span>{{ analista.analista }}</span>\r
              <strong>{{ analista.julgados }} Julgados</strong>\r
            </div>\r
            <div class="progress-bar-bg">\r
              <div class="progress-bar-fill green-fill" [style.width.%]="(analista.julgados / 20) * 100"></div>\r
            </div>\r
          </div>\r
        } @empty {\r
          <p class="no-data">Nenhum atendimento registrado por analista.</p>\r
        }\r
      </div>\r
    </div>\r
  </div>\r
\r
  <!-- \u{1F4CB} TABELA DE LAUDOS E CONTESTA\xC7\xD5ES -->\r
  <div class="table-section">\r
    <div class="table-header-title">\r
      <h4>\u{1F4CB} Listagem de Laudos e Contesta\xE7\xF5es Processadas</h4>\r
    </div>\r
\r
    <div class="table-responsive-wrapper">\r
      <table class="dashboard-table">\r
        <thead>\r
        <tr>\r
          <th>Protocolo</th>\r
          <th>C\xF3digo CAR</th>\r
          <th>Produtor / Alvo</th>\r
          <th>\xC1rea Demarcada</th>\r
          <th>\xC1rea Detectada</th>\r
          <th>Status Decis\xE3o</th>\r
          <th class="text-center">A\xE7\xF5es</th>\r
        </tr>\r
        </thead>\r
        <tbody>\r
          @for (item of dadosDashboard()?.listagem; track item.id_contestacao) {\r
            <tr>\r
              <td class="td-protocolo">{{ item.protocolo }}</td>\r
              <td class="td-car font-mono">{{ item.codigo_car }}</td>\r
              <td class="td-produtor">{{ item.produtor }}</td>\r
              <td class="td-area">{{ item.area_demarcada_ha | number:'1.2-2':'pt-BR' }} ha</td>\r
              <td class="td-area">{{ item.area_detectada_ha | number:'1.2-2':'pt-BR' }} ha</td>\r
              <td>\r
                <span class="status-badge" [ngClass]="item.status.toLowerCase()">\r
                  {{ item.status }}\r
                </span>\r
              </td>\r
              <td class="text-center">\r
                <button\r
                  type="button"\r
                  class="btn-laudo"\r
                  [disabled]="exportandoPdfId() === item.id_contestacao"\r
                  (click)="baixarPdfLaudo(item.id_contestacao)">\r
                  @if (exportandoPdfId() === item.id_contestacao) {\r
                    <mat-spinner diameter="16"></mat-spinner>\r
                  } @else {\r
                    <mat-icon>description</mat-icon> Laudo PDF\r
                  }\r
                </button>\r
              </td>\r
            </tr>\r
          } @empty {\r
            <tr>\r
              <td colspan="7" class="empty-row">Nenhum laudo ou contesta\xE7\xE3o localizada na safra {{ safraSelecionada() }}.</td>\r
            </tr>\r
          }\r
        </tbody>\r
      </table>\r
    </div>\r
  </div>\r
</div>\r
`, styles: ['@charset "UTF-8";\n\n/* src/app/pages/contestacoes/analista/contestacao.relatorio.component/contestacao.relatorio.component.scss */\n.relatorios-main-card {\n  position: relative !important;\n  background: #112217 !important;\n  border: 1px solid #1e3827 !important;\n  border-radius: 12px !important;\n  padding: 24px !important;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3) !important;\n  color: #e2e8f0 !important;\n}\n.relatorios-main-card .card-header {\n  display: flex !important;\n  justify-content: space-between !important;\n  align-items: center !important;\n  margin-bottom: 20px !important;\n}\n.relatorios-main-card .card-header .header-title-container .card-title-custom {\n  font-size: 1.25rem !important;\n  font-weight: 800 !important;\n  color: #ffffff !important;\n  display: flex !important;\n  align-items: center !important;\n  gap: 8px !important;\n  margin: 0 !important;\n}\n.relatorios-main-card .card-header .header-title-container .card-title-custom .title-icon {\n  color: #4ade80 !important;\n}\n.relatorios-main-card .card-header .header-title-container .subtext {\n  font-size: 0.82rem !important;\n  color: #94a3b8 !important;\n  margin-top: 4px !important;\n}\n.relatorios-main-card .card-header .btn-refresh {\n  background-color: #0b1a10 !important;\n  border: 1px solid #1e3827 !important;\n  color: #86efac !important;\n  padding: 8px 14px !important;\n  border-radius: 6px !important;\n  cursor: pointer !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  gap: 6px !important;\n  font-size: 0.82rem !important;\n  font-weight: 700 !important;\n}\n.relatorios-main-card .card-header .btn-refresh:hover {\n  background-color: #162c1e !important;\n  border-color: #4ade80 !important;\n  color: #ffffff !important;\n}\n.filtros-container {\n  background: #0b1a10 !important;\n  border: 1px solid #1e3827 !important;\n  border-radius: 8px !important;\n  padding: 14px 18px !important;\n  display: flex !important;\n  align-items: flex-end !important;\n  gap: 14px !important;\n  margin-bottom: 20px !important;\n  flex-wrap: wrap !important;\n}\n.filtros-container .filtro-item {\n  display: flex !important;\n  flex-direction: column !important;\n  gap: 4px !important;\n}\n.filtros-container .filtro-item label {\n  font-size: 0.75rem !important;\n  font-weight: 700 !important;\n  color: #94a3b8 !important;\n  text-transform: uppercase !important;\n}\n.filtros-container .filtro-item select,\n.filtros-container .filtro-item input {\n  background: #112217 !important;\n  border: 1px solid #1e3827 !important;\n  border-radius: 6px !important;\n  color: #ffffff !important;\n  padding: 8px 12px !important;\n  font-size: 0.85rem !important;\n  outline: none !important;\n}\n.filtros-container .filtro-item select:focus,\n.filtros-container .filtro-item input:focus {\n  border-color: #4ade80 !important;\n}\n.filtros-container .search-item {\n  flex: 1 !important;\n  min-width: 200px !important;\n}\n.filtros-container .filtro-acoes {\n  display: flex !important;\n  gap: 8px !important;\n}\n.filtros-container .filtro-acoes .btn-aplicar {\n  background: #166534 !important;\n  border: 1px solid #15803d !important;\n  color: #ffffff !important;\n  padding: 8px 16px !important;\n  border-radius: 6px !important;\n  font-weight: 700 !important;\n  cursor: pointer !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  gap: 4px !important;\n}\n.filtros-container .filtro-acoes .btn-aplicar:hover {\n  background: #22c55e !important;\n}\n.filtros-container .filtro-acoes .btn-limpar {\n  background: transparent !important;\n  border: 1px solid rgba(255, 255, 255, 0.2) !important;\n  color: #94a3b8 !important;\n  padding: 8px 12px !important;\n  border-radius: 6px !important;\n  cursor: pointer !important;\n}\n.filtros-container .filtro-acoes .btn-limpar:hover {\n  color: #ffffff !important;\n}\n.kpi-grid {\n  display: grid !important;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)) !important;\n  gap: 16px !important;\n  margin-bottom: 24px !important;\n}\n.kpi-grid .kpi-card {\n  background: #0b1a10 !important;\n  border: 1px solid #1e3827 !important;\n  border-radius: 10px !important;\n  padding: 16px !important;\n  display: flex !important;\n  flex-direction: column !important;\n}\n.kpi-grid .kpi-card .kpi-label {\n  font-size: 0.8rem !important;\n  font-weight: 700 !important;\n  color: #cbd5e1 !important;\n}\n.kpi-grid .kpi-card .kpi-value {\n  font-size: 1.6rem !important;\n  font-weight: 800 !important;\n  color: #ffffff !important;\n  margin: 8px 0 4px 0 !important;\n  font-family: "JetBrains Mono", monospace !important;\n}\n.kpi-grid .kpi-card .kpi-sub {\n  font-size: 0.75rem !important;\n}\n.kpi-grid .kpi-card .kpi-sub.green {\n  color: #4ade80 !important;\n}\n.kpi-grid .kpi-card .kpi-sub.red {\n  color: #f87171 !important;\n}\n.kpi-grid .kpi-card .kpi-sub.yellow {\n  color: #fde047 !important;\n}\n.charts-grid {\n  display: grid !important;\n  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr)) !important;\n  gap: 20px !important;\n  margin-bottom: 24px !important;\n}\n.charts-grid .chart-card {\n  background: #0b1a10 !important;\n  border: 1px solid #1e3827 !important;\n  border-radius: 10px !important;\n  padding: 18px !important;\n}\n.charts-grid .chart-card .chart-header {\n  border-bottom: 1px solid #1e3827 !important;\n  padding-bottom: 10px !important;\n  margin-bottom: 14px !important;\n}\n.charts-grid .chart-card .chart-header h4 {\n  margin: 0 !important;\n  font-size: 0.95rem !important;\n  color: #86efac !important;\n  font-weight: 700 !important;\n}\n.charts-grid .chart-card .progress-row {\n  margin-bottom: 12px !important;\n}\n.charts-grid .chart-card .progress-row .progress-info {\n  display: flex !important;\n  justify-content: space-between !important;\n  font-size: 0.82rem !important;\n  margin-bottom: 4px !important;\n  color: #cbd5e1 !important;\n}\n.charts-grid .chart-card .progress-row .progress-bar-bg {\n  background: #112217 !important;\n  border-radius: 4px !important;\n  height: 8px !important;\n  overflow: hidden !important;\n}\n.charts-grid .chart-card .progress-row .progress-bar-bg .progress-bar-fill {\n  background: #3b82f6 !important;\n  height: 100% !important;\n  border-radius: 4px !important;\n}\n.charts-grid .chart-card .progress-row .progress-bar-bg .progress-bar-fill.green-fill {\n  background: #22c55e !important;\n}\n.table-section {\n  background: #0b1a10 !important;\n  border: 1px solid #1e3827 !important;\n  border-radius: 10px !important;\n  padding: 18px !important;\n}\n.table-section .table-header-title {\n  margin-bottom: 14px !important;\n}\n.table-section .table-header-title h4 {\n  margin: 0 !important;\n  color: #86efac !important;\n  font-size: 0.95rem !important;\n  font-weight: 700 !important;\n}\n.table-section .dashboard-table {\n  width: 100% !important;\n  border-collapse: collapse !important;\n  font-size: 0.85rem !important;\n}\n.table-section .dashboard-table th {\n  background: #112217 !important;\n  color: #86efac !important;\n  padding: 12px 14px !important;\n  text-transform: uppercase !important;\n  font-size: 0.72rem !important;\n  font-weight: 800 !important;\n  border-bottom: 2px solid #1e3827 !important;\n}\n.table-section .dashboard-table td {\n  padding: 12px 14px !important;\n  border-bottom: 1px solid #183321 !important;\n  color: #e2e8f0 !important;\n}\n.table-section .dashboard-table .td-protocolo {\n  font-family: "JetBrains Mono", monospace !important;\n  font-weight: 700 !important;\n  color: #ffffff !important;\n}\n.table-section .dashboard-table .status-badge {\n  padding: 3px 8px !important;\n  border-radius: 4px !important;\n  font-size: 0.72rem !important;\n  font-weight: 800 !important;\n  text-transform: uppercase !important;\n}\n.table-section .dashboard-table .status-badge.deferido {\n  background: rgba(74, 222, 128, 0.2) !important;\n  color: #4ade80 !important;\n}\n.table-section .dashboard-table .status-badge.indeferido {\n  background: rgba(248, 113, 113, 0.2) !important;\n  color: #f87171 !important;\n}\n.table-section .dashboard-table .status-badge.pendente {\n  background: rgba(253, 224, 71, 0.2) !important;\n  color: #fde047 !important;\n}\n.table-section .dashboard-table .btn-laudo {\n  background: #112217 !important;\n  border: 1px solid #1e3827 !important;\n  color: #86efac !important;\n  padding: 6px 12px !important;\n  border-radius: 6px !important;\n  font-size: 0.78rem !important;\n  font-weight: 700 !important;\n  cursor: pointer !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  gap: 4px !important;\n}\n.table-section .dashboard-table .btn-laudo:hover:not(:disabled) {\n  border-color: #4ade80 !important;\n  color: #ffffff !important;\n  background: #162c1e !important;\n}\n.ia-loading-overlay {\n  position: absolute !important;\n  inset: 0 !important;\n  background: rgba(17, 34, 23, 0.85) !important;\n  -webkit-backdrop-filter: blur(2px) !important;\n  backdrop-filter: blur(2px) !important;\n  display: flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  z-index: 10 !important;\n  border-radius: 12px !important;\n}\n.safras-pills-container {\n  display: flex !important;\n  align-items: center !important;\n  gap: 12px !important;\n  margin-bottom: 20px !important;\n  background: #0b1a10 !important;\n  border: 1px solid #1e3827 !important;\n  border-radius: 10px !important;\n  padding: 12px 16px !important;\n  overflow-x: auto !important;\n}\n.safras-pills-container .safras-label {\n  display: flex !important;\n  align-items: center !important;\n  gap: 6px !important;\n  font-size: 0.82rem !important;\n  font-weight: 800 !important;\n  color: #86efac !important;\n  text-transform: uppercase !important;\n  white-space: nowrap !important;\n}\n.safras-pills-container .safras-label mat-icon {\n  font-size: 18px !important;\n  width: 18px !important;\n  height: 18px !important;\n}\n.safras-pills-container .pills-wrapper {\n  display: flex !important;\n  align-items: center !important;\n  gap: 10px !important;\n}\n.safras-pills-container .pills-wrapper .safra-pill-btn {\n  background: #112217 !important;\n  border: 1px solid #1e3827 !important;\n  border-radius: 8px !important;\n  padding: 8px 14px !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  gap: 8px !important;\n  cursor: pointer !important;\n  transition: all 0.2s ease-in-out !important;\n}\n.safras-pills-container .pills-wrapper .safra-pill-btn .dot-status {\n  font-size: 10px !important;\n  color: #f97316 !important;\n}\n.safras-pills-container .pills-wrapper .safra-pill-btn .dot-status.vigente {\n  color: #4ade80 !important;\n}\n.safras-pills-container .pills-wrapper .safra-pill-btn .safra-texto {\n  font-size: 0.88rem !important;\n  font-weight: 800 !important;\n  color: #e2e8f0 !important;\n}\n.safras-pills-container .pills-wrapper .safra-pill-btn .badge-vigente {\n  background: rgba(74, 222, 128, 0.2) !important;\n  color: #4ade80 !important;\n  border: 1px solid rgba(74, 222, 128, 0.4) !important;\n  padding: 2px 8px !important;\n  border-radius: 4px !important;\n  font-size: 0.68rem !important;\n  font-weight: 800 !important;\n  text-transform: uppercase !important;\n}\n.safras-pills-container .pills-wrapper .safra-pill-btn .badge-concluida {\n  background: rgba(148, 163, 184, 0.15) !important;\n  color: #cbd5e1 !important;\n  border: 1px solid rgba(148, 163, 184, 0.3) !important;\n  padding: 2px 8px !important;\n  border-radius: 4px !important;\n  font-size: 0.68rem !important;\n  font-weight: 700 !important;\n  text-transform: uppercase !important;\n}\n.safras-pills-container .pills-wrapper .safra-pill-btn:hover {\n  border-color: #4ade80 !important;\n  background: #162c1e !important;\n}\n.safras-pills-container .pills-wrapper .safra-pill-btn.active {\n  background: #0f2e1d !important;\n  border-color: #4ade80 !important;\n  box-shadow: 0 0 0 1px #4ade80 !important;\n}\n.safras-pills-container .pills-wrapper .safra-pill-btn.active .safra-texto {\n  color: #ffffff !important;\n}\n/*# sourceMappingURL=contestacao.relatorio.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ContestacaoRelatorioComponent, { className: "ContestacaoRelatorioComponent", filePath: "src/app/pages/contestacoes/analista/contestacao.relatorio.component/contestacao.relatorio.component.ts", lineNumber: 25 });
})();
export {
  ContestacaoRelatorioComponent
};
//# sourceMappingURL=chunk-PGPIBAKH.mjs.map
