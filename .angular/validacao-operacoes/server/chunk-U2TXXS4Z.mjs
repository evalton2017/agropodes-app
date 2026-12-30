import './polyfills.server.mjs';
import {
  VisualizarContestacaoModalComponent
} from "./chunk-JERG3QXZ.mjs";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-UNTWUXNM.mjs";
import {
  ContestacaoService
} from "./chunk-SCBVPY54.mjs";
import "./chunk-GYQIIFLQ.mjs";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-RR6GWJ4R.mjs";
import {
  MatIcon,
  MatIconModule
} from "./chunk-EL4POW7A.mjs";
import {
  MatButtonModule
} from "./chunk-ELVNU3AU.mjs";
import "./chunk-GJ5EGX2Z.mjs";
import {
  CommonModule,
  DatePipe,
  DecimalPipe
} from "./chunk-UNMJMLMA.mjs";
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
  ɵɵpipeBind2,
  ɵɵpipeBind3,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-W6DPN5J2.mjs";
import "./chunk-ML5XS5HX.mjs";

// src/app/pages/contestacoes/analista/aprovacoes-analista.component/aprovacoes-analista.component.ts
var _forTrack0 = ($index, $item) => $item.id_contestacao;
var _forTrack1 = ($index, $item) => $item.name;
function AprovacoesAnalistaComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275element(1, "mat-spinner", 12);
    \u0275\u0275elementEnd();
  }
}
function AprovacoesAnalistaComponent_For_30_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td", 13);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 14);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 15);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td", 15);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td", 16);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "td", 17)(15, "div", 18)(16, "button", 19);
    \u0275\u0275listener("click", function AprovacoesAnalistaComponent_For_30_Template_button_click_16_listener() {
      const item_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.visualizarMapa(item_r3));
    });
    \u0275\u0275elementStart(17, "mat-icon");
    \u0275\u0275text(18, "map");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "button", 20);
    \u0275\u0275listener("click", function AprovacoesAnalistaComponent_For_30_Template_button_click_19_listener() {
      const item_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.abrirModalParecer(item_r3, "DEFERIDO"));
    });
    \u0275\u0275elementStart(20, "mat-icon");
    \u0275\u0275text(21, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275text(22, " Deferir ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "button", 21);
    \u0275\u0275listener("click", function AprovacoesAnalistaComponent_For_30_Template_button_click_23_listener() {
      const item_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.abrirModalParecer(item_r3, "INDEFERIDO"));
    });
    \u0275\u0275elementStart(24, "mat-icon");
    \u0275\u0275text(25, "cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275text(26, " Indeferir ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r3.codigo_car);
    \u0275\u0275advance();
    \u0275\u0275property("title", item_r3.nome_produtor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r3.nome_produtor);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind3(7, 6, item_r3.tamanho_area_demarcada_ha, "1.2-2", "pt-BR"), " ha");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind3(10, 10, item_r3.tamanho_area_detectada_ha || 0, "1.2-2", "pt-BR"), " ha");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(13, 14, item_r3.data_criacao, "dd/MM/yyyy HH:mm"));
  }
}
function AprovacoesAnalistaComponent_ForEmpty_31_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 22);
    \u0275\u0275text(2, "Nenhuma contesta\xE7\xE3o pendente de aprova\xE7\xE3o no momento.");
    \u0275\u0275elementEnd()();
  }
}
function AprovacoesAnalistaComponent_ForEmpty_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, AprovacoesAnalistaComponent_ForEmpty_31_Conditional_0_Template, 3, 0, "tr");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275conditional(!ctx_r0.carregando() ? 0 : -1);
  }
}
function AprovacoesAnalistaComponent_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-visualizar-contestacao-modal", 23);
    \u0275\u0275listener("fechar", function AprovacoesAnalistaComponent_Conditional_32_Template_app_visualizar_contestacao_modal_fechar_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.fecharModalMapa());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("contestacao", ctx_r0.contestacaoSelecionada);
  }
}
function AprovacoesAnalistaComponent_Conditional_33_Conditional_34_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 43)(1, "span", 44)(2, "mat-icon");
    \u0275\u0275text(3, "attach_file");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 45);
    \u0275\u0275listener("click", function AprovacoesAnalistaComponent_Conditional_33_Conditional_34_For_2_Template_button_click_5_listener() {
      const \u0275$index_165_r7 = \u0275\u0275restoreView(_r6).$index;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.removerArquivo(\u0275$index_165_r7));
    });
    \u0275\u0275elementStart(6, "mat-icon");
    \u0275\u0275text(7, "close");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const file_r8 = ctx.$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", file_r8.name);
  }
}
function AprovacoesAnalistaComponent_Conditional_33_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 38);
    \u0275\u0275repeaterCreate(1, AprovacoesAnalistaComponent_Conditional_33_Conditional_34_For_2_Template, 8, 1, "li", 43, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.arquivosSelecionados);
  }
}
function AprovacoesAnalistaComponent_Conditional_33_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 42);
  }
}
function AprovacoesAnalistaComponent_Conditional_33_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon");
    \u0275\u0275text(1, "send");
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" Confirmar ", ctx_r0.statusDecisao === "DEFERIDO" ? "Deferimento" : "Indeferimento", " ");
  }
}
function AprovacoesAnalistaComponent_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 24);
    \u0275\u0275listener("click", function AprovacoesAnalistaComponent_Conditional_33_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.fecharModalParecer());
    });
    \u0275\u0275elementStart(1, "div", 25);
    \u0275\u0275listener("click", function AprovacoesAnalistaComponent_Conditional_33_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r5);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 26)(3, "div", 27)(4, "mat-icon");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "h2");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "button", 28);
    \u0275\u0275listener("click", function AprovacoesAnalistaComponent_Conditional_33_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.fecharModalParecer());
    });
    \u0275\u0275elementStart(9, "mat-icon");
    \u0275\u0275text(10, "close");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "div", 29)(12, "div", 30)(13, "span")(14, "strong");
    \u0275\u0275text(15, "CAR:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "span")(18, "strong");
    \u0275\u0275text(19, "Produtor:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 31)(22, "label", 32);
    \u0275\u0275text(23, "Parecer T\xE9cnico Fundamentado *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "textarea", 33);
    \u0275\u0275twoWayListener("ngModelChange", function AprovacoesAnalistaComponent_Conditional_33_Template_textarea_ngModelChange_24_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.parecerTexto, $event) || (ctx_r0.parecerTexto = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 34)(26, "label", 32);
    \u0275\u0275text(27, "Anexar Documentos ou Fotos Comprobat\xF3rias");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "div", 35)(29, "input", 36);
    \u0275\u0275listener("change", function AprovacoesAnalistaComponent_Conditional_33_Template_input_change_29_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onFilesSelected($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "label", 37)(31, "mat-icon");
    \u0275\u0275text(32, "cloud_upload");
    \u0275\u0275elementEnd();
    \u0275\u0275text(33, " Selecionar Arquivos / Fotos ");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(34, AprovacoesAnalistaComponent_Conditional_33_Conditional_34_Template, 3, 0, "ul", 38);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(35, "div", 39)(36, "button", 40);
    \u0275\u0275listener("click", function AprovacoesAnalistaComponent_Conditional_33_Template_button_click_36_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.fecharModalParecer());
    });
    \u0275\u0275text(37, "Cancelar");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "button", 41);
    \u0275\u0275listener("click", function AprovacoesAnalistaComponent_Conditional_33_Template_button_click_38_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.submeterParecer());
    });
    \u0275\u0275conditionalCreate(39, AprovacoesAnalistaComponent_Conditional_33_Conditional_39_Template, 1, 0, "mat-spinner", 42)(40, AprovacoesAnalistaComponent_Conditional_33_Conditional_40_Template, 3, 1);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275classProp("icon-deferir", ctx_r0.statusDecisao === "DEFERIDO")("icon-indeferir", ctx_r0.statusDecisao === "INDEFERIDO");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.statusDecisao === "DEFERIDO" ? "gavel" : "block", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", ctx_r0.statusDecisao === "DEFERIDO" ? "Deferimento" : "Indeferimento", " - Contesta\xE7\xE3o #", ctx_r0.contestacaoSelecionada.id_contestacao);
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", ctx_r0.contestacaoSelecionada.codigo_car);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r0.contestacaoSelecionada.nome_produtor);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.parecerTexto);
    \u0275\u0275advance(10);
    \u0275\u0275conditional(ctx_r0.arquivosSelecionados.length > 0 ? 34 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275classProp("bg-deferir", ctx_r0.statusDecisao === "DEFERIDO")("bg-indeferir", ctx_r0.statusDecisao === "INDEFERIDO");
    \u0275\u0275property("disabled", ctx_r0.processandoParecer());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.processandoParecer() ? 39 : 40);
  }
}
var AprovacoesAnalistaComponent = class _AprovacoesAnalistaComponent {
  contestacaoService = inject(ContestacaoService);
  pendentes = signal([], ...ngDevMode ? [{ debugName: "pendentes" }] : []);
  carregando = signal(false, ...ngDevMode ? [{ debugName: "carregando" }] : []);
  processandoParecer = signal(false, ...ngDevMode ? [{ debugName: "processandoParecer" }] : []);
  // Controle de Modais
  modalMapaAberto = false;
  modalParecerAberto = false;
  contestacaoSelecionada = null;
  // Formulário de Parecer
  parecerTexto = "";
  statusDecisao = "DEFERIDO";
  arquivosSelecionados = [];
  ngOnInit() {
    this.carregarPendentes();
  }
  carregarPendentes() {
    this.carregando.set(true);
    this.contestacaoService.obterAprovacoesPendentes().subscribe({
      next: (dados) => {
        this.pendentes.set(dados);
        this.carregando.set(false);
      },
      error: (err) => {
        console.error("Erro ao buscar aprova\xE7\xF5es pendentes:", err);
        this.carregando.set(false);
      }
    });
  }
  visualizarMapa(item) {
    this.carregando.set(true);
    this.contestacaoService.obterDetalhesContestacao(item.id_contestacao).subscribe({
      next: (detalhes) => {
        this.contestacaoSelecionada = detalhes;
        this.modalMapaAberto = true;
        this.carregando.set(false);
      },
      error: () => {
        this.contestacaoSelecionada = item;
        this.modalMapaAberto = true;
        this.carregando.set(false);
      }
    });
  }
  fecharModalMapa() {
    this.modalMapaAberto = false;
    this.contestacaoSelecionada = null;
  }
  abrirModalParecer(item, acao) {
    this.contestacaoSelecionada = item;
    this.statusDecisao = acao;
    this.parecerTexto = "";
    this.arquivosSelecionados = [];
    this.modalParecerAberto = true;
  }
  fecharModalParecer() {
    this.modalParecerAberto = false;
    this.contestacaoSelecionada = null;
    this.arquivosSelecionados = [];
  }
  onFilesSelected(event) {
    const input = event.target;
    if (input.files) {
      this.arquivosSelecionados = Array.from(input.files);
    }
  }
  removerArquivo(index) {
    this.arquivosSelecionados.splice(index, 1);
  }
  submeterParecer() {
    if (!this.contestacaoSelecionada)
      return;
    if (!this.parecerTexto.trim()) {
      alert("Por favor, informe a fundamenta\xE7\xE3o/parecer t\xE9cnico.");
      return;
    }
    this.processandoParecer.set(true);
    this.contestacaoService.enviarParecerAnalistaMultipart(this.contestacaoSelecionada.id_contestacao, this.parecerTexto, this.statusDecisao, this.arquivosSelecionados).subscribe({
      next: () => {
        this.processandoParecer.set(false);
        this.fecharModalParecer();
        this.carregarPendentes();
      },
      error: (err) => {
        console.error("Erro ao enviar parecer:", err);
        this.processandoParecer.set(false);
        alert("Ocorreu um erro ao processar o parecer do analista.");
      }
    });
  }
  static \u0275fac = function AprovacoesAnalistaComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AprovacoesAnalistaComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AprovacoesAnalistaComponent, selectors: [["app-aprovacoes-analista"]], decls: 34, vars: 4, consts: [[1, "dashboard-card", "main-aprovacoes-card"], [1, "ia-loading-overlay"], [1, "card-header"], [1, "header-title-container"], [1, "card-title-custom"], [1, "subtext"], [1, "btn-refresh", 3, "click"], [1, "table-responsive-wrapper"], [1, "dashboard-table"], [1, "text-center"], [3, "contestacao"], [1, "modal-backdrop"], ["diameter", "35"], [1, "td-codigo", "font-mono"], [1, "td-produtor", 3, "title"], [1, "td-area"], [1, "td-data"], [1, "td-acoes", "text-center"], [1, "flex", "items-center", "justify-center", "gap-2"], ["type", "button", "title", "Ver Mapa e Detalhes", 1, "btn-acao", "btn-detalhar", 3, "click"], ["type", "button", "title", "Deferir Contesta\xE7\xE3o", 1, "btn-acao", "btn-deferir", 3, "click"], ["type", "button", "title", "Indeferir Contesta\xE7\xE3o", 1, "btn-acao", "btn-indeferir", 3, "click"], ["colspan", "6", 1, "empty-row"], [3, "fechar", "contestacao"], [1, "modal-backdrop", 3, "click"], [1, "modal-container-florestal", 3, "click"], [1, "modal-header"], [1, "flex", "items-center", "gap-2"], [1, "btn-close", 3, "click"], [1, "modal-body"], [1, "info-resumo", "mb-3"], [1, "field-group"], [1, "label-florestal"], ["rows", "4", "placeholder", "Digite o parecer t\xE9cnico detalhando a motiva\xE7\xE3o da decis\xE3o...", 1, "textarea-florestal", 3, "ngModelChange", "ngModel"], [1, "field-group", "mt-4"], [1, "file-dropzone"], ["type", "file", "multiple", "", "id", "fileInput", 1, "hidden-file-input", 3, "change"], ["for", "fileInput", 1, "btn-choose-files"], [1, "file-list", "mt-2"], [1, "modal-footer"], [1, "btn-secundario", 3, "click"], [1, "btn-primario", 3, "click", "disabled"], ["diameter", "18"], [1, "file-item"], [1, "file-name"], ["type", "button", 1, "btn-remove-file", 3, "click"]], template: function AprovacoesAnalistaComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275conditionalCreate(1, AprovacoesAnalistaComponent_Conditional_1_Template, 2, 0, "div", 1);
      \u0275\u0275elementStart(2, "div", 2)(3, "div", 3)(4, "h3", 4);
      \u0275\u0275text(5, "Fila de Aprova\xE7\xF5es Pendentes");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "span", 5);
      \u0275\u0275text(7, "Contesta\xE7\xF5es aguardando avalia\xE7\xE3o e parecer t\xE9cnico do analista");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(8, "button", 6);
      \u0275\u0275listener("click", function AprovacoesAnalistaComponent_Template_button_click_8_listener() {
        return ctx.carregarPendentes();
      });
      \u0275\u0275elementStart(9, "mat-icon");
      \u0275\u0275text(10, "refresh");
      \u0275\u0275elementEnd();
      \u0275\u0275text(11, " Atualizar Lista ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(12, "div", 7)(13, "table", 8)(14, "thead")(15, "tr")(16, "th");
      \u0275\u0275text(17, "C\xF3digo CAR");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "th");
      \u0275\u0275text(19, "Produtor");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "th");
      \u0275\u0275text(21, "\xC1rea Demarcada");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "th");
      \u0275\u0275text(23, "\xC1rea Detectada");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "th");
      \u0275\u0275text(25, "Data Solicita\xE7\xE3o");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "th", 9);
      \u0275\u0275text(27, "A\xE7\xF5es de An\xE1lise");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(28, "tbody");
      \u0275\u0275repeaterCreate(29, AprovacoesAnalistaComponent_For_30_Template, 27, 17, "tr", null, _forTrack0, false, AprovacoesAnalistaComponent_ForEmpty_31_Template, 1, 1);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275conditionalCreate(32, AprovacoesAnalistaComponent_Conditional_32_Template, 1, 1, "app-visualizar-contestacao-modal", 10);
      \u0275\u0275conditionalCreate(33, AprovacoesAnalistaComponent_Conditional_33_Template, 41, 17, "div", 11);
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.carregando() ? 1 : -1);
      \u0275\u0275advance(28);
      \u0275\u0275repeater(ctx.pendentes());
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.modalMapaAberto && ctx.contestacaoSelecionada ? 32 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.modalParecerAberto && ctx.contestacaoSelecionada ? 33 : -1);
    }
  }, dependencies: [
    CommonModule,
    FormsModule,
    DefaultValueAccessor,
    NgControlStatus,
    NgModel,
    MatIconModule,
    MatIcon,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatProgressSpinner,
    VisualizarContestacaoModalComponent,
    DecimalPipe,
    DatePipe
  ], styles: ['@charset "UTF-8";\n\n\n\n.main-aprovacoes-card[_ngcontent-%COMP%] {\n  position: relative !important;\n  background: #112217 !important;\n  border: 1px solid #1e3827 !important;\n  border-radius: 12px !important;\n  padding: 24px !important;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2) !important;\n  box-sizing: border-box !important;\n}\n.main-aprovacoes-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%] {\n  display: flex !important;\n  flex-direction: row !important;\n  justify-content: space-between !important;\n  align-items: center !important;\n  width: 100% !important;\n  margin-bottom: 24px !important;\n}\n.main-aprovacoes-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .header-title-container[_ngcontent-%COMP%] {\n  display: flex !important;\n  flex-direction: column !important;\n}\n.main-aprovacoes-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .header-title-container[_ngcontent-%COMP%]   .card-title-custom[_ngcontent-%COMP%] {\n  font-size: 18px !important;\n  font-weight: 800 !important;\n  color: #f1f5f9 !important;\n  margin: 0 !important;\n  letter-spacing: -0.01em !important;\n}\n.main-aprovacoes-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .header-title-container[_ngcontent-%COMP%]   .subtext[_ngcontent-%COMP%] {\n  font-size: 12.5px !important;\n  color: #94a3b8 !important;\n  margin-top: 4px !important;\n}\n.main-aprovacoes-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .btn-refresh[_ngcontent-%COMP%], \n.main-aprovacoes-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .btn-atualizar[_ngcontent-%COMP%] {\n  background-color: #0b1a10 !important;\n  border: 1px solid #1e3827 !important;\n  color: #86efac !important;\n  padding: 8px 14px !important;\n  border-radius: 6px !important;\n  cursor: pointer !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  gap: 6px !important;\n  font-size: 12.5px !important;\n  font-weight: 700 !important;\n  transition: all 0.2s ease-in-out !important;\n}\n.main-aprovacoes-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .btn-refresh[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%], \n.main-aprovacoes-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .btn-atualizar[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px !important;\n  width: 18px !important;\n  height: 18px !important;\n  line-height: 18px !important;\n  color: #4ade80 !important;\n}\n.main-aprovacoes-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .btn-refresh[_ngcontent-%COMP%]:hover, \n.main-aprovacoes-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .btn-atualizar[_ngcontent-%COMP%]:hover {\n  background-color: #162c1e !important;\n  border-color: #4ade80 !important;\n  color: #ffffff !important;\n}\n.table-responsive-wrapper[_ngcontent-%COMP%] {\n  width: 100% !important;\n  overflow-x: auto !important;\n  box-sizing: border-box !important;\n}\n.dashboard-table[_ngcontent-%COMP%] {\n  width: 100% !important;\n  border-collapse: collapse !important;\n  text-align: left !important;\n  font-size: 13px !important;\n}\n.dashboard-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background-color: #0b1a10 !important;\n  color: #86efac !important;\n  font-weight: 800 !important;\n  font-size: 11.5px !important;\n  text-transform: uppercase !important;\n  letter-spacing: 0.05em !important;\n  padding: 12px 14px !important;\n  border-bottom: 2px solid #1e3827 !important;\n  white-space: nowrap !important;\n}\n.dashboard-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 14px !important;\n  border-bottom: 1px solid #183321 !important;\n  color: #e2e8f0 !important;\n  vertical-align: middle !important;\n}\n.dashboard-table[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover   td[_ngcontent-%COMP%] {\n  background-color: #162c1e !important;\n}\n.dashboard-table[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child   td[_ngcontent-%COMP%] {\n  border-bottom: none !important;\n}\n.td-codigo[_ngcontent-%COMP%] {\n  font-family:\n    "JetBrains Mono",\n    monospace,\n    Roboto !important;\n  font-weight: 700 !important;\n  color: #ffffff !important;\n  min-width: 220px !important;\n}\n.td-produtor[_ngcontent-%COMP%] {\n  min-width: 120px !important;\n  color: #cbd5e1 !important;\n}\n.td-area[_ngcontent-%COMP%] {\n  min-width: 100px !important;\n  font-weight: 600 !important;\n}\n.td-acoes[_ngcontent-%COMP%] {\n  min-width: 230px !important;\n  text-align: center !important;\n}\n.td-acoes[_ngcontent-%COMP%]   div[_ngcontent-%COMP%], \n.td-acoes[_ngcontent-%COMP%]   .flex[_ngcontent-%COMP%] {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  gap: 8px !important;\n  width: auto !important;\n}\n.dashboard-table[_ngcontent-%COMP%]   button.btn-acao[_ngcontent-%COMP%], \nbutton.btn-acao[_ngcontent-%COMP%] {\n  height: 34px !important;\n  padding: 0 12px !important;\n  border-radius: 6px !important;\n  font-size: 12px !important;\n  font-weight: 700 !important;\n  cursor: pointer !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  gap: 6px !important;\n  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2) !important;\n  transition: all 0.2s ease-in-out !important;\n  margin-right: 8px !important;\n}\n.dashboard-table[_ngcontent-%COMP%]   button.btn-acao[_ngcontent-%COMP%]:last-child, \nbutton.btn-acao[_ngcontent-%COMP%]:last-child {\n  margin-right: 0 !important;\n}\n.dashboard-table[_ngcontent-%COMP%]   button.btn-acao[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%], \nbutton.btn-acao[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 16px !important;\n  width: 16px !important;\n  height: 16px !important;\n  line-height: 16px !important;\n  margin: 0 !important;\n}\n.dashboard-table[_ngcontent-%COMP%]   button.btn-acao.btn-detalhar[_ngcontent-%COMP%], \nbutton.btn-acao.btn-detalhar[_ngcontent-%COMP%] {\n  background-color: #0b1a10 !important;\n  border: 1px solid #1e3827 !important;\n  color: #86efac !important;\n  padding: 0 10px !important;\n}\n.dashboard-table[_ngcontent-%COMP%]   button.btn-acao.btn-detalhar[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%], \nbutton.btn-acao.btn-detalhar[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #4ade80 !important;\n}\n.dashboard-table[_ngcontent-%COMP%]   button.btn-acao.btn-detalhar[_ngcontent-%COMP%]:hover, \nbutton.btn-acao.btn-detalhar[_ngcontent-%COMP%]:hover {\n  background-color: #162c1e !important;\n  border-color: #4ade80 !important;\n  color: #ffffff !important;\n}\n.dashboard-table[_ngcontent-%COMP%]   button.btn-acao.btn-deferir[_ngcontent-%COMP%], \nbutton.btn-acao.btn-deferir[_ngcontent-%COMP%] {\n  background-color: #166534 !important;\n  color: #ffffff !important;\n  border: 1px solid #15803d !important;\n}\n.dashboard-table[_ngcontent-%COMP%]   button.btn-acao.btn-deferir[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%], \nbutton.btn-acao.btn-deferir[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #86efac !important;\n}\n.dashboard-table[_ngcontent-%COMP%]   button.btn-acao.btn-deferir[_ngcontent-%COMP%]:hover, \nbutton.btn-acao.btn-deferir[_ngcontent-%COMP%]:hover {\n  background-color: #22c55e !important;\n  border-color: #4ade80 !important;\n}\n.dashboard-table[_ngcontent-%COMP%]   button.btn-acao.btn-indeferir[_ngcontent-%COMP%], \nbutton.btn-acao.btn-indeferir[_ngcontent-%COMP%] {\n  background-color: #9f1239 !important;\n  color: #ffffff !important;\n  border: 1px solid #be123c !important;\n}\n.dashboard-table[_ngcontent-%COMP%]   button.btn-acao.btn-indeferir[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%], \nbutton.btn-acao.btn-indeferir[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #fecdd3 !important;\n}\n.dashboard-table[_ngcontent-%COMP%]   button.btn-acao.btn-indeferir[_ngcontent-%COMP%]:hover, \nbutton.btn-acao.btn-indeferir[_ngcontent-%COMP%]:hover {\n  background-color: #f43f5e !important;\n  border-color: #fb7185 !important;\n}\n.empty-row[_ngcontent-%COMP%] {\n  text-align: center !important;\n  color: #94a3b8 !important;\n  padding: 32px !important;\n  font-style: italic !important;\n}\n.ia-loading-overlay[_ngcontent-%COMP%] {\n  position: absolute !important;\n  inset: 0 !important;\n  background: rgba(17, 34, 23, 0.85) !important;\n  -webkit-backdrop-filter: blur(2px) !important;\n  backdrop-filter: blur(2px) !important;\n  display: flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  z-index: 10 !important;\n  border-radius: 12px !important;\n}\n.modal-backdrop[_ngcontent-%COMP%] {\n  position: fixed !important;\n  top: 0 !important;\n  left: 0 !important;\n  width: 100vw !important;\n  height: 100vh !important;\n  background: rgba(0, 0, 0, 0.8) !important;\n  -webkit-backdrop-filter: blur(4px) !important;\n  backdrop-filter: blur(4px) !important;\n  display: flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  z-index: 99999 !important;\n  padding: 20px !important;\n  box-sizing: border-box !important;\n}\n.modal-container-florestal[_ngcontent-%COMP%] {\n  background: #0f231b !important;\n  border: 1px solid rgba(46, 125, 50, 0.4) !important;\n  border-radius: 12px !important;\n  width: 100% !important;\n  max-width: 580px !important;\n  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.7) !important;\n  display: flex !important;\n  flex-direction: column !important;\n  overflow: hidden !important;\n  color: #e2e8f0 !important;\n}\n.modal-container-florestal[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%] {\n  background: #142e23 !important;\n  padding: 16px 20px !important;\n  border-bottom: 1px solid rgba(46, 125, 50, 0.3) !important;\n  display: flex !important;\n  align-items: center !important;\n  justify-content: space-between !important;\n}\n.modal-container-florestal[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0 !important;\n  font-size: 1.1rem !important;\n  font-weight: 700 !important;\n  color: #ffffff !important;\n}\n.modal-container-florestal[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px !important;\n  width: 20px !important;\n  height: 20px !important;\n}\n.modal-container-florestal[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   mat-icon.icon-deferir[_ngcontent-%COMP%] {\n  color: #4ade80 !important;\n}\n.modal-container-florestal[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   mat-icon.icon-indeferir[_ngcontent-%COMP%] {\n  color: #f87171 !important;\n}\n.modal-container-florestal[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .btn-close[_ngcontent-%COMP%] {\n  background: transparent !important;\n  border: none !important;\n  color: #94a3b8 !important;\n  cursor: pointer !important;\n  padding: 4px !important;\n  border-radius: 4px !important;\n  display: flex !important;\n  align-items: center !important;\n}\n.modal-container-florestal[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .btn-close[_ngcontent-%COMP%]:hover {\n  color: #ffffff !important;\n  background: rgba(255, 255, 255, 0.1) !important;\n}\n.modal-container-florestal[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%] {\n  padding: 20px !important;\n  display: flex !important;\n  flex-direction: column !important;\n}\n.modal-container-florestal[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .info-resumo[_ngcontent-%COMP%] {\n  background: #07160f !important;\n  border: 1px solid rgba(255, 255, 255, 0.08) !important;\n  padding: 10px 14px !important;\n  border-radius: 6px !important;\n  display: flex !important;\n  flex-direction: column !important;\n  gap: 4px !important;\n  font-size: 0.82rem !important;\n  color: #cbd5e1 !important;\n}\n.modal-container-florestal[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .info-resumo[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #ffffff !important;\n}\n.modal-container-florestal[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .field-group[_ngcontent-%COMP%] {\n  display: flex !important;\n  flex-direction: column !important;\n  gap: 6px !important;\n}\n.modal-container-florestal[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .field-group[_ngcontent-%COMP%]   .label-florestal[_ngcontent-%COMP%] {\n  font-size: 0.8rem !important;\n  font-weight: 600 !important;\n  color: #cbd5e1 !important;\n}\n.modal-container-florestal[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .field-group[_ngcontent-%COMP%]   .textarea-florestal[_ngcontent-%COMP%] {\n  width: 100% !important;\n  background: #07160f !important;\n  border: 1px solid rgba(46, 125, 50, 0.4) !important;\n  border-radius: 6px !important;\n  padding: 10px 12px !important;\n  color: #ffffff !important;\n  font-size: 0.88rem !important;\n  resize: vertical !important;\n  outline: none !important;\n  box-sizing: border-box !important;\n}\n.modal-container-florestal[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .field-group[_ngcontent-%COMP%]   .textarea-florestal[_ngcontent-%COMP%]:focus {\n  border-color: #4ade80 !important;\n  box-shadow: 0 0 0 2px rgba(74, 222, 128, 0.15) !important;\n}\n.modal-container-florestal[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .file-dropzone[_ngcontent-%COMP%]   .hidden-file-input[_ngcontent-%COMP%] {\n  display: none !important;\n}\n.modal-container-florestal[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .file-dropzone[_ngcontent-%COMP%]   .btn-choose-files[_ngcontent-%COMP%] {\n  background: #07160f !important;\n  border: 1px dashed rgba(74, 222, 128, 0.4) !important;\n  color: #cbd5e1 !important;\n  padding: 10px 14px !important;\n  border-radius: 6px !important;\n  font-size: 0.82rem !important;\n  font-weight: 600 !important;\n  cursor: pointer !important;\n  display: flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  gap: 8px !important;\n  transition: all 0.2s ease !important;\n}\n.modal-container-florestal[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .file-dropzone[_ngcontent-%COMP%]   .btn-choose-files[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px !important;\n  width: 18px !important;\n  height: 18px !important;\n  color: #4ade80 !important;\n}\n.modal-container-florestal[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .file-dropzone[_ngcontent-%COMP%]   .btn-choose-files[_ngcontent-%COMP%]:hover {\n  border-color: #4ade80 !important;\n  color: #ffffff !important;\n  background: rgba(74, 222, 128, 0.05) !important;\n}\n.modal-container-florestal[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .file-list[_ngcontent-%COMP%] {\n  list-style: none !important;\n  padding: 0 !important;\n  margin: 8px 0 0 0 !important;\n  display: flex !important;\n  flex-direction: column !important;\n  gap: 6px !important;\n}\n.modal-container-florestal[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .file-list[_ngcontent-%COMP%]   .file-item[_ngcontent-%COMP%] {\n  display: flex !important;\n  align-items: center !important;\n  justify-content: space-between !important;\n  background: #07160f !important;\n  border: 1px solid rgba(255, 255, 255, 0.08) !important;\n  padding: 6px 10px !important;\n  border-radius: 4px !important;\n  font-size: 0.78rem !important;\n}\n.modal-container-florestal[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .file-list[_ngcontent-%COMP%]   .file-item[_ngcontent-%COMP%]   .file-name[_ngcontent-%COMP%] {\n  display: flex !important;\n  align-items: center !important;\n  gap: 6px !important;\n  color: #e2e8f0 !important;\n}\n.modal-container-florestal[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .file-list[_ngcontent-%COMP%]   .file-item[_ngcontent-%COMP%]   .file-name[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 14px !important;\n  width: 14px !important;\n  height: 14px !important;\n  color: #4ade80 !important;\n}\n.modal-container-florestal[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .file-list[_ngcontent-%COMP%]   .file-item[_ngcontent-%COMP%]   .btn-remove-file[_ngcontent-%COMP%] {\n  background: none !important;\n  border: none !important;\n  color: #ef4444 !important;\n  cursor: pointer !important;\n  display: flex !important;\n  align-items: center !important;\n  padding: 2px !important;\n}\n.modal-container-florestal[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .file-list[_ngcontent-%COMP%]   .file-item[_ngcontent-%COMP%]   .btn-remove-file[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 14px !important;\n  width: 14px !important;\n  height: 14px !important;\n}\n.modal-container-florestal[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%] {\n  padding: 14px 20px !important;\n  background: #142e23 !important;\n  border-top: 1px solid rgba(46, 125, 50, 0.3) !important;\n  display: flex !important;\n  justify-content: flex-end !important;\n  gap: 10px !important;\n}\n.modal-container-florestal[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .btn-secundario[_ngcontent-%COMP%] {\n  background: transparent !important;\n  border: 1px solid rgba(255, 255, 255, 0.2) !important;\n  color: #cbd5e1 !important;\n  padding: 8px 16px !important;\n  border-radius: 6px !important;\n  font-size: 0.85rem !important;\n  font-weight: 600 !important;\n  cursor: pointer !important;\n}\n.modal-container-florestal[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .btn-secundario[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.08) !important;\n  color: #ffffff !important;\n}\n.modal-container-florestal[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .btn-primario[_ngcontent-%COMP%] {\n  padding: 8px 18px !important;\n  border-radius: 6px !important;\n  font-size: 0.85rem !important;\n  font-weight: 700 !important;\n  color: #ffffff !important;\n  border: none !important;\n  cursor: pointer !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  gap: 6px !important;\n  transition: all 0.2s ease !important;\n}\n.modal-container-florestal[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .btn-primario[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 16px !important;\n  width: 16px !important;\n  height: 16px !important;\n}\n.modal-container-florestal[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .btn-primario.bg-deferir[_ngcontent-%COMP%] {\n  background-color: #166534 !important;\n  border: 1px solid #15803d !important;\n}\n.modal-container-florestal[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .btn-primario.bg-deferir[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background-color: #22c55e !important;\n  border-color: #4ade80 !important;\n}\n.modal-container-florestal[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .btn-primario.bg-indeferir[_ngcontent-%COMP%] {\n  background-color: #9f1239 !important;\n  border: 1px solid #be123c !important;\n}\n.modal-container-florestal[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .btn-primario.bg-indeferir[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background-color: #f43f5e !important;\n  border-color: #fb7185 !important;\n}\n.modal-container-florestal[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .btn-primario[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6 !important;\n  cursor: not-allowed !important;\n}\n/*# sourceMappingURL=aprovacoes-analista.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AprovacoesAnalistaComponent, [{
    type: Component,
    args: [{ selector: "app-aprovacoes-analista", standalone: true, imports: [
      CommonModule,
      FormsModule,
      MatIconModule,
      MatButtonModule,
      MatProgressSpinnerModule,
      VisualizarContestacaoModalComponent
    ], template: `<div class="dashboard-card main-aprovacoes-card">\r
  @if (carregando()) {\r
    <div class="ia-loading-overlay">\r
      <mat-spinner diameter="35"></mat-spinner>\r
    </div>\r
  }\r
\r
  <!-- \u{1F3F7}\uFE0F CABE\xC7ALHO DA TELA DE APROVA\xC7\xD5ES -->\r
  <div class="card-header">\r
    <div class="header-title-container">\r
      <h3 class="card-title-custom">Fila de Aprova\xE7\xF5es Pendentes</h3>\r
      <span class="subtext">Contesta\xE7\xF5es aguardando avalia\xE7\xE3o e parecer t\xE9cnico do analista</span>\r
    </div>\r
    <button class="btn-refresh" (click)="carregarPendentes()">\r
      <mat-icon>refresh</mat-icon>\r
      Atualizar Lista\r
    </button>\r
  </div>\r
\r
  <!-- \u{1F4CB} TABELA DE PEND\xCANCIAS -->\r
  <div class="table-responsive-wrapper">\r
    <table class="dashboard-table">\r
      <thead>\r
      <tr>\r
        <th>C\xF3digo CAR</th>\r
        <th>Produtor</th>\r
        <th>\xC1rea Demarcada</th>\r
        <th>\xC1rea Detectada</th>\r
        <th>Data Solicita\xE7\xE3o</th>\r
        <th class="text-center">A\xE7\xF5es de An\xE1lise</th>\r
      </tr>\r
      </thead>\r
      <tbody>\r
        @for (item of pendentes(); track item.id_contestacao) {\r
          <tr>\r
            <td class="td-codigo font-mono">{{ item.codigo_car }}</td>\r
            <td class="td-produtor" [title]="item.nome_produtor">{{ item.nome_produtor }}</td>\r
            <td class="td-area">{{ item.tamanho_area_demarcada_ha | number:'1.2-2':'pt-BR' }} ha</td>\r
            <td class="td-area">{{ (item.tamanho_area_detectada_ha || 0) | number:'1.2-2':'pt-BR' }} ha</td>\r
            <td class="td-data">{{ item.data_criacao | date:'dd/MM/yyyy HH:mm' }}</td>\r
            <td class="td-acoes text-center">\r
              <div class="flex items-center justify-center gap-2">\r
                <!-- Bot\xE3o Ver Mapa/Detalhes -->\r
                <button type="button" class="btn-acao btn-detalhar" (click)="visualizarMapa(item)"\r
                        title="Ver Mapa e Detalhes">\r
                  <mat-icon>map</mat-icon>\r
                </button>\r
\r
                <!-- Bot\xE3o Deferir -->\r
                <button type="button" class="btn-acao btn-deferir" (click)="abrirModalParecer(item, 'DEFERIDO')"\r
                        title="Deferir Contesta\xE7\xE3o">\r
                  <mat-icon>check_circle</mat-icon>\r
                  Deferir\r
                </button>\r
\r
                <!-- Bot\xE3o Indeferir -->\r
                <button type="button" class="btn-acao btn-indeferir" (click)="abrirModalParecer(item, 'INDEFERIDO')"\r
                        title="Indeferir Contesta\xE7\xE3o">\r
                  <mat-icon>cancel</mat-icon>\r
                  Indeferir\r
                </button>\r
\r
              </div>\r
            </td>\r
          </tr>\r
        } @empty {\r
          @if (!carregando()) {\r
            <tr>\r
              <td colspan="6" class="empty-row">Nenhuma contesta\xE7\xE3o pendente de aprova\xE7\xE3o no momento.</td>\r
            </tr>\r
          }\r
        }\r
      </tbody>\r
    </table>\r
  </div>\r
</div>\r
\r
<!-- MODAL DE DETALHES DE MAPA LEAFLET -->\r
@if (modalMapaAberto && contestacaoSelecionada) {\r
  <app-visualizar-contestacao-modal\r
    [contestacao]="contestacaoSelecionada"\r
    (fechar)="fecharModalMapa()">\r
  </app-visualizar-contestacao-modal>\r
}\r
\r
<!-- MODAL DE PARECER E DECIS\xC3O MULTIPART -->\r
@if (modalParecerAberto && contestacaoSelecionada) {\r
  <div class="modal-backdrop" (click)="fecharModalParecer()">\r
    <div class="modal-container-florestal" (click)="$event.stopPropagation()">\r
\r
      <div class="modal-header">\r
        <div class="flex items-center gap-2">\r
          <mat-icon [class.icon-deferir]="statusDecisao === 'DEFERIDO'"\r
                    [class.icon-indeferir]="statusDecisao === 'INDEFERIDO'">\r
            {{ statusDecisao === 'DEFERIDO' ? 'gavel' : 'block' }}\r
          </mat-icon>\r
          <h2>{{ statusDecisao === 'DEFERIDO' ? 'Deferimento' : 'Indeferimento' }} - Contesta\xE7\xE3o\r
            #{{ contestacaoSelecionada.id_contestacao }}</h2>\r
        </div>\r
        <button class="btn-close" (click)="fecharModalParecer()">\r
          <mat-icon>close</mat-icon>\r
        </button>\r
      </div>\r
\r
      <div class="modal-body">\r
        <div class="info-resumo mb-3">\r
          <span><strong>CAR:</strong> {{ contestacaoSelecionada.codigo_car }}</span>\r
          <span><strong>Produtor:</strong> {{ contestacaoSelecionada.nome_produtor }}</span>\r
        </div>\r
\r
        <div class="field-group">\r
          <label class="label-florestal">Parecer T\xE9cnico Fundamentado *</label>\r
          <textarea\r
            [(ngModel)]="parecerTexto"\r
            rows="4"\r
            class="textarea-florestal"\r
            placeholder="Digite o parecer t\xE9cnico detalhando a motiva\xE7\xE3o da decis\xE3o..."></textarea>\r
        </div>\r
\r
        <!-- UPLOAD MULTIPART DE ARQUIVOS/FOTOS -->\r
        <div class="field-group mt-4">\r
          <label class="label-florestal">Anexar Documentos ou Fotos Comprobat\xF3rias</label>\r
          <div class="file-dropzone">\r
            <input type="file" multiple (change)="onFilesSelected($event)" id="fileInput" class="hidden-file-input"/>\r
            <label for="fileInput" class="btn-choose-files">\r
              <mat-icon>cloud_upload</mat-icon>\r
              Selecionar Arquivos / Fotos\r
            </label>\r
          </div>\r
\r
          @if (arquivosSelecionados.length > 0) {\r
            <ul class="file-list mt-2">\r
              @for (file of arquivosSelecionados; track file.name; let i = $index) {\r
                <li class="file-item">\r
                  <span class="file-name"><mat-icon>attach_file</mat-icon>\r
                    {{ file.name }}</span>\r
                  <button type="button" class="btn-remove-file" (click)="removerArquivo(i)">\r
                    <mat-icon>close</mat-icon>\r
                  </button>\r
                </li>\r
              }\r
            </ul>\r
          }\r
        </div>\r
      </div>\r
\r
      <div class="modal-footer">\r
        <button class="btn-secundario" (click)="fecharModalParecer()">Cancelar</button>\r
        <button\r
          class="btn-primario"\r
          [class.bg-deferir]="statusDecisao === 'DEFERIDO'"\r
          [class.bg-indeferir]="statusDecisao === 'INDEFERIDO'"\r
          [disabled]="processandoParecer()"\r
          (click)="submeterParecer()">\r
          @if (processandoParecer()) {\r
            <mat-spinner diameter="18"></mat-spinner>\r
          } @else {\r
            <mat-icon>send</mat-icon> Confirmar {{ statusDecisao === 'DEFERIDO' ? 'Deferimento' : 'Indeferimento' }}\r
          }\r
        </button>\r
      </div>\r
\r
    </div>\r
  </div>\r
}\r
`, styles: ['@charset "UTF-8";\n\n/* src/app/pages/contestacoes/analista/aprovacoes-analista.component/aprovacoes-analista.component.scss */\n.main-aprovacoes-card {\n  position: relative !important;\n  background: #112217 !important;\n  border: 1px solid #1e3827 !important;\n  border-radius: 12px !important;\n  padding: 24px !important;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2) !important;\n  box-sizing: border-box !important;\n}\n.main-aprovacoes-card .card-header {\n  display: flex !important;\n  flex-direction: row !important;\n  justify-content: space-between !important;\n  align-items: center !important;\n  width: 100% !important;\n  margin-bottom: 24px !important;\n}\n.main-aprovacoes-card .card-header .header-title-container {\n  display: flex !important;\n  flex-direction: column !important;\n}\n.main-aprovacoes-card .card-header .header-title-container .card-title-custom {\n  font-size: 18px !important;\n  font-weight: 800 !important;\n  color: #f1f5f9 !important;\n  margin: 0 !important;\n  letter-spacing: -0.01em !important;\n}\n.main-aprovacoes-card .card-header .header-title-container .subtext {\n  font-size: 12.5px !important;\n  color: #94a3b8 !important;\n  margin-top: 4px !important;\n}\n.main-aprovacoes-card .card-header .btn-refresh,\n.main-aprovacoes-card .card-header .btn-atualizar {\n  background-color: #0b1a10 !important;\n  border: 1px solid #1e3827 !important;\n  color: #86efac !important;\n  padding: 8px 14px !important;\n  border-radius: 6px !important;\n  cursor: pointer !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  gap: 6px !important;\n  font-size: 12.5px !important;\n  font-weight: 700 !important;\n  transition: all 0.2s ease-in-out !important;\n}\n.main-aprovacoes-card .card-header .btn-refresh mat-icon,\n.main-aprovacoes-card .card-header .btn-atualizar mat-icon {\n  font-size: 18px !important;\n  width: 18px !important;\n  height: 18px !important;\n  line-height: 18px !important;\n  color: #4ade80 !important;\n}\n.main-aprovacoes-card .card-header .btn-refresh:hover,\n.main-aprovacoes-card .card-header .btn-atualizar:hover {\n  background-color: #162c1e !important;\n  border-color: #4ade80 !important;\n  color: #ffffff !important;\n}\n.table-responsive-wrapper {\n  width: 100% !important;\n  overflow-x: auto !important;\n  box-sizing: border-box !important;\n}\n.dashboard-table {\n  width: 100% !important;\n  border-collapse: collapse !important;\n  text-align: left !important;\n  font-size: 13px !important;\n}\n.dashboard-table th {\n  background-color: #0b1a10 !important;\n  color: #86efac !important;\n  font-weight: 800 !important;\n  font-size: 11.5px !important;\n  text-transform: uppercase !important;\n  letter-spacing: 0.05em !important;\n  padding: 12px 14px !important;\n  border-bottom: 2px solid #1e3827 !important;\n  white-space: nowrap !important;\n}\n.dashboard-table td {\n  padding: 14px !important;\n  border-bottom: 1px solid #183321 !important;\n  color: #e2e8f0 !important;\n  vertical-align: middle !important;\n}\n.dashboard-table tr:hover td {\n  background-color: #162c1e !important;\n}\n.dashboard-table tr:last-child td {\n  border-bottom: none !important;\n}\n.td-codigo {\n  font-family:\n    "JetBrains Mono",\n    monospace,\n    Roboto !important;\n  font-weight: 700 !important;\n  color: #ffffff !important;\n  min-width: 220px !important;\n}\n.td-produtor {\n  min-width: 120px !important;\n  color: #cbd5e1 !important;\n}\n.td-area {\n  min-width: 100px !important;\n  font-weight: 600 !important;\n}\n.td-acoes {\n  min-width: 230px !important;\n  text-align: center !important;\n}\n.td-acoes div,\n.td-acoes .flex {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  gap: 8px !important;\n  width: auto !important;\n}\n.dashboard-table button.btn-acao,\nbutton.btn-acao {\n  height: 34px !important;\n  padding: 0 12px !important;\n  border-radius: 6px !important;\n  font-size: 12px !important;\n  font-weight: 700 !important;\n  cursor: pointer !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  gap: 6px !important;\n  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2) !important;\n  transition: all 0.2s ease-in-out !important;\n  margin-right: 8px !important;\n}\n.dashboard-table button.btn-acao:last-child,\nbutton.btn-acao:last-child {\n  margin-right: 0 !important;\n}\n.dashboard-table button.btn-acao mat-icon,\nbutton.btn-acao mat-icon {\n  font-size: 16px !important;\n  width: 16px !important;\n  height: 16px !important;\n  line-height: 16px !important;\n  margin: 0 !important;\n}\n.dashboard-table button.btn-acao.btn-detalhar,\nbutton.btn-acao.btn-detalhar {\n  background-color: #0b1a10 !important;\n  border: 1px solid #1e3827 !important;\n  color: #86efac !important;\n  padding: 0 10px !important;\n}\n.dashboard-table button.btn-acao.btn-detalhar mat-icon,\nbutton.btn-acao.btn-detalhar mat-icon {\n  color: #4ade80 !important;\n}\n.dashboard-table button.btn-acao.btn-detalhar:hover,\nbutton.btn-acao.btn-detalhar:hover {\n  background-color: #162c1e !important;\n  border-color: #4ade80 !important;\n  color: #ffffff !important;\n}\n.dashboard-table button.btn-acao.btn-deferir,\nbutton.btn-acao.btn-deferir {\n  background-color: #166534 !important;\n  color: #ffffff !important;\n  border: 1px solid #15803d !important;\n}\n.dashboard-table button.btn-acao.btn-deferir mat-icon,\nbutton.btn-acao.btn-deferir mat-icon {\n  color: #86efac !important;\n}\n.dashboard-table button.btn-acao.btn-deferir:hover,\nbutton.btn-acao.btn-deferir:hover {\n  background-color: #22c55e !important;\n  border-color: #4ade80 !important;\n}\n.dashboard-table button.btn-acao.btn-indeferir,\nbutton.btn-acao.btn-indeferir {\n  background-color: #9f1239 !important;\n  color: #ffffff !important;\n  border: 1px solid #be123c !important;\n}\n.dashboard-table button.btn-acao.btn-indeferir mat-icon,\nbutton.btn-acao.btn-indeferir mat-icon {\n  color: #fecdd3 !important;\n}\n.dashboard-table button.btn-acao.btn-indeferir:hover,\nbutton.btn-acao.btn-indeferir:hover {\n  background-color: #f43f5e !important;\n  border-color: #fb7185 !important;\n}\n.empty-row {\n  text-align: center !important;\n  color: #94a3b8 !important;\n  padding: 32px !important;\n  font-style: italic !important;\n}\n.ia-loading-overlay {\n  position: absolute !important;\n  inset: 0 !important;\n  background: rgba(17, 34, 23, 0.85) !important;\n  -webkit-backdrop-filter: blur(2px) !important;\n  backdrop-filter: blur(2px) !important;\n  display: flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  z-index: 10 !important;\n  border-radius: 12px !important;\n}\n.modal-backdrop {\n  position: fixed !important;\n  top: 0 !important;\n  left: 0 !important;\n  width: 100vw !important;\n  height: 100vh !important;\n  background: rgba(0, 0, 0, 0.8) !important;\n  -webkit-backdrop-filter: blur(4px) !important;\n  backdrop-filter: blur(4px) !important;\n  display: flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  z-index: 99999 !important;\n  padding: 20px !important;\n  box-sizing: border-box !important;\n}\n.modal-container-florestal {\n  background: #0f231b !important;\n  border: 1px solid rgba(46, 125, 50, 0.4) !important;\n  border-radius: 12px !important;\n  width: 100% !important;\n  max-width: 580px !important;\n  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.7) !important;\n  display: flex !important;\n  flex-direction: column !important;\n  overflow: hidden !important;\n  color: #e2e8f0 !important;\n}\n.modal-container-florestal .modal-header {\n  background: #142e23 !important;\n  padding: 16px 20px !important;\n  border-bottom: 1px solid rgba(46, 125, 50, 0.3) !important;\n  display: flex !important;\n  align-items: center !important;\n  justify-content: space-between !important;\n}\n.modal-container-florestal .modal-header h2 {\n  margin: 0 !important;\n  font-size: 1.1rem !important;\n  font-weight: 700 !important;\n  color: #ffffff !important;\n}\n.modal-container-florestal .modal-header mat-icon {\n  font-size: 20px !important;\n  width: 20px !important;\n  height: 20px !important;\n}\n.modal-container-florestal .modal-header mat-icon.icon-deferir {\n  color: #4ade80 !important;\n}\n.modal-container-florestal .modal-header mat-icon.icon-indeferir {\n  color: #f87171 !important;\n}\n.modal-container-florestal .modal-header .btn-close {\n  background: transparent !important;\n  border: none !important;\n  color: #94a3b8 !important;\n  cursor: pointer !important;\n  padding: 4px !important;\n  border-radius: 4px !important;\n  display: flex !important;\n  align-items: center !important;\n}\n.modal-container-florestal .modal-header .btn-close:hover {\n  color: #ffffff !important;\n  background: rgba(255, 255, 255, 0.1) !important;\n}\n.modal-container-florestal .modal-body {\n  padding: 20px !important;\n  display: flex !important;\n  flex-direction: column !important;\n}\n.modal-container-florestal .modal-body .info-resumo {\n  background: #07160f !important;\n  border: 1px solid rgba(255, 255, 255, 0.08) !important;\n  padding: 10px 14px !important;\n  border-radius: 6px !important;\n  display: flex !important;\n  flex-direction: column !important;\n  gap: 4px !important;\n  font-size: 0.82rem !important;\n  color: #cbd5e1 !important;\n}\n.modal-container-florestal .modal-body .info-resumo strong {\n  color: #ffffff !important;\n}\n.modal-container-florestal .modal-body .field-group {\n  display: flex !important;\n  flex-direction: column !important;\n  gap: 6px !important;\n}\n.modal-container-florestal .modal-body .field-group .label-florestal {\n  font-size: 0.8rem !important;\n  font-weight: 600 !important;\n  color: #cbd5e1 !important;\n}\n.modal-container-florestal .modal-body .field-group .textarea-florestal {\n  width: 100% !important;\n  background: #07160f !important;\n  border: 1px solid rgba(46, 125, 50, 0.4) !important;\n  border-radius: 6px !important;\n  padding: 10px 12px !important;\n  color: #ffffff !important;\n  font-size: 0.88rem !important;\n  resize: vertical !important;\n  outline: none !important;\n  box-sizing: border-box !important;\n}\n.modal-container-florestal .modal-body .field-group .textarea-florestal:focus {\n  border-color: #4ade80 !important;\n  box-shadow: 0 0 0 2px rgba(74, 222, 128, 0.15) !important;\n}\n.modal-container-florestal .modal-body .file-dropzone .hidden-file-input {\n  display: none !important;\n}\n.modal-container-florestal .modal-body .file-dropzone .btn-choose-files {\n  background: #07160f !important;\n  border: 1px dashed rgba(74, 222, 128, 0.4) !important;\n  color: #cbd5e1 !important;\n  padding: 10px 14px !important;\n  border-radius: 6px !important;\n  font-size: 0.82rem !important;\n  font-weight: 600 !important;\n  cursor: pointer !important;\n  display: flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  gap: 8px !important;\n  transition: all 0.2s ease !important;\n}\n.modal-container-florestal .modal-body .file-dropzone .btn-choose-files mat-icon {\n  font-size: 18px !important;\n  width: 18px !important;\n  height: 18px !important;\n  color: #4ade80 !important;\n}\n.modal-container-florestal .modal-body .file-dropzone .btn-choose-files:hover {\n  border-color: #4ade80 !important;\n  color: #ffffff !important;\n  background: rgba(74, 222, 128, 0.05) !important;\n}\n.modal-container-florestal .modal-body .file-list {\n  list-style: none !important;\n  padding: 0 !important;\n  margin: 8px 0 0 0 !important;\n  display: flex !important;\n  flex-direction: column !important;\n  gap: 6px !important;\n}\n.modal-container-florestal .modal-body .file-list .file-item {\n  display: flex !important;\n  align-items: center !important;\n  justify-content: space-between !important;\n  background: #07160f !important;\n  border: 1px solid rgba(255, 255, 255, 0.08) !important;\n  padding: 6px 10px !important;\n  border-radius: 4px !important;\n  font-size: 0.78rem !important;\n}\n.modal-container-florestal .modal-body .file-list .file-item .file-name {\n  display: flex !important;\n  align-items: center !important;\n  gap: 6px !important;\n  color: #e2e8f0 !important;\n}\n.modal-container-florestal .modal-body .file-list .file-item .file-name mat-icon {\n  font-size: 14px !important;\n  width: 14px !important;\n  height: 14px !important;\n  color: #4ade80 !important;\n}\n.modal-container-florestal .modal-body .file-list .file-item .btn-remove-file {\n  background: none !important;\n  border: none !important;\n  color: #ef4444 !important;\n  cursor: pointer !important;\n  display: flex !important;\n  align-items: center !important;\n  padding: 2px !important;\n}\n.modal-container-florestal .modal-body .file-list .file-item .btn-remove-file mat-icon {\n  font-size: 14px !important;\n  width: 14px !important;\n  height: 14px !important;\n}\n.modal-container-florestal .modal-footer {\n  padding: 14px 20px !important;\n  background: #142e23 !important;\n  border-top: 1px solid rgba(46, 125, 50, 0.3) !important;\n  display: flex !important;\n  justify-content: flex-end !important;\n  gap: 10px !important;\n}\n.modal-container-florestal .modal-footer .btn-secundario {\n  background: transparent !important;\n  border: 1px solid rgba(255, 255, 255, 0.2) !important;\n  color: #cbd5e1 !important;\n  padding: 8px 16px !important;\n  border-radius: 6px !important;\n  font-size: 0.85rem !important;\n  font-weight: 600 !important;\n  cursor: pointer !important;\n}\n.modal-container-florestal .modal-footer .btn-secundario:hover {\n  background: rgba(255, 255, 255, 0.08) !important;\n  color: #ffffff !important;\n}\n.modal-container-florestal .modal-footer .btn-primario {\n  padding: 8px 18px !important;\n  border-radius: 6px !important;\n  font-size: 0.85rem !important;\n  font-weight: 700 !important;\n  color: #ffffff !important;\n  border: none !important;\n  cursor: pointer !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  gap: 6px !important;\n  transition: all 0.2s ease !important;\n}\n.modal-container-florestal .modal-footer .btn-primario mat-icon {\n  font-size: 16px !important;\n  width: 16px !important;\n  height: 16px !important;\n}\n.modal-container-florestal .modal-footer .btn-primario.bg-deferir {\n  background-color: #166534 !important;\n  border: 1px solid #15803d !important;\n}\n.modal-container-florestal .modal-footer .btn-primario.bg-deferir:hover:not(:disabled) {\n  background-color: #22c55e !important;\n  border-color: #4ade80 !important;\n}\n.modal-container-florestal .modal-footer .btn-primario.bg-indeferir {\n  background-color: #9f1239 !important;\n  border: 1px solid #be123c !important;\n}\n.modal-container-florestal .modal-footer .btn-primario.bg-indeferir:hover:not(:disabled) {\n  background-color: #f43f5e !important;\n  border-color: #fb7185 !important;\n}\n.modal-container-florestal .modal-footer .btn-primario:disabled {\n  opacity: 0.6 !important;\n  cursor: not-allowed !important;\n}\n/*# sourceMappingURL=aprovacoes-analista.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AprovacoesAnalistaComponent, { className: "AprovacoesAnalistaComponent", filePath: "src/app/pages/contestacoes/analista/aprovacoes-analista.component/aprovacoes-analista.component.ts", lineNumber: 28 });
})();
export {
  AprovacoesAnalistaComponent
};
//# sourceMappingURL=chunk-U2TXXS4Z.mjs.map
