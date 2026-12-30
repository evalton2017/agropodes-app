import './polyfills.server.mjs';
import {
  VisualizarContestacaoModalComponent
} from "./chunk-EHLP5AZL.mjs";
import {
  MatMenu,
  MatMenuItem,
  MatMenuModule,
  MatMenuTrigger
} from "./chunk-PVZ2M2FB.mjs";
import "./chunk-7BLUARPN.mjs";
import "./chunk-HUJ4IH6F.mjs";
import "./chunk-CTF76GOZ.mjs";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-UGNRRCAS.mjs";
import {
  ContestacaoService
} from "./chunk-YE6TN5AT.mjs";
import "./chunk-GYQIIFLQ.mjs";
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
  MatButtonModule,
  MatIconButton
} from "./chunk-EZIPWNBP.mjs";
import "./chunk-X37ZZTG6.mjs";
import {
  CommonModule,
  DatePipe,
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
  ɵɵpipeBind2,
  ɵɵpipeBind3,
  ɵɵproperty,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-TNOAQXMK.mjs";
import "./chunk-ML5XS5HX.mjs";

// src/app/pages/contestacoes/analista/contestacao-analista.component/contestacao-analista.component.ts
var _forTrack0 = ($index, $item) => $item.id_contestacao;
function ContestacaoAnalistaComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275element(1, "mat-spinner", 20);
    \u0275\u0275elementEnd();
  }
}
function ContestacaoAnalistaComponent_For_49_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td", 21);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 22);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 23);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td", 24);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td", 25)(12, "span", 26);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "td", 27)(15, "button", 28)(16, "mat-icon", 29);
    \u0275\u0275text(17, "more_vert");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "mat-menu", 30, 0)(20, "button", 31);
    \u0275\u0275listener("click", function ContestacaoAnalistaComponent_For_49_Template_button_click_20_listener() {
      const item_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.detalharContestacao(item_r3));
    });
    \u0275\u0275elementStart(21, "mat-icon", 32);
    \u0275\u0275text(22, "visibility");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "span");
    \u0275\u0275text(24, "Detalhar Contesta\xE7\xE3o");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "button", 31);
    \u0275\u0275listener("click", function ContestacaoAnalistaComponent_For_49_Template_button_click_25_listener() {
      const item_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.emitirRelatorio(item_r3));
    });
    \u0275\u0275elementStart(26, "mat-icon", 32);
    \u0275\u0275text(27, "picture_as_pdf");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "span");
    \u0275\u0275text(29, "Emitir Relat\xF3rio");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    const menuOpcoes_r4 = \u0275\u0275reference(19);
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r3.codigo_car);
    \u0275\u0275advance();
    \u0275\u0275property("title", item_r3.nome_produtor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r3.nome_produtor);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind3(7, 8, item_r3.tamanho_area_demarcada_ha, "1.2-2", "pt-BR"), " ha");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(10, 12, item_r3.data_criacao, "dd/MM/yyyy HH:mm"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r0.obterClasseBadge(item_r3.status_contestacao));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r3.status_contestacao, " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("matMenuTriggerFor", menuOpcoes_r4);
  }
}
function ContestacaoAnalistaComponent_ForEmpty_50_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 33);
    \u0275\u0275text(2, "Nenhuma contesta\xE7\xE3o encontrada para os filtros selecionados.");
    \u0275\u0275elementEnd()();
  }
}
function ContestacaoAnalistaComponent_ForEmpty_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, ContestacaoAnalistaComponent_ForEmpty_50_Conditional_0_Template, 3, 0, "tr");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275conditional(!ctx_r0.carregando() ? 0 : -1);
  }
}
function ContestacaoAnalistaComponent_Conditional_51_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-visualizar-contestacao-modal", 34);
    \u0275\u0275listener("fechar", function ContestacaoAnalistaComponent_Conditional_51_Template_app_visualizar_contestacao_modal_fechar_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.fecharModalDetalhes());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("contestacao", ctx_r0.contestacaoSelecionada);
  }
}
var ContestacaoAnalistaComponent = class _ContestacaoAnalistaComponent {
  contestacaoService = inject(ContestacaoService);
  contestacoes = signal([], ...ngDevMode ? [{ debugName: "contestacoes" }] : []);
  carregando = signal(false, ...ngDevMode ? [{ debugName: "carregando" }] : []);
  // Controle do Modal Reutilizável
  modalDetalhesAberto = false;
  contestacaoSelecionada = null;
  isBaixandoRelatorio = false;
  downloadEmAndamentoId = null;
  // Filtros de busca
  dataInicio = "";
  dataFim = "";
  statusFiltro = "";
  ngOnInit() {
    this.carregarContestacoes();
  }
  carregarContestacoes() {
    this.carregando.set(true);
    this.contestacaoService.listarContestacoes(this.dataInicio, this.dataFim, this.statusFiltro).subscribe({
      next: (dados) => {
        this.contestacoes.set(dados);
        this.carregando.set(false);
      },
      error: (err) => {
        console.error("Erro ao buscar contesta\xE7\xF5es:", err);
        this.carregando.set(false);
      }
    });
  }
  limparFiltros() {
    this.dataInicio = "";
    this.dataFim = "";
    this.statusFiltro = "";
    this.carregarContestacoes();
  }
  detalharContestacao(item) {
    this.carregando.set(true);
    this.contestacaoService.obterDetalhesContestacao(item.id_contestacao).subscribe({
      next: (dadosDetalhados) => {
        this.contestacaoSelecionada = dadosDetalhados;
        this.modalDetalhesAberto = true;
        this.carregando.set(false);
      },
      error: (err) => {
        console.error(`Erro ao obter detalhes da contesta\xE7\xE3o #${item.id_contestacao}:`, err);
        this.carregando.set(false);
      }
    });
  }
  fecharModalDetalhes() {
    this.modalDetalhesAberto = false;
    this.contestacaoSelecionada = null;
  }
  emitirRelatorio(item) {
    if (this.downloadEmAndamentoId === item.id_contestacao)
      return;
    this.downloadEmAndamentoId = item.id_contestacao;
    this.contestacaoService.downloadRelatorioPdf(item.id_contestacao).subscribe({
      next: (blob) => {
        const urlBlob = window.URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = urlBlob;
        link.download = `Relatorio_Contestacao_${item.id_contestacao}.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(urlBlob);
        this.downloadEmAndamentoId = null;
      },
      error: (err) => {
        console.error("Erro ao baixar o relat\xF3rio:", err);
        this.downloadEmAndamentoId = null;
      }
    });
  }
  obterClasseBadge(status) {
    switch (status?.toUpperCase()) {
      case "DEFERIDO":
      case "APROVADO":
        return "dot-concluido";
      case "PENDENTE":
      case "EM_ANALISE":
        return "dot-andamento";
      case "INDEFERIDO":
      case "REPROVADO":
        return "dot-nao-conforme";
      default:
        return "dot-pendente";
    }
  }
  static \u0275fac = function ContestacaoAnalistaComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ContestacaoAnalistaComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ContestacaoAnalistaComponent, selectors: [["app-contestacao-analista"]], decls: 52, vars: 6, consts: [["menuOpcoes", "matMenu"], [1, "dashboard-card", "main-contestacao-card"], [1, "ia-loading-overlay"], [1, "card-header", "flex-col", "md:flex-row", "gap-4"], [1, "card-title-custom"], [1, "subtext"], [1, "filtros-bar", "flex", "flex-wrap", "items-center", "gap-3"], [1, "input-group"], ["type", "date", 1, "input-date", 3, "ngModelChange", "ngModel"], [1, "select-status", 3, "ngModelChange", "ngModel"], ["value", ""], ["value", "PENDENTE"], ["value", "DEFERIDO"], ["value", "INDEFERIDO"], [1, "btn-filtrar", 3, "click"], [1, "btn-limpar", 3, "click"], [1, "table-responsive-wrapper"], [1, "dashboard-table"], [1, "text-center"], [3, "contestacao"], ["diameter", "35"], [1, "td-codigo", "font-mono"], [1, "td-produtor", 3, "title"], [1, "td-area"], [1, "td-data"], [1, "td-status"], [1, "badge", 3, "ngClass"], [1, "td-acoes", "text-center"], ["mat-icon-button", "", "aria-label", "Op\xE7\xF5es", 3, "matMenuTriggerFor"], [1, "text-slate-300"], [1, "menu-florestal"], ["mat-menu-item", "", 3, "click"], [1, "icon-green"], ["colspan", "6", 1, "empty-row"], [3, "fechar", "contestacao"]], template: function ContestacaoAnalistaComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 1);
      \u0275\u0275conditionalCreate(1, ContestacaoAnalistaComponent_Conditional_1_Template, 2, 0, "div", 2);
      \u0275\u0275elementStart(2, "div", 3)(3, "div")(4, "h3", 4);
      \u0275\u0275text(5, "An\xE1lise de Contesta\xE7\xF5es T\xE9cnicas");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "span", 5);
      \u0275\u0275text(7, "Gerenciamento e valida\xE7\xE3o de contesta\xE7\xF5es territoriais");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(8, "div", 6)(9, "div", 7)(10, "label");
      \u0275\u0275text(11, "De:");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "input", 8);
      \u0275\u0275twoWayListener("ngModelChange", function ContestacaoAnalistaComponent_Template_input_ngModelChange_12_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.dataInicio, $event) || (ctx.dataInicio = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(13, "div", 7)(14, "label");
      \u0275\u0275text(15, "At\xE9:");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "input", 8);
      \u0275\u0275twoWayListener("ngModelChange", function ContestacaoAnalistaComponent_Template_input_ngModelChange_16_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.dataFim, $event) || (ctx.dataFim = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(17, "div", 7)(18, "select", 9);
      \u0275\u0275twoWayListener("ngModelChange", function ContestacaoAnalistaComponent_Template_select_ngModelChange_18_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.statusFiltro, $event) || (ctx.statusFiltro = $event);
        return $event;
      });
      \u0275\u0275elementStart(19, "option", 10);
      \u0275\u0275text(20, "Todos os Status");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "option", 11);
      \u0275\u0275text(22, "Pendente");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "option", 12);
      \u0275\u0275text(24, "Aprovado / Deferido");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "option", 13);
      \u0275\u0275text(26, "Indeferido");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(27, "button", 14);
      \u0275\u0275listener("click", function ContestacaoAnalistaComponent_Template_button_click_27_listener() {
        return ctx.carregarContestacoes();
      });
      \u0275\u0275text(28, "Filtrar");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "button", 15);
      \u0275\u0275listener("click", function ContestacaoAnalistaComponent_Template_button_click_29_listener() {
        return ctx.limparFiltros();
      });
      \u0275\u0275text(30, "Limpar");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(31, "div", 16)(32, "table", 17)(33, "thead")(34, "tr")(35, "th");
      \u0275\u0275text(36, "C\xF3digo CAR");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(37, "th");
      \u0275\u0275text(38, "Produtor");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(39, "th");
      \u0275\u0275text(40, "\xC1rea Demarcada");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(41, "th");
      \u0275\u0275text(42, "Data Solicita\xE7\xE3o");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(43, "th");
      \u0275\u0275text(44, "Status");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(45, "th", 18);
      \u0275\u0275text(46, "A\xE7\xF5es");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(47, "tbody");
      \u0275\u0275repeaterCreate(48, ContestacaoAnalistaComponent_For_49_Template, 30, 15, "tr", null, _forTrack0, false, ContestacaoAnalistaComponent_ForEmpty_50_Template, 1, 1);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275conditionalCreate(51, ContestacaoAnalistaComponent_Conditional_51_Template, 1, 1, "app-visualizar-contestacao-modal", 19);
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.carregando() ? 1 : -1);
      \u0275\u0275advance(11);
      \u0275\u0275twoWayProperty("ngModel", ctx.dataInicio);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.dataFim);
      \u0275\u0275advance(2);
      \u0275\u0275twoWayProperty("ngModel", ctx.statusFiltro);
      \u0275\u0275advance(30);
      \u0275\u0275repeater(ctx.contestacoes());
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.modalDetalhesAberto && ctx.contestacaoSelecionada ? 51 : -1);
    }
  }, dependencies: [CommonModule, NgClass, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel, MatIconModule, MatIcon, MatMenuModule, MatMenu, MatMenuItem, MatMenuTrigger, MatButtonModule, MatIconButton, MatProgressSpinnerModule, MatProgressSpinner, VisualizarContestacaoModalComponent, DecimalPipe, DatePipe], styles: ['@charset "UTF-8";\n\n\n\n.main-contestacao-card[_ngcontent-%COMP%] {\n  background: #112217 !important;\n  border: 1px solid #1e3827 !important;\n  border-radius: 12px !important;\n  padding: 20px !important;\n  position: relative !important;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15) !important;\n}\n.main-contestacao-card[_ngcontent-%COMP%]   .subtext[_ngcontent-%COMP%] {\n  font-size: 12px !important;\n  color: #94a3b8 !important;\n  display: block !important;\n  margin-top: 2px !important;\n}\n.filtros-bar[_ngcontent-%COMP%]   .input-group[_ngcontent-%COMP%] {\n  display: flex !important;\n  align-items: center !important;\n  gap: 6px !important;\n}\n.filtros-bar[_ngcontent-%COMP%]   .input-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 12px !important;\n  color: #86efac !important;\n  font-weight: 700 !important;\n}\n.filtros-bar[_ngcontent-%COMP%]   .input-group[_ngcontent-%COMP%]   .input-date[_ngcontent-%COMP%], \n.filtros-bar[_ngcontent-%COMP%]   .input-group[_ngcontent-%COMP%]   .select-status[_ngcontent-%COMP%] {\n  background: #0b1a10 !important;\n  border: 1px solid #1e3827 !important;\n  color: #f1f5f9 !important;\n  padding: 6px 10px !important;\n  border-radius: 6px !important;\n  font-size: 12px !important;\n  outline: none !important;\n}\n.filtros-bar[_ngcontent-%COMP%]   .input-group[_ngcontent-%COMP%]   .input-date[_ngcontent-%COMP%]:focus, \n.filtros-bar[_ngcontent-%COMP%]   .input-group[_ngcontent-%COMP%]   .select-status[_ngcontent-%COMP%]:focus {\n  border-color: #4ade80 !important;\n}\n.filtros-bar[_ngcontent-%COMP%]   .btn-filtrar[_ngcontent-%COMP%] {\n  background: #166534 !important;\n  color: #ffffff !important;\n  border: none !important;\n  padding: 7px 14px !important;\n  border-radius: 6px !important;\n  font-size: 12px !important;\n  font-weight: 700 !important;\n  cursor: pointer !important;\n}\n.filtros-bar[_ngcontent-%COMP%]   .btn-filtrar[_ngcontent-%COMP%]:hover {\n  background: #22c55e !important;\n}\n.filtros-bar[_ngcontent-%COMP%]   .btn-limpar[_ngcontent-%COMP%] {\n  background: transparent !important;\n  color: #94a3b8 !important;\n  border: 1px solid #1e3827 !important;\n  padding: 7px 12px !important;\n  border-radius: 6px !important;\n  font-size: 12px !important;\n  cursor: pointer !important;\n}\n.filtros-bar[_ngcontent-%COMP%]   .btn-limpar[_ngcontent-%COMP%]:hover {\n  color: #ffffff !important;\n}\n.table-responsive-wrapper[_ngcontent-%COMP%] {\n  max-height: 400px !important;\n  overflow-y: auto !important;\n  margin-top: 16px !important;\n}\n.table-responsive-wrapper[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 6px;\n  height: 6px;\n}\n.table-responsive-wrapper[_ngcontent-%COMP%]::-webkit-scrollbar-track {\n  background: #0b1a10;\n}\n.table-responsive-wrapper[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: #1e3827;\n  border-radius: 4px;\n}\n.dashboard-table[_ngcontent-%COMP%] {\n  width: 100% !important;\n  border-collapse: collapse !important;\n}\n.dashboard-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  position: sticky !important;\n  top: 0 !important;\n  background: #112217 !important;\n  color: #86efac !important;\n  font-size: 11px !important;\n  text-transform: uppercase !important;\n  padding: 12px 10px !important;\n  border-bottom: 2px solid #1e3827 !important;\n  z-index: 2 !important;\n}\n.dashboard-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 12px 10px !important;\n  border-bottom: 1px solid #183321 !important;\n  color: #e2e8f0 !important;\n  font-size: 13px !important;\n}\n.dashboard-table[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover   td[_ngcontent-%COMP%] {\n  background: #162c1e !important;\n}\n.dashboard-table[_ngcontent-%COMP%]   .badge[_ngcontent-%COMP%] {\n  padding: 3px 10px !important;\n  border-radius: 6px !important;\n  font-size: 11px !important;\n  font-weight: 800 !important;\n}\n.dashboard-table[_ngcontent-%COMP%]   .badge.dot-concluido[_ngcontent-%COMP%] {\n  background: #14532d !important;\n  color: #86efac !important;\n}\n.dashboard-table[_ngcontent-%COMP%]   .badge.dot-andamento[_ngcontent-%COMP%] {\n  background: #78350f !important;\n  color: #fde68a !important;\n}\n.dashboard-table[_ngcontent-%COMP%]   .badge.dot-nao-conforme[_ngcontent-%COMP%] {\n  background: #881337 !important;\n  color: #fecdd3 !important;\n}\n.dashboard-table[_ngcontent-%COMP%]   .badge.dot-pendente[_ngcontent-%COMP%] {\n  background: #1e293b !important;\n  color: #cbd5e1 !important;\n}\n.icon-green[_ngcontent-%COMP%] {\n  color: #4ade80 !important;\n}\n.ia-loading-overlay[_ngcontent-%COMP%] {\n  position: absolute !important;\n  inset: 0 !important;\n  background: rgba(17, 34, 23, 0.85) !important;\n  display: flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  z-index: 10 !important;\n}\n.card-header[_ngcontent-%COMP%] {\n  display: flex !important;\n  flex-direction: row !important;\n  justify-content: space-between !important;\n  align-items: flex-start !important;\n  flex-wrap: wrap !important;\n  gap: 16px !important;\n  width: 100% !important;\n  margin-bottom: 20px !important;\n}\n.card-header[_ngcontent-%COMP%]   .header-title-container[_ngcontent-%COMP%] {\n  display: flex !important;\n  flex-direction: column !important;\n}\n.card-header[_ngcontent-%COMP%]   .header-title-container[_ngcontent-%COMP%]   .card-title-custom[_ngcontent-%COMP%] {\n  font-size: 18px !important;\n  font-weight: 800 !important;\n  color: #f1f5f9 !important;\n  margin: 0 !important;\n  letter-spacing: -0.01em !important;\n}\n.card-header[_ngcontent-%COMP%]   .header-title-container[_ngcontent-%COMP%]   .subtext[_ngcontent-%COMP%] {\n  font-size: 12.5px !important;\n  color: #94a3b8 !important;\n  margin-top: 4px !important;\n}\n.filtros-bar[_ngcontent-%COMP%] {\n  display: flex !important;\n  flex-direction: row !important;\n  align-items: center !important;\n  flex-wrap: wrap !important;\n  gap: 12px !important;\n}\n.filtros-bar[_ngcontent-%COMP%]   .input-group[_ngcontent-%COMP%] {\n  display: flex !important;\n  align-items: center !important;\n  gap: 8px !important;\n}\n.filtros-bar[_ngcontent-%COMP%]   .input-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 12.5px !important;\n  color: #86efac !important;\n  font-weight: 700 !important;\n  white-space: nowrap !important;\n}\n.filtros-bar[_ngcontent-%COMP%]   .input-group[_ngcontent-%COMP%]   .input-date[_ngcontent-%COMP%], \n.filtros-bar[_ngcontent-%COMP%]   .input-group[_ngcontent-%COMP%]   .select-status[_ngcontent-%COMP%] {\n  height: 36px !important;\n  background-color: #0b1a10 !important;\n  border: 1px solid #1e3827 !important;\n  color: #ffffff !important;\n  padding: 0 12px !important;\n  border-radius: 6px !important;\n  font-size: 13px !important;\n  font-family: inherit !important;\n  outline: none !important;\n  box-sizing: border-box !important;\n}\n.filtros-bar[_ngcontent-%COMP%]   .input-group[_ngcontent-%COMP%]   .input-date[_ngcontent-%COMP%]::-webkit-calendar-picker-indicator, \n.filtros-bar[_ngcontent-%COMP%]   .input-group[_ngcontent-%COMP%]   .select-status[_ngcontent-%COMP%]::-webkit-calendar-picker-indicator {\n  filter: invert(1) sepia(1) saturate(5) hue-rotate(90deg) !important;\n  cursor: pointer !important;\n}\n.filtros-bar[_ngcontent-%COMP%]   .input-group[_ngcontent-%COMP%]   .input-date[_ngcontent-%COMP%]:focus, \n.filtros-bar[_ngcontent-%COMP%]   .input-group[_ngcontent-%COMP%]   .select-status[_ngcontent-%COMP%]:focus {\n  border-color: #4ade80 !important;\n  box-shadow: 0 0 0 2px rgba(74, 222, 128, 0.15) !important;\n}\n.filtros-bar[_ngcontent-%COMP%]   .input-group[_ngcontent-%COMP%]   .select-status[_ngcontent-%COMP%] {\n  min-width: 150px !important;\n  cursor: pointer !important;\n}\n.filtros-bar[_ngcontent-%COMP%]   .input-group[_ngcontent-%COMP%]   .select-status[_ngcontent-%COMP%]   option[_ngcontent-%COMP%] {\n  background-color: #0b1a10 !important;\n  color: #ffffff !important;\n}\n.filtros-bar[_ngcontent-%COMP%]   .btn-filtrar[_ngcontent-%COMP%] {\n  height: 36px !important;\n  background-color: #166534 !important;\n  color: #ffffff !important;\n  border: 1px solid #15803d !important;\n  padding: 0 16px !important;\n  border-radius: 6px !important;\n  font-size: 12.5px !important;\n  font-weight: 700 !important;\n  cursor: pointer !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  transition: all 0.2s ease-in-out !important;\n}\n.filtros-bar[_ngcontent-%COMP%]   .btn-filtrar[_ngcontent-%COMP%]:hover {\n  background-color: #15803d !important;\n  border-color: #22c55e !important;\n}\n.filtros-bar[_ngcontent-%COMP%]   .btn-limpar[_ngcontent-%COMP%] {\n  height: 36px !important;\n  background-color: transparent !important;\n  color: #cbd5e1 !important;\n  border: 1px solid #1e3827 !important;\n  padding: 0 14px !important;\n  border-radius: 6px !important;\n  font-size: 12.5px !important;\n  font-weight: 600 !important;\n  cursor: pointer !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  transition: all 0.2s ease-in-out !important;\n}\n.filtros-bar[_ngcontent-%COMP%]   .btn-limpar[_ngcontent-%COMP%]:hover {\n  background-color: rgba(255, 255, 255, 0.05) !important;\n  color: #ffffff !important;\n  border-color: #334155 !important;\n}\n/*# sourceMappingURL=contestacao-analista.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ContestacaoAnalistaComponent, [{
    type: Component,
    args: [{ selector: "app-contestacao-analista", standalone: true, imports: [
      CommonModule,
      FormsModule,
      MatIconModule,
      MatMenuModule,
      MatButtonModule,
      MatProgressSpinnerModule,
      VisualizarContestacaoModalComponent
    ], template: `<div class="dashboard-card main-contestacao-card">\r
  @if (carregando()) {\r
    <div class="ia-loading-overlay">\r
      <mat-spinner diameter="35"></mat-spinner>\r
    </div>\r
  }\r
\r
  <!-- \u{1F3F7}\uFE0F CABE\xC7ALHO COM FILTROS DE PER\xCDODO -->\r
  <div class="card-header flex-col md:flex-row gap-4">\r
    <div>\r
      <h3 class="card-title-custom">An\xE1lise de Contesta\xE7\xF5es T\xE9cnicas</h3>\r
      <span class="subtext">Gerenciamento e valida\xE7\xE3o de contesta\xE7\xF5es territoriais</span>\r
    </div>\r
\r
    <!-- BARRA DE FILTROS -->\r
    <div class="filtros-bar flex flex-wrap items-center gap-3">\r
      <div class="input-group">\r
        <label>De:</label>\r
        <input type="date" [(ngModel)]="dataInicio" class="input-date" />\r
      </div>\r
\r
      <div class="input-group">\r
        <label>At\xE9:</label>\r
        <input type="date" [(ngModel)]="dataFim" class="input-date" />\r
      </div>\r
\r
      <div class="input-group">\r
        <select [(ngModel)]="statusFiltro" class="select-status">\r
          <option value="">Todos os Status</option>\r
          <option value="PENDENTE">Pendente</option>\r
          <option value="DEFERIDO">Aprovado / Deferido</option>\r
          <option value="INDEFERIDO">Indeferido</option>\r
        </select>\r
      </div>\r
\r
      <button class="btn-filtrar" (click)="carregarContestacoes()">Filtrar</button>\r
      <button class="btn-limpar" (click)="limparFiltros()">Limpar</button>\r
    </div>\r
  </div>\r
\r
  <!-- \u{1F4CB} TABELA DE CONTESTA\xC7\xD5ES -->\r
  <div class="table-responsive-wrapper">\r
    <table class="dashboard-table">\r
      <thead>\r
      <tr>\r
        <th>C\xF3digo CAR</th>\r
        <th>Produtor</th>\r
        <th>\xC1rea Demarcada</th>\r
        <th>Data Solicita\xE7\xE3o</th>\r
        <th>Status</th>\r
        <th class="text-center">A\xE7\xF5es</th>\r
      </tr>\r
      </thead>\r
      <tbody>\r
        @for (item of contestacoes(); track item.id_contestacao) {\r
          <tr>\r
            <td class="td-codigo font-mono">{{ item.codigo_car }}</td>\r
            <td class="td-produtor" [title]="item.nome_produtor">{{ item.nome_produtor }}</td>\r
            <td class="td-area">{{ item.tamanho_area_demarcada_ha | number:'1.2-2':'pt-BR' }} ha</td>\r
            <td class="td-data">{{ item.data_criacao | date:'dd/MM/yyyy HH:mm' }}</td>\r
            <td class="td-status">\r
              <span class="badge" [ngClass]="obterClasseBadge(item.status_contestacao)">\r
                {{ item.status_contestacao }}\r
              </span>\r
            </td>\r
            <td class="td-acoes text-center">\r
              <button mat-icon-button [matMenuTriggerFor]="menuOpcoes" aria-label="Op\xE7\xF5es">\r
                <mat-icon class="text-slate-300">more_vert</mat-icon>\r
              </button>\r
\r
              <!-- MENU DE OP\xC7\xD5ES POR ITEM -->\r
              <mat-menu #menuOpcoes="matMenu" class="menu-florestal">\r
                <button mat-menu-item (click)="detalharContestacao(item)">\r
                  <mat-icon class="icon-green">visibility</mat-icon>\r
                  <span>Detalhar Contesta\xE7\xE3o</span>\r
                </button>\r
                <button mat-menu-item (click)="emitirRelatorio(item)">\r
                  <mat-icon class="icon-green">picture_as_pdf</mat-icon>\r
                  <span>Emitir Relat\xF3rio</span>\r
                </button>\r
              </mat-menu>\r
            </td>\r
          </tr>\r
        } @empty {\r
          @if (!carregando()) {\r
            <tr>\r
              <td colspan="6" class="empty-row">Nenhuma contesta\xE7\xE3o encontrada para os filtros selecionados.</td>\r
            </tr>\r
          }\r
        }\r
      </tbody>\r
    </table>\r
  </div>\r
</div>\r
\r
<!--  MODAL DE CONTESTA\xC7\xC3O REUTILIZ\xC1VEL -->\r
@if (modalDetalhesAberto && contestacaoSelecionada) {\r
  <app-visualizar-contestacao-modal\r
    [contestacao]="contestacaoSelecionada"\r
    (fechar)="fecharModalDetalhes()">\r
  </app-visualizar-contestacao-modal>\r
}\r
`, styles: ['@charset "UTF-8";\n\n/* src/app/pages/contestacoes/analista/contestacao-analista.component/contestacao-analista.component.scss */\n.main-contestacao-card {\n  background: #112217 !important;\n  border: 1px solid #1e3827 !important;\n  border-radius: 12px !important;\n  padding: 20px !important;\n  position: relative !important;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15) !important;\n}\n.main-contestacao-card .subtext {\n  font-size: 12px !important;\n  color: #94a3b8 !important;\n  display: block !important;\n  margin-top: 2px !important;\n}\n.filtros-bar .input-group {\n  display: flex !important;\n  align-items: center !important;\n  gap: 6px !important;\n}\n.filtros-bar .input-group label {\n  font-size: 12px !important;\n  color: #86efac !important;\n  font-weight: 700 !important;\n}\n.filtros-bar .input-group .input-date,\n.filtros-bar .input-group .select-status {\n  background: #0b1a10 !important;\n  border: 1px solid #1e3827 !important;\n  color: #f1f5f9 !important;\n  padding: 6px 10px !important;\n  border-radius: 6px !important;\n  font-size: 12px !important;\n  outline: none !important;\n}\n.filtros-bar .input-group .input-date:focus,\n.filtros-bar .input-group .select-status:focus {\n  border-color: #4ade80 !important;\n}\n.filtros-bar .btn-filtrar {\n  background: #166534 !important;\n  color: #ffffff !important;\n  border: none !important;\n  padding: 7px 14px !important;\n  border-radius: 6px !important;\n  font-size: 12px !important;\n  font-weight: 700 !important;\n  cursor: pointer !important;\n}\n.filtros-bar .btn-filtrar:hover {\n  background: #22c55e !important;\n}\n.filtros-bar .btn-limpar {\n  background: transparent !important;\n  color: #94a3b8 !important;\n  border: 1px solid #1e3827 !important;\n  padding: 7px 12px !important;\n  border-radius: 6px !important;\n  font-size: 12px !important;\n  cursor: pointer !important;\n}\n.filtros-bar .btn-limpar:hover {\n  color: #ffffff !important;\n}\n.table-responsive-wrapper {\n  max-height: 400px !important;\n  overflow-y: auto !important;\n  margin-top: 16px !important;\n}\n.table-responsive-wrapper::-webkit-scrollbar {\n  width: 6px;\n  height: 6px;\n}\n.table-responsive-wrapper::-webkit-scrollbar-track {\n  background: #0b1a10;\n}\n.table-responsive-wrapper::-webkit-scrollbar-thumb {\n  background: #1e3827;\n  border-radius: 4px;\n}\n.dashboard-table {\n  width: 100% !important;\n  border-collapse: collapse !important;\n}\n.dashboard-table th {\n  position: sticky !important;\n  top: 0 !important;\n  background: #112217 !important;\n  color: #86efac !important;\n  font-size: 11px !important;\n  text-transform: uppercase !important;\n  padding: 12px 10px !important;\n  border-bottom: 2px solid #1e3827 !important;\n  z-index: 2 !important;\n}\n.dashboard-table td {\n  padding: 12px 10px !important;\n  border-bottom: 1px solid #183321 !important;\n  color: #e2e8f0 !important;\n  font-size: 13px !important;\n}\n.dashboard-table tr:hover td {\n  background: #162c1e !important;\n}\n.dashboard-table .badge {\n  padding: 3px 10px !important;\n  border-radius: 6px !important;\n  font-size: 11px !important;\n  font-weight: 800 !important;\n}\n.dashboard-table .badge.dot-concluido {\n  background: #14532d !important;\n  color: #86efac !important;\n}\n.dashboard-table .badge.dot-andamento {\n  background: #78350f !important;\n  color: #fde68a !important;\n}\n.dashboard-table .badge.dot-nao-conforme {\n  background: #881337 !important;\n  color: #fecdd3 !important;\n}\n.dashboard-table .badge.dot-pendente {\n  background: #1e293b !important;\n  color: #cbd5e1 !important;\n}\n.icon-green {\n  color: #4ade80 !important;\n}\n.ia-loading-overlay {\n  position: absolute !important;\n  inset: 0 !important;\n  background: rgba(17, 34, 23, 0.85) !important;\n  display: flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  z-index: 10 !important;\n}\n.card-header {\n  display: flex !important;\n  flex-direction: row !important;\n  justify-content: space-between !important;\n  align-items: flex-start !important;\n  flex-wrap: wrap !important;\n  gap: 16px !important;\n  width: 100% !important;\n  margin-bottom: 20px !important;\n}\n.card-header .header-title-container {\n  display: flex !important;\n  flex-direction: column !important;\n}\n.card-header .header-title-container .card-title-custom {\n  font-size: 18px !important;\n  font-weight: 800 !important;\n  color: #f1f5f9 !important;\n  margin: 0 !important;\n  letter-spacing: -0.01em !important;\n}\n.card-header .header-title-container .subtext {\n  font-size: 12.5px !important;\n  color: #94a3b8 !important;\n  margin-top: 4px !important;\n}\n.filtros-bar {\n  display: flex !important;\n  flex-direction: row !important;\n  align-items: center !important;\n  flex-wrap: wrap !important;\n  gap: 12px !important;\n}\n.filtros-bar .input-group {\n  display: flex !important;\n  align-items: center !important;\n  gap: 8px !important;\n}\n.filtros-bar .input-group label {\n  font-size: 12.5px !important;\n  color: #86efac !important;\n  font-weight: 700 !important;\n  white-space: nowrap !important;\n}\n.filtros-bar .input-group .input-date,\n.filtros-bar .input-group .select-status {\n  height: 36px !important;\n  background-color: #0b1a10 !important;\n  border: 1px solid #1e3827 !important;\n  color: #ffffff !important;\n  padding: 0 12px !important;\n  border-radius: 6px !important;\n  font-size: 13px !important;\n  font-family: inherit !important;\n  outline: none !important;\n  box-sizing: border-box !important;\n}\n.filtros-bar .input-group .input-date::-webkit-calendar-picker-indicator,\n.filtros-bar .input-group .select-status::-webkit-calendar-picker-indicator {\n  filter: invert(1) sepia(1) saturate(5) hue-rotate(90deg) !important;\n  cursor: pointer !important;\n}\n.filtros-bar .input-group .input-date:focus,\n.filtros-bar .input-group .select-status:focus {\n  border-color: #4ade80 !important;\n  box-shadow: 0 0 0 2px rgba(74, 222, 128, 0.15) !important;\n}\n.filtros-bar .input-group .select-status {\n  min-width: 150px !important;\n  cursor: pointer !important;\n}\n.filtros-bar .input-group .select-status option {\n  background-color: #0b1a10 !important;\n  color: #ffffff !important;\n}\n.filtros-bar .btn-filtrar {\n  height: 36px !important;\n  background-color: #166534 !important;\n  color: #ffffff !important;\n  border: 1px solid #15803d !important;\n  padding: 0 16px !important;\n  border-radius: 6px !important;\n  font-size: 12.5px !important;\n  font-weight: 700 !important;\n  cursor: pointer !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  transition: all 0.2s ease-in-out !important;\n}\n.filtros-bar .btn-filtrar:hover {\n  background-color: #15803d !important;\n  border-color: #22c55e !important;\n}\n.filtros-bar .btn-limpar {\n  height: 36px !important;\n  background-color: transparent !important;\n  color: #cbd5e1 !important;\n  border: 1px solid #1e3827 !important;\n  padding: 0 14px !important;\n  border-radius: 6px !important;\n  font-size: 12.5px !important;\n  font-weight: 600 !important;\n  cursor: pointer !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  transition: all 0.2s ease-in-out !important;\n}\n.filtros-bar .btn-limpar:hover {\n  background-color: rgba(255, 255, 255, 0.05) !important;\n  color: #ffffff !important;\n  border-color: #334155 !important;\n}\n/*# sourceMappingURL=contestacao-analista.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ContestacaoAnalistaComponent, { className: "ContestacaoAnalistaComponent", filePath: "src/app/pages/contestacoes/analista/contestacao-analista.component/contestacao-analista.component.ts", lineNumber: 30 });
})();
export {
  ContestacaoAnalistaComponent
};
//# sourceMappingURL=chunk-LFHVCOLT.mjs.map
