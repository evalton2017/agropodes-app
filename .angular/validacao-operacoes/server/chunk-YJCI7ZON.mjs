import './polyfills.server.mjs';
import {
  CadastrarPropriedadeComponent,
  ListarPropriedadeComponent,
  PropriedadeService
} from "./chunk-A6G33E7O.mjs";
import {
  AlertService
} from "./chunk-LVC7RSLP.mjs";
import "./chunk-NQS2DG3O.mjs";
import "./chunk-VLCEKRLB.mjs";
import "./chunk-PELIYJ6K.mjs";
import {
  MatCheckbox,
  MatCheckboxModule
} from "./chunk-KRHXPPIO.mjs";
import "./chunk-L7SDJ5UA.mjs";
import {
  MatInputModule
} from "./chunk-A7BGOEQG.mjs";
import {
  require_wellknown
} from "./chunk-UXGCHMYK.mjs";
import {
  MatFormFieldModule
} from "./chunk-2O353IR7.mjs";
import "./chunk-5X4HUWF4.mjs";
import "./chunk-JB4KMUYH.mjs";
import "./chunk-MGYS3KHA.mjs";
import "./chunk-OU43ACZS.mjs";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-UNTWUXNM.mjs";
import {
  ContestacaoService
} from "./chunk-SCBVPY54.mjs";
import "./chunk-MCXCNFK5.mjs";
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
  PessoaService
} from "./chunk-FA2XUU27.mjs";
import "./chunk-AF4QVAWH.mjs";
import {
  CommonModule,
  DecimalPipe
} from "./chunk-UNMJMLMA.mjs";
import {
  Component,
  ViewChild,
  effect,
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
  ɵɵpipeBind3,
  ɵɵproperty,
  ɵɵqueryRefresh,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuery
} from "./chunk-W6DPN5J2.mjs";
import {
  __toESM
} from "./chunk-ML5XS5HX.mjs";

// src/app/pages/contestacoes/produtor/contestacao-propriedade.component/contestacao-propriedade.component.ts
var import_wellknown = __toESM(require_wellknown());
var _c0 = ["mapElement"];
var _forTrack0 = ($index, $item) => $item.id_deteccao;
var _forTrack1 = ($index, $item) => $item.name;
function ContestacaoPropriedadeComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-listar-propriedade", 4);
    \u0275\u0275listener("iniciarContestacao", function ContestacaoPropriedadeComponent_Conditional_1_Template_app_listar_propriedade_iniciarContestacao_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.iniciarFluxoContestacao($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("propriedades", ctx_r1.listaPropriedades());
  }
}
function ContestacaoPropriedadeComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "button", 6);
    \u0275\u0275listener("click", function ContestacaoPropriedadeComponent_Conditional_2_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.voltarParaLista());
    });
    \u0275\u0275elementStart(2, "mat-icon");
    \u0275\u0275text(3, "arrow_back");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " Voltar para a lista ");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(5, "app-cadastrar-propriedade");
  }
}
function ContestacaoPropriedadeComponent_Conditional_3_For_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 36);
    \u0275\u0275listener("click", function ContestacaoPropriedadeComponent_Conditional_3_For_15_Template_div_click_0_listener() {
      const det_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleSelecaoDeteccao(det_r6));
    });
    \u0275\u0275elementStart(1, "div", 37)(2, "mat-checkbox", 38);
    \u0275\u0275listener("click", function ContestacaoPropriedadeComponent_Conditional_3_For_15_Template_mat_checkbox_click_2_listener($event) {
      \u0275\u0275restoreView(_r5);
      return \u0275\u0275resetView($event.stopPropagation());
    })("change", function ContestacaoPropriedadeComponent_Conditional_3_For_15_Template_mat_checkbox_change_2_listener() {
      const det_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleSelecaoDeteccao(det_r6));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(3, "div", 39)(4, "div", 40)(5, "span", 41);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 42);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 43)(11, "span", 44);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "button", 45);
    \u0275\u0275listener("click", function ContestacaoPropriedadeComponent_Conditional_3_For_15_Template_button_click_13_listener($event) {
      const det_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      $event.stopPropagation();
      return \u0275\u0275resetView(ctx_r1.focarDeteccaoNoMapa(det_r6));
    });
    \u0275\u0275elementStart(14, "mat-icon");
    \u0275\u0275text(15, "center_focus_strong");
    \u0275\u0275elementEnd();
    \u0275\u0275text(16, " Ver no mapa ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const det_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("selected", ctx_r1.deteccoesSelecionadas().includes(det_r6.id_deteccao));
    \u0275\u0275advance(2);
    \u0275\u0275property("checked", ctx_r1.deteccoesSelecionadas().includes(det_r6.id_deteccao));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(det_r6.nome_alerta || "Alerta Ambiental");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind3(9, 6, det_r6.area_ha, "1.2-3", "pt-BR"), " ha");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(det_r6.tipo_conflito);
  }
}
function ContestacaoPropriedadeComponent_Conditional_3_ForEmpty_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15);
    \u0275\u0275text(1, "N\xE3o h\xE1 detec\xE7\xF5es autom\xE1ticas registradas nesta propriedade. Utilize a ferramenta no mapa para desenhar a \xE1rea a ser contestada.");
    \u0275\u0275elementEnd();
  }
}
function ContestacaoPropriedadeComponent_Conditional_3_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19)(1, "mat-icon");
    \u0275\u0275text(2, "edit_location_alt");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " Pol\xEDgono desenhado manualmente anexado \xE0 contesta\xE7\xE3o. ");
    \u0275\u0275elementEnd();
  }
}
function ContestacaoPropriedadeComponent_Conditional_3_Conditional_30_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 46)(1, "span")(2, "mat-icon");
    \u0275\u0275text(3, "attach_file");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 47);
    \u0275\u0275listener("click", function ContestacaoPropriedadeComponent_Conditional_3_Conditional_30_For_2_Template_button_click_5_listener() {
      const \u0275$index_105_r8 = \u0275\u0275restoreView(_r7).$index;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.removerArquivo(\u0275$index_105_r8));
    });
    \u0275\u0275elementStart(6, "mat-icon");
    \u0275\u0275text(7, "close");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const arq_r9 = ctx.$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", arq_r9.name);
  }
}
function ContestacaoPropriedadeComponent_Conditional_3_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 23);
    \u0275\u0275repeaterCreate(1, ContestacaoPropriedadeComponent_Conditional_3_Conditional_30_For_2_Template, 8, 1, "li", 46, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.arquivosAnexos());
  }
}
function ContestacaoPropriedadeComponent_Conditional_3_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 25);
  }
}
function ContestacaoPropriedadeComponent_Conditional_3_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon");
    \u0275\u0275text(1, "send");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Enviar Contesta\xE7\xE3o");
    \u0275\u0275elementEnd();
  }
}
function ContestacaoPropriedadeComponent_Conditional_3_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 26)(1, "mat-icon");
    \u0275\u0275text(2, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.mensagemSucesso());
  }
}
function ContestacaoPropriedadeComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "div", 7)(2, "div", 8)(3, "button", 9);
    \u0275\u0275listener("click", function ContestacaoPropriedadeComponent_Conditional_3_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.voltarParaLista());
    });
    \u0275\u0275elementStart(4, "mat-icon");
    \u0275\u0275text(5, "arrow_back");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 10)(7, "h3");
    \u0275\u0275text(8, "CONTESTA\xC7\xC3O AMBIENTAL");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 11);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "p", 12);
    \u0275\u0275text(12, " Selecione as detec\xE7\xF5es ou desenhe uma \xE1rea no mapa para contesta\xE7\xE3o t\xE9cnica: ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 13);
    \u0275\u0275repeaterCreate(14, ContestacaoPropriedadeComponent_Conditional_3_For_15_Template, 17, 10, "div", 14, _forTrack0, false, ContestacaoPropriedadeComponent_Conditional_3_ForEmpty_16_Template, 2, 0, "div", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 16)(18, "label", 17);
    \u0275\u0275text(19, "Motivo e Justificativa T\xE9cnica *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "textarea", 18);
    \u0275\u0275listener("ngModelChange", function ContestacaoPropriedadeComponent_Conditional_3_Template_textarea_ngModelChange_20_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.motivoContestacao.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(21, ContestacaoPropriedadeComponent_Conditional_3_Conditional_21_Template, 4, 0, "div", 19);
    \u0275\u0275elementStart(22, "div", 20)(23, "label", 17);
    \u0275\u0275text(24, "Anexar Laudos T\xE9cnicos ou Fotos");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "input", 21);
    \u0275\u0275listener("change", function ContestacaoPropriedadeComponent_Conditional_3_Template_input_change_25_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onFilesSelected($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "label", 22)(27, "mat-icon");
    \u0275\u0275text(28, "cloud_upload");
    \u0275\u0275elementEnd();
    \u0275\u0275text(29, " Selecionar Arquivos ");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(30, ContestacaoPropriedadeComponent_Conditional_3_Conditional_30_Template, 3, 0, "ul", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "button", 24);
    \u0275\u0275listener("click", function ContestacaoPropriedadeComponent_Conditional_3_Template_button_click_31_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.enviarContestacao());
    });
    \u0275\u0275conditionalCreate(32, ContestacaoPropriedadeComponent_Conditional_3_Conditional_32_Template, 1, 0, "mat-spinner", 25)(33, ContestacaoPropriedadeComponent_Conditional_3_Conditional_33_Template, 4, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(34, ContestacaoPropriedadeComponent_Conditional_3_Conditional_34_Template, 5, 1, "div", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "div", 27)(36, "div", 28)(37, "div", 29);
    \u0275\u0275text(38, "LEGENDA DO MAPA");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "div", 30);
    \u0275\u0275element(40, "span", 31);
    \u0275\u0275elementStart(41, "span");
    \u0275\u0275text(42, "Limite do Im\xF3vel (CAR)");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(43, "div", 30);
    \u0275\u0275element(44, "span", 32);
    \u0275\u0275elementStart(45, "span");
    \u0275\u0275text(46, "Detec\xE7\xE3o Ambiental");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(47, "div", 30);
    \u0275\u0275element(48, "span", 33);
    \u0275\u0275elementStart(49, "span");
    \u0275\u0275text(50, "Detec\xE7\xE3o Selecionada");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(51, "div", 30);
    \u0275\u0275element(52, "span", 34);
    \u0275\u0275elementStart(53, "span");
    \u0275\u0275text(54, "Pol\xEDgono Desenhado (Manual)");
    \u0275\u0275elementEnd()()();
    \u0275\u0275element(55, "div", 35, 0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_2_0;
    let tmp_3_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate1("CAR: ", (tmp_2_0 = ctx_r1.propriedadeSelecionada()) == null ? null : tmp_2_0.codigo_car);
    \u0275\u0275advance(4);
    \u0275\u0275repeater((tmp_3_0 = ctx_r1.propriedadeSelecionada()) == null ? null : tmp_3_0.deteccoes);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngModel", ctx_r1.motivoContestacao());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.poligonoDesenhadoWkt() ? 21 : -1);
    \u0275\u0275advance(9);
    \u0275\u0275conditional(ctx_r1.arquivosAnexos().length > 0 ? 30 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.loadingEnvio() || !ctx_r1.deteccoesSelecionadas().length && !ctx_r1.poligonoDesenhadoWkt() || !ctx_r1.motivoContestacao().trim());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.loadingEnvio() ? 32 : 33);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.mensagemSucesso() ? 34 : -1);
  }
}
var ContestacaoPropriedadeComponent = class _ContestacaoPropriedadeComponent {
  contestacaoService = inject(ContestacaoService);
  propriedadeService = inject(PropriedadeService);
  pessoaService = inject(PessoaService);
  alertService = inject(AlertService);
  mapElement;
  idProdutorLogado = this.pessoaService.idProdutorLogado;
  viewModo = signal("LISTA", ...ngDevMode ? [{ debugName: "viewModo" }] : []);
  listaPropriedades = signal([], ...ngDevMode ? [{ debugName: "listaPropriedades" }] : []);
  propriedadeSelecionada = signal(null, ...ngDevMode ? [{ debugName: "propriedadeSelecionada" }] : []);
  deteccoesSelecionadas = signal([], ...ngDevMode ? [{ debugName: "deteccoesSelecionadas" }] : []);
  deteccaoFocada = signal(null, ...ngDevMode ? [{ debugName: "deteccaoFocada" }] : []);
  motivoContestacao = signal("", ...ngDevMode ? [{ debugName: "motivoContestacao" }] : []);
  arquivosAnexos = signal([], ...ngDevMode ? [{ debugName: "arquivosAnexos" }] : []);
  poligonoDesenhadoWkt = signal(null, ...ngDevMode ? [{ debugName: "poligonoDesenhadoWkt" }] : []);
  loadingCarregamento = signal(false, ...ngDevMode ? [{ debugName: "loadingCarregamento" }] : []);
  loadingEnvio = signal(false, ...ngDevMode ? [{ debugName: "loadingEnvio" }] : []);
  mensagemSucesso = signal(null, ...ngDevMode ? [{ debugName: "mensagemSucesso" }] : []);
  map = null;
  imovelLayer = null;
  deteccoesLayersMap = /* @__PURE__ */ new Map();
  drawnItemsGroup = null;
  LeafletCore = null;
  constructor() {
    effect(() => {
      if (this.viewModo() === "CONTESTACAO_DETECOES" && this.propriedadeSelecionada()) {
        setTimeout(() => this.inicializarMapa(), 100);
      }
    });
  }
  ngOnInit() {
    this.carregarPropriedades();
  }
  ngOnDestroy() {
    this.destruirMapa();
  }
  carregarPropriedades() {
    const idProdutor = this.idProdutorLogado();
    if (!idProdutor)
      return;
    this.loadingCarregamento.set(true);
    this.propriedadeService.listarPropriedadesProdutor(idProdutor).subscribe({
      next: (dados) => {
        this.listaPropriedades.set(dados);
        this.loadingCarregamento.set(false);
      },
      error: (err) => {
        console.error("Erro ao carregar propriedades:", err);
        this.loadingCarregamento.set(false);
      }
    });
  }
  iniciarFluxoContestacao(prop) {
    this.propriedadeSelecionada.set(prop);
    this.deteccoesSelecionadas.set([]);
    this.deteccaoFocada.set(null);
    this.motivoContestacao.set("");
    this.arquivosAnexos.set([]);
    this.poligonoDesenhadoWkt.set(null);
    this.mensagemSucesso.set(null);
    this.viewModo.set("CONTESTACAO_DETECOES");
  }
  voltarParaLista() {
    this.destruirMapa();
    this.viewModo.set("LISTA");
    this.propriedadeSelecionada.set(null);
    this.carregarPropriedades();
  }
  toggleSelecaoDeteccao(det) {
    const id = det.id_deteccao;
    const selecionados = [...this.deteccoesSelecionadas()];
    const index = selecionados.indexOf(id);
    if (index > -1) {
      selecionados.splice(index, 1);
    } else {
      selecionados.push(id);
    }
    this.deteccoesSelecionadas.set(selecionados);
    this.atualizarEstiloCamadaMapa(det.id_deteccao);
    this.focarDeteccaoNoMapa(det);
  }
  // 🟢 AJUSTE PRINCIPAL: CARREGAMENTO ASSÍNCRONO E ATRIBUIÇÃO GLOBAL EXPLICITA
  async inicializarMapa() {
    if (!this.mapElement || this.map)
      return;
    try {
      const leafletModule = await import("./chunk-WEHJX5ZE.mjs");
      this.LeafletCore = leafletModule.default || leafletModule;
      const L = this.LeafletCore;
      window.L = L;
      window.type = "";
      await import("./chunk-VRQI4WBO.mjs");
      this.map = L.map(this.mapElement.nativeElement, { zoomControl: true }).setView([-12.64, -55.42], 12);
      L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
        attribution: "Tiles &copy; Esri"
      }).addTo(this.map);
      this.map.createPane("imovelPane");
      this.map.getPane("imovelPane").style.zIndex = "400";
      this.map.createPane("deteccoesPane");
      this.map.getPane("deteccoesPane").style.zIndex = "450";
      this.map.createPane("drawnPane");
      this.map.getPane("drawnPane").style.zIndex = "500";
      this.drawnItemsGroup = new L.FeatureGroup();
      this.map.addLayer(this.drawnItemsGroup);
      const drawControl = new L.Control.Draw({
        position: "topleft",
        draw: {
          polygon: {
            allowIntersection: false,
            shapeOptions: {
              color: "#00bfff",
              fillColor: "#00bfff",
              fillOpacity: 0.5,
              weight: 3,
              pane: "drawnPane"
            }
          },
          polyline: false,
          circle: false,
          rectangle: false,
          marker: false,
          circlemarker: false
        },
        edit: {
          featureGroup: this.drawnItemsGroup,
          remove: true
        }
      });
      this.map.addControl(drawControl);
      this.map.on(L.Draw.Event.CREATED, (e) => {
        const layer = e.layer;
        this.drawnItemsGroup.clearLayers();
        this.drawnItemsGroup.addLayer(layer);
        if (layer.bringToFront) {
          layer.bringToFront();
        }
        const geojson = layer.toGeoJSON();
        const wktString = import_wellknown.default.stringify(geojson.geometry);
        this.poligonoDesenhadoWkt.set(wktString);
      });
      this.map.on(L.Draw.Event.DELETED, () => {
        this.poligonoDesenhadoWkt.set(null);
      });
      const prop = this.propriedadeSelecionada();
      if (!prop)
        return;
      if (prop.geometria_wkt) {
        try {
          const geojsonImovel = import_wellknown.default.parse(prop.geometria_wkt);
          this.imovelLayer = L.geoJSON(geojsonImovel, {
            pane: "imovelPane",
            style: { color: "#86efac", weight: 2.5, fillColor: "#86efac", fillOpacity: 0.15 }
          }).addTo(this.map);
          this.map.fitBounds(this.imovelLayer.getBounds(), { padding: [30, 30] });
        } catch (e) {
          console.error("Erro ao processar WKT da propriedade:", e);
        }
      }
      if (prop.deteccoes && prop.deteccoes.length > 0) {
        prop.deteccoes.forEach((det) => {
          if (det.geom_ocorrencia_wkt) {
            try {
              const geojsonDet = import_wellknown.default.parse(det.geom_ocorrencia_wkt);
              const isSelected = this.deteccoesSelecionadas().includes(det.id_deteccao);
              const layer = L.geoJSON(geojsonDet, {
                pane: "deteccoesPane",
                style: {
                  color: isSelected ? "#ffe600" : "#ff4d4d",
                  weight: isSelected ? 3 : 2,
                  fillColor: isSelected ? "#ffe600" : "#ff4d4d",
                  fillOpacity: isSelected ? 0.75 : 0.4
                }
              }).addTo(this.map);
              if (isSelected) {
                layer.bringToFront();
              }
              layer.on("click", () => this.toggleSelecaoDeteccao(det));
              this.deteccoesLayersMap.set(det.id_deteccao, layer);
            } catch (e) {
              console.error("Erro ao renderizar WKT da detec\xE7\xE3o:", e);
            }
          }
        });
      }
      requestAnimationFrame(() => {
        this.map?.invalidateSize(true);
      });
    } catch (error) {
      console.error("Erro ao inicializar mapa:", error);
    }
  }
  atualizarEstiloCamadaMapa(idDeteccao) {
    const layer = this.deteccoesLayersMap.get(idDeteccao);
    if (layer) {
      const isSelected = this.deteccoesSelecionadas().includes(idDeteccao);
      layer.setStyle({
        color: isSelected ? "#ffe600" : "#ff4d4d",
        weight: isSelected ? 3.5 : 2,
        fillColor: isSelected ? "#ffe600" : "#ff4d4d",
        fillOpacity: isSelected ? 0.75 : 0.4
      });
      if (isSelected) {
        layer.bringToFront();
      }
    }
  }
  focarDeteccaoNoMapa(det) {
    this.deteccaoFocada.set(det);
    const layer = this.deteccoesLayersMap.get(det.id_deteccao);
    if (layer && this.map) {
      this.map.fitBounds(layer.getBounds(), { maxZoom: 16, padding: [40, 40] });
      layer.bringToFront();
    }
  }
  destruirMapa() {
    if (this.map) {
      this.map.remove();
      this.map = null;
      this.imovelLayer = null;
      this.deteccoesLayersMap.clear();
      if (this.drawnItemsGroup) {
        this.drawnItemsGroup.clearLayers();
      }
    }
  }
  onFilesSelected(event) {
    if (event.target.files && event.target.files.length > 0) {
      const novolarquivos = Array.from(event.target.files);
      this.arquivosAnexos.update((atuais) => [...atuais, ...novolarquivos]);
    }
  }
  removerArquivo(index) {
    this.arquivosAnexos.update((list) => list.filter((_, i) => i !== index));
  }
  enviarContestacao() {
    const prop = this.propriedadeSelecionada();
    const idsDeteccoes = this.deteccoesSelecionadas();
    const motivo = this.motivoContestacao();
    if (!prop || !motivo.trim())
      return;
    this.loadingEnvio.set(true);
    const deteccaoSelecionada = prop.deteccoes?.find((d) => idsDeteccoes.includes(d.id_deteccao));
    const poligonoWkt = this.poligonoDesenhadoWkt() || deteccaoSelecionada?.geom_ocorrencia_wkt || prop.geometria_wkt || "";
    const areaHa = deteccaoSelecionada?.area_ha || prop.area_desmatada_ha || prop.area_hectares || 0;
    const formData = new FormData();
    formData.append("id_propriedade", prop.id_propriedade.toString());
    formData.append("poligono_contestacao", poligonoWkt);
    formData.append("tamanho_area_demarcada_ha", areaHa.toString());
    formData.append("descricao_motivo", motivo);
    if (deteccaoSelecionada?.geom_ocorrencia_wkt) {
      formData.append("poligono_detectado", deteccaoSelecionada.geom_ocorrencia_wkt);
    }
    if (deteccaoSelecionada?.area_ha) {
      formData.append("tamanho_area_detectada_ha", deteccaoSelecionada.area_ha.toString());
    }
    const arquivos = this.arquivosAnexos();
    if (arquivos && arquivos.length > 0) {
      formData.append("documento", arquivos[0], arquivos[0].name);
    }
    this.contestacaoService.cadastrarContestacaoPropriedade(formData).subscribe({
      next: () => {
        this.loadingEnvio.set(false);
        this.mensagemSucesso.set("Contesta\xE7\xE3o cadastrada com sucesso!");
        setTimeout(() => this.voltarParaLista(), 2e3);
      },
      error: (err) => {
        console.error("Erro 422 ao cadastrar contesta\xE7\xE3o:", err);
        this.loadingEnvio.set(false);
        this.alertService.error(err.message);
      }
    });
  }
  static \u0275fac = function ContestacaoPropriedadeComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ContestacaoPropriedadeComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ContestacaoPropriedadeComponent, selectors: [["app-contestacao-propriedade"]], viewQuery: function ContestacaoPropriedadeComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuery(_c0, 5);
    }
    if (rf & 2) {
      let _t;
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.mapElement = _t.first);
    }
  }, decls: 4, vars: 3, consts: [["mapElement", ""], [1, "contestacao-propriedade-wrapper"], ["modo", "CONTESTACAO", 3, "propriedades"], [1, "split-panel-container"], ["modo", "CONTESTACAO", 3, "iniciarContestacao", "propriedades"], [1, "nav-back", "mb-3"], ["type", "button", 1, "btn-voltar", 3, "click"], [1, "panel-form-col"], [1, "panel-header"], ["type", "button", "title", "Voltar", 1, "btn-icon-back", 3, "click"], [1, "header-titles"], [1, "sub-car", "font-mono"], [1, "desc-help"], [1, "deteccoes-grid"], [1, "deteccao-card", 3, "selected"], [1, "empty-box"], [1, "form-motivo-section"], [1, "input-label"], ["rows", "4", "placeholder", "Descreva detalhadamente a justificativa para a contesta\xE7\xE3o da \xE1rea...", 1, "textarea-florestal", 3, "ngModelChange", "ngModel"], [1, "drawn-status-badge", "mt-2"], [1, "upload-section", "mt-3"], ["type", "file", "multiple", "", "id", "fileAnexo", "accept", ".pdf,image/*", 1, "hidden-input", 3, "change"], ["for", "fileAnexo", 1, "btn-choose-files"], [1, "file-list", "mt-2"], ["type", "button", 1, "btn-send-contestacao", 3, "click", "disabled"], ["diameter", "20"], [1, "success-banner", "mt-3"], [1, "panel-map-col"], [1, "map-legend-box"], [1, "legend-header"], [1, "legend-item"], [1, "color-box", "prop-box"], [1, "color-box", "det-box"], [1, "color-box", "selected-box"], [1, "color-box", "drawn-box"], [1, "leaflet-map-container"], [1, "deteccao-card", 3, "click"], [1, "card-chk"], [3, "click", "change", "checked"], [1, "info"], [1, "flex", "items-center", "justify-between"], [1, "alerta-nome"], [1, "alerta-area"], [1, "flex", "items-center", "gap-2", "mt-1"], [1, "badge-tipo"], ["type", "button", 1, "btn-focar-mapa", 3, "click"], [1, "file-item"], ["type", "button", 1, "btn-remove-file", 3, "click"]], template: function ContestacaoPropriedadeComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 1);
      \u0275\u0275conditionalCreate(1, ContestacaoPropriedadeComponent_Conditional_1_Template, 1, 1, "app-listar-propriedade", 2);
      \u0275\u0275conditionalCreate(2, ContestacaoPropriedadeComponent_Conditional_2_Template, 6, 0);
      \u0275\u0275conditionalCreate(3, ContestacaoPropriedadeComponent_Conditional_3_Template, 57, 8, "div", 3);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.viewModo() === "LISTA" ? 1 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.viewModo() === "CADASTRO" ? 2 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.viewModo() === "CONTESTACAO_DETECOES" ? 3 : -1);
    }
  }, dependencies: [
    CommonModule,
    FormsModule,
    DefaultValueAccessor,
    NgControlStatus,
    NgModel,
    MatButtonModule,
    MatIconModule,
    MatIcon,
    MatCheckboxModule,
    MatCheckbox,
    MatFormFieldModule,
    MatInputModule,
    MatProgressSpinnerModule,
    MatProgressSpinner,
    ListarPropriedadeComponent,
    CadastrarPropriedadeComponent,
    DecimalPipe
  ], styles: ['@charset "UTF-8";\n\n\n\n.contestacao-propriedade-wrapper[_ngcontent-%COMP%] {\n  width: 100%;\n  color: #e2e8f0;\n  font-family: "Inter", sans-serif;\n}\n.btn-voltar[_ngcontent-%COMP%] {\n  background: #0b1a10;\n  border: 1px solid #1e3827;\n  color: #86efac;\n  padding: 6px 14px;\n  border-radius: 6px;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  font-weight: 700;\n}\n.btn-voltar[_ngcontent-%COMP%]:hover {\n  border-color: #4ade80;\n  color: #ffffff;\n}\n.split-panel-container[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 480px 1fr;\n  gap: 16px;\n  min-height: calc(100vh - 120px);\n}\n@media (max-width: 1024px) {\n  .split-panel-container[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.panel-form-col[_ngcontent-%COMP%] {\n  background: #112217;\n  border: 1px solid #1e3827;\n  border-radius: 12px;\n  padding: 20px;\n  display: flex;\n  flex-direction: column;\n}\n.panel-form-col[_ngcontent-%COMP%]   .panel-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 12px;\n  padding-bottom: 12px;\n  border-bottom: 1px solid #1e3827;\n}\n.panel-form-col[_ngcontent-%COMP%]   .panel-header[_ngcontent-%COMP%]   .btn-icon-back[_ngcontent-%COMP%] {\n  background: #0b1a10;\n  border: 1px solid #1e3827;\n  color: #86efac;\n  width: 34px;\n  height: 34px;\n  border-radius: 6px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n}\n.panel-form-col[_ngcontent-%COMP%]   .panel-header[_ngcontent-%COMP%]   .btn-icon-back[_ngcontent-%COMP%]:hover {\n  border-color: #4ade80;\n}\n.panel-form-col[_ngcontent-%COMP%]   .panel-header[_ngcontent-%COMP%]   .header-titles[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 800;\n  color: #ffffff;\n  margin: 0;\n}\n.panel-form-col[_ngcontent-%COMP%]   .panel-header[_ngcontent-%COMP%]   .header-titles[_ngcontent-%COMP%]   .sub-car[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: #a0f025;\n}\n.panel-form-col[_ngcontent-%COMP%]   .desc-help[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #94a3b8;\n  margin-bottom: 14px;\n}\n.deteccoes-grid[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  max-height: 250px;\n  overflow-y: auto;\n  padding-right: 4px;\n  margin-bottom: 16px;\n}\n.deteccoes-grid[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 5px;\n}\n.deteccoes-grid[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: #1e3827;\n  border-radius: 4px;\n}\n.deteccoes-grid[_ngcontent-%COMP%]   .deteccao-card[_ngcontent-%COMP%] {\n  background: #0b1a10;\n  border: 1px solid #183321;\n  border-radius: 8px;\n  padding: 10px 12px;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.deteccoes-grid[_ngcontent-%COMP%]   .deteccao-card[_ngcontent-%COMP%]:hover {\n  border-color: #4ade80;\n}\n.deteccoes-grid[_ngcontent-%COMP%]   .deteccao-card.selected[_ngcontent-%COMP%] {\n  border-color: #ffe600;\n  background: #24220b;\n}\n.deteccoes-grid[_ngcontent-%COMP%]   .deteccao-card[_ngcontent-%COMP%]   .info[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.deteccoes-grid[_ngcontent-%COMP%]   .deteccao-card[_ngcontent-%COMP%]   .info[_ngcontent-%COMP%]   .alerta-nome[_ngcontent-%COMP%] {\n  font-weight: 700;\n  font-size: 12.5px;\n  color: #ffffff;\n}\n.deteccoes-grid[_ngcontent-%COMP%]   .deteccao-card[_ngcontent-%COMP%]   .info[_ngcontent-%COMP%]   .alerta-area[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  color: #ff5252;\n  font-weight: 700;\n}\n.deteccoes-grid[_ngcontent-%COMP%]   .deteccao-card[_ngcontent-%COMP%]   .info[_ngcontent-%COMP%]   .badge-tipo[_ngcontent-%COMP%] {\n  background: rgba(255, 77, 77, 0.15);\n  color: #ff5252;\n  font-size: 10px;\n  font-weight: 800;\n  padding: 2px 6px;\n  border-radius: 4px;\n}\n.deteccoes-grid[_ngcontent-%COMP%]   .deteccao-card[_ngcontent-%COMP%]   .info[_ngcontent-%COMP%]   .btn-focar-mapa[_ngcontent-%COMP%] {\n  background: transparent;\n  border: none;\n  color: #86efac;\n  font-size: 10.5px;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 2px;\n}\n.deteccoes-grid[_ngcontent-%COMP%]   .deteccao-card[_ngcontent-%COMP%]   .info[_ngcontent-%COMP%]   .btn-focar-mapa[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n}\n.deteccoes-grid[_ngcontent-%COMP%]   .deteccao-card[_ngcontent-%COMP%]   .info[_ngcontent-%COMP%]   .btn-focar-mapa[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n  color: #ffffff;\n}\n.form-motivo-section[_ngcontent-%COMP%] {\n  border-top: 1px solid #1e3827;\n  padding-top: 14px;\n}\n.form-motivo-section[_ngcontent-%COMP%]   .input-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #86efac;\n  font-weight: 700;\n  display: block;\n  margin-bottom: 6px;\n}\n.form-motivo-section[_ngcontent-%COMP%]   .textarea-florestal[_ngcontent-%COMP%] {\n  width: 100%;\n  background: #0b1a10;\n  border: 1px solid #1e3827;\n  border-radius: 6px;\n  padding: 10px;\n  color: #ffffff;\n  font-size: 12px;\n  outline: none;\n  box-sizing: border-box;\n}\n.form-motivo-section[_ngcontent-%COMP%]   .textarea-florestal[_ngcontent-%COMP%]:focus {\n  border-color: #4ade80;\n}\n.form-motivo-section[_ngcontent-%COMP%]   .drawn-status-badge[_ngcontent-%COMP%] {\n  background: rgba(0, 191, 255, 0.15);\n  border: 1px solid #00bfff;\n  color: #00bfff;\n  font-size: 11px;\n  padding: 6px 10px;\n  border-radius: 4px;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.form-motivo-section[_ngcontent-%COMP%]   .drawn-status-badge[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n}\n.form-motivo-section[_ngcontent-%COMP%]   .hidden-input[_ngcontent-%COMP%] {\n  display: none;\n}\n.form-motivo-section[_ngcontent-%COMP%]   .btn-choose-files[_ngcontent-%COMP%] {\n  background: #0b1a10;\n  border: 1px dashed #1e3827;\n  color: #cbd5e1;\n  padding: 8px 12px;\n  border-radius: 6px;\n  font-size: 12px;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  justify-content: center;\n}\n.form-motivo-section[_ngcontent-%COMP%]   .btn-choose-files[_ngcontent-%COMP%]:hover {\n  border-color: #4ade80;\n  color: #ffffff;\n}\n.form-motivo-section[_ngcontent-%COMP%]   .file-list[_ngcontent-%COMP%] {\n  list-style: none;\n  padding: 0;\n  margin: 0;\n}\n.form-motivo-section[_ngcontent-%COMP%]   .file-list[_ngcontent-%COMP%]   .file-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  background: #0b1a10;\n  border: 1px solid #183321;\n  padding: 6px 10px;\n  border-radius: 4px;\n  font-size: 11.5px;\n  margin-bottom: 4px;\n}\n.form-motivo-section[_ngcontent-%COMP%]   .file-list[_ngcontent-%COMP%]   .file-item[_ngcontent-%COMP%]   .btn-remove-file[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  color: #ff5252;\n  cursor: pointer;\n}\n.form-motivo-section[_ngcontent-%COMP%]   .btn-send-contestacao[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 42px;\n  background: #a0f025;\n  color: #050b05;\n  font-weight: 800;\n  font-size: 13px;\n  border: none;\n  border-radius: 8px;\n  margin-top: 14px;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n}\n.form-motivo-section[_ngcontent-%COMP%]   .btn-send-contestacao[_ngcontent-%COMP%]:hover:not([disabled]) {\n  background: #b5f547;\n  box-shadow: 0 0 16px rgba(160, 240, 37, 0.3);\n}\n.form-motivo-section[_ngcontent-%COMP%]   .btn-send-contestacao[_ngcontent-%COMP%]:disabled {\n  background: #233524;\n  color: #5d735e;\n  cursor: not-allowed;\n}\n.panel-map-col[_ngcontent-%COMP%] {\n  background: #112217;\n  border: 1px solid #1e3827;\n  border-radius: 12px;\n  overflow: hidden;\n  position: relative;\n  min-height: 450px;\n}\n.panel-map-col[_ngcontent-%COMP%]   .map-legend-box[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 14px;\n  right: 14px;\n  z-index: 1000;\n  background: rgba(11, 26, 16, 0.92);\n  -webkit-backdrop-filter: blur(4px);\n  backdrop-filter: blur(4px);\n  border: 1px solid #1e3827;\n  border-radius: 8px;\n  padding: 10px 14px;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);\n  font-size: 11px;\n  color: #e2e8f0;\n}\n.panel-map-col[_ngcontent-%COMP%]   .map-legend-box[_ngcontent-%COMP%]   .legend-header[_ngcontent-%COMP%] {\n  font-weight: 800;\n  font-size: 10.5px;\n  color: #86efac;\n  letter-spacing: 0.05em;\n  margin-bottom: 8px;\n  border-bottom: 1px solid #1e3827;\n  padding-bottom: 4px;\n}\n.panel-map-col[_ngcontent-%COMP%]   .map-legend-box[_ngcontent-%COMP%]   .legend-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 6px;\n}\n.panel-map-col[_ngcontent-%COMP%]   .map-legend-box[_ngcontent-%COMP%]   .legend-item[_ngcontent-%COMP%]:last-child {\n  margin-bottom: 0;\n}\n.panel-map-col[_ngcontent-%COMP%]   .map-legend-box[_ngcontent-%COMP%]   .legend-item[_ngcontent-%COMP%]   .color-box[_ngcontent-%COMP%] {\n  width: 14px;\n  height: 14px;\n  border-radius: 3px;\n  display: inline-block;\n}\n.panel-map-col[_ngcontent-%COMP%]   .map-legend-box[_ngcontent-%COMP%]   .legend-item[_ngcontent-%COMP%]   .color-box.prop-box[_ngcontent-%COMP%] {\n  background: rgba(134, 239, 172, 0.2);\n  border: 2px solid #86efac;\n}\n.panel-map-col[_ngcontent-%COMP%]   .map-legend-box[_ngcontent-%COMP%]   .legend-item[_ngcontent-%COMP%]   .color-box.det-box[_ngcontent-%COMP%] {\n  background: rgba(255, 77, 77, 0.4);\n  border: 1px solid #ff4d4d;\n}\n.panel-map-col[_ngcontent-%COMP%]   .map-legend-box[_ngcontent-%COMP%]   .legend-item[_ngcontent-%COMP%]   .color-box.selected-box[_ngcontent-%COMP%] {\n  background: rgba(255, 230, 0, 0.7);\n  border: 1px solid #ffe600;\n}\n.panel-map-col[_ngcontent-%COMP%]   .map-legend-box[_ngcontent-%COMP%]   .legend-item[_ngcontent-%COMP%]   .color-box.drawn-box[_ngcontent-%COMP%] {\n  background: rgba(0, 191, 255, 0.4);\n  border: 2px solid #00bfff;\n}\n.panel-map-col[_ngcontent-%COMP%]   .leaflet-map-container[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  min-height: 450px;\n  z-index: 1;\n}\n.empty-box[_ngcontent-%COMP%] {\n  text-align: center;\n  color: #94a3b8;\n  font-size: 12px;\n  padding: 20px;\n  font-style: italic;\n}\n.success-banner[_ngcontent-%COMP%] {\n  background: rgba(34, 197, 94, 0.15);\n  border: 1px solid #22c55e;\n  color: #4ade80;\n  padding: 10px;\n  border-radius: 6px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 12px;\n}\n/*# sourceMappingURL=contestacao-propriedade.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ContestacaoPropriedadeComponent, [{
    type: Component,
    args: [{ selector: "app-contestacao-propriedade", standalone: true, imports: [
      CommonModule,
      FormsModule,
      MatButtonModule,
      MatIconModule,
      MatCheckboxModule,
      MatFormFieldModule,
      MatInputModule,
      MatProgressSpinnerModule,
      ListarPropriedadeComponent,
      CadastrarPropriedadeComponent
    ], template: `<div class="contestacao-propriedade-wrapper">\r
\r
  <!-- VIS\xC3O 1: LISTA -->\r
  @if (viewModo() === 'LISTA') {\r
    <app-listar-propriedade\r
      [propriedades]="listaPropriedades()"\r
      modo="CONTESTACAO"\r
      (iniciarContestacao)="iniciarFluxoContestacao($event)">\r
    </app-listar-propriedade>\r
  }\r
\r
  <!-- VIS\xC3O 2: CADASTRO -->\r
  @if (viewModo() === 'CADASTRO') {\r
    <div class="nav-back mb-3">\r
      <button type="button" class="btn-voltar" (click)="voltarParaLista()">\r
        <mat-icon>arrow_back</mat-icon> Voltar para a lista\r
      </button>\r
    </div>\r
    <app-cadastrar-propriedade></app-cadastrar-propriedade>\r
  }\r
\r
  <!-- VIS\xC3O 3: SPLIT PANEL CONTESTA\xC7\xC3O -->\r
  @if (viewModo() === 'CONTESTACAO_DETECOES') {\r
    <div class="split-panel-container">\r
\r
      <!-- COLUNA ESQUERDA: LISTA E JUSTIFICATIVA -->\r
      <div class="panel-form-col">\r
        <div class="panel-header">\r
          <button type="button" class="btn-icon-back" (click)="voltarParaLista()" title="Voltar">\r
            <mat-icon>arrow_back</mat-icon>\r
          </button>\r
          <div class="header-titles">\r
            <h3>CONTESTA\xC7\xC3O AMBIENTAL</h3>\r
            <span class="sub-car font-mono">CAR: {{ propriedadeSelecionada()?.codigo_car }}</span>\r
          </div>\r
        </div>\r
\r
        <p class="desc-help">\r
          Selecione as detec\xE7\xF5es ou desenhe uma \xE1rea no mapa para contesta\xE7\xE3o t\xE9cnica:\r
        </p>\r
\r
        <div class="deteccoes-grid">\r
          @for (det of propriedadeSelecionada()?.deteccoes; track det.id_deteccao) {\r
            <div\r
              class="deteccao-card"\r
              [class.selected]="deteccoesSelecionadas().includes(det.id_deteccao)"\r
              (click)="toggleSelecaoDeteccao(det)"\r
            >\r
              <div class="card-chk">\r
                <mat-checkbox\r
                  [checked]="deteccoesSelecionadas().includes(det.id_deteccao)"\r
                  (click)="$event.stopPropagation()"\r
                  (change)="toggleSelecaoDeteccao(det)"\r
                ></mat-checkbox>\r
              </div>\r
\r
              <div class="info">\r
                <div class="flex items-center justify-between">\r
                  <span class="alerta-nome">{{ det.nome_alerta || 'Alerta Ambiental' }}</span>\r
                  <span class="alerta-area">{{ det.area_ha | number:'1.2-3':'pt-BR' }} ha</span>\r
                </div>\r
                <div class="flex items-center gap-2 mt-1">\r
                  <span class="badge-tipo">{{ det.tipo_conflito }}</span>\r
                  <button type="button" class="btn-focar-mapa" (click)="$event.stopPropagation(); focarDeteccaoNoMapa(det)">\r
                    <mat-icon>center_focus_strong</mat-icon> Ver no mapa\r
                  </button>\r
                </div>\r
              </div>\r
            </div>\r
          } @empty {\r
            <div class="empty-box">N\xE3o h\xE1 detec\xE7\xF5es autom\xE1ticas registradas nesta propriedade. Utilize a ferramenta no mapa para desenhar a \xE1rea a ser contestada.</div>\r
          }\r
        </div>\r
\r
        <!-- JUSTIFICATIVA E ANEXOS -->\r
        <div class="form-motivo-section">\r
          <label class="input-label">Motivo e Justificativa T\xE9cnica *</label>\r
          <textarea\r
            rows="4"\r
            class="textarea-florestal"\r
            [ngModel]="motivoContestacao()"\r
            (ngModelChange)="motivoContestacao.set($event)"\r
            placeholder="Descreva detalhadamente a justificativa para a contesta\xE7\xE3o da \xE1rea..."\r
          ></textarea>\r
\r
          @if (poligonoDesenhadoWkt()) {\r
            <div class="drawn-status-badge mt-2">\r
              <mat-icon>edit_location_alt</mat-icon> Pol\xEDgono desenhado manualmente anexado \xE0 contesta\xE7\xE3o.\r
            </div>\r
          }\r
\r
          <div class="upload-section mt-3">\r
            <label class="input-label">Anexar Laudos T\xE9cnicos ou Fotos</label>\r
            <input type="file" multiple id="fileAnexo" class="hidden-input" (change)="onFilesSelected($event)" accept=".pdf,image/*" />\r
            <label for="fileAnexo" class="btn-choose-files">\r
              <mat-icon>cloud_upload</mat-icon> Selecionar Arquivos\r
            </label>\r
\r
            @if (arquivosAnexos().length > 0) {\r
              <ul class="file-list mt-2">\r
                @for (arq of arquivosAnexos(); track arq.name; let i = $index) {\r
                  <li class="file-item">\r
                    <span><mat-icon>attach_file</mat-icon> {{ arq.name }}</span>\r
                    <button type="button" class="btn-remove-file" (click)="removerArquivo(i)"><mat-icon>close</mat-icon></button>\r
                  </li>\r
                }\r
              </ul>\r
            }\r
          </div>\r
\r
          <button\r
            type="button"\r
            class="btn-send-contestacao"\r
            (click)="enviarContestacao()"\r
            [disabled]="loadingEnvio() || (!deteccoesSelecionadas().length && !poligonoDesenhadoWkt()) || !motivoContestacao().trim()"\r
          >\r
            @if (loadingEnvio()) {\r
              <mat-spinner diameter="20"></mat-spinner>\r
            } @else {\r
              <mat-icon>send</mat-icon>\r
              <span>Enviar Contesta\xE7\xE3o</span>\r
            }\r
          </button>\r
        </div>\r
\r
        @if (mensagemSucesso()) {\r
          <div class="success-banner mt-3">\r
            <mat-icon>check_circle</mat-icon>\r
            <span>{{ mensagemSucesso() }}</span>\r
          </div>\r
        }\r
      </div>\r
\r
      <!-- COLUNA DIREITA: MAPA + LEGENDA COMPLETA -->\r
      <div class="panel-map-col">\r
\r
        <!-- \u{1F7E2} LEGENDA SOBREPOSTA NO CANTO SUPERIOR DIREITO -->\r
        <div class="map-legend-box">\r
          <div class="legend-header">LEGENDA DO MAPA</div>\r
          <div class="legend-item">\r
            <span class="color-box prop-box"></span>\r
            <span>Limite do Im\xF3vel (CAR)</span>\r
          </div>\r
          <div class="legend-item">\r
            <span class="color-box det-box"></span>\r
            <span>Detec\xE7\xE3o Ambiental</span>\r
          </div>\r
          <div class="legend-item">\r
            <span class="color-box selected-box"></span>\r
            <span>Detec\xE7\xE3o Selecionada</span>\r
          </div>\r
          <div class="legend-item">\r
            <span class="color-box drawn-box"></span>\r
            <span>Pol\xEDgono Desenhado (Manual)</span>\r
          </div>\r
        </div>\r
\r
        <div #mapElement class="leaflet-map-container"></div>\r
      </div>\r
\r
    </div>\r
  }\r
</div>\r
`, styles: ['@charset "UTF-8";\n\n/* src/app/pages/contestacoes/produtor/contestacao-propriedade.component/contestacao-propriedade.component.scss */\n.contestacao-propriedade-wrapper {\n  width: 100%;\n  color: #e2e8f0;\n  font-family: "Inter", sans-serif;\n}\n.btn-voltar {\n  background: #0b1a10;\n  border: 1px solid #1e3827;\n  color: #86efac;\n  padding: 6px 14px;\n  border-radius: 6px;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  font-weight: 700;\n}\n.btn-voltar:hover {\n  border-color: #4ade80;\n  color: #ffffff;\n}\n.split-panel-container {\n  display: grid;\n  grid-template-columns: 480px 1fr;\n  gap: 16px;\n  min-height: calc(100vh - 120px);\n}\n@media (max-width: 1024px) {\n  .split-panel-container {\n    grid-template-columns: 1fr;\n  }\n}\n.panel-form-col {\n  background: #112217;\n  border: 1px solid #1e3827;\n  border-radius: 12px;\n  padding: 20px;\n  display: flex;\n  flex-direction: column;\n}\n.panel-form-col .panel-header {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 12px;\n  padding-bottom: 12px;\n  border-bottom: 1px solid #1e3827;\n}\n.panel-form-col .panel-header .btn-icon-back {\n  background: #0b1a10;\n  border: 1px solid #1e3827;\n  color: #86efac;\n  width: 34px;\n  height: 34px;\n  border-radius: 6px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n}\n.panel-form-col .panel-header .btn-icon-back:hover {\n  border-color: #4ade80;\n}\n.panel-form-col .panel-header .header-titles h3 {\n  font-size: 15px;\n  font-weight: 800;\n  color: #ffffff;\n  margin: 0;\n}\n.panel-form-col .panel-header .header-titles .sub-car {\n  font-size: 11px;\n  color: #a0f025;\n}\n.panel-form-col .desc-help {\n  font-size: 12px;\n  color: #94a3b8;\n  margin-bottom: 14px;\n}\n.deteccoes-grid {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  max-height: 250px;\n  overflow-y: auto;\n  padding-right: 4px;\n  margin-bottom: 16px;\n}\n.deteccoes-grid::-webkit-scrollbar {\n  width: 5px;\n}\n.deteccoes-grid::-webkit-scrollbar-thumb {\n  background: #1e3827;\n  border-radius: 4px;\n}\n.deteccoes-grid .deteccao-card {\n  background: #0b1a10;\n  border: 1px solid #183321;\n  border-radius: 8px;\n  padding: 10px 12px;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.deteccoes-grid .deteccao-card:hover {\n  border-color: #4ade80;\n}\n.deteccoes-grid .deteccao-card.selected {\n  border-color: #ffe600;\n  background: #24220b;\n}\n.deteccoes-grid .deteccao-card .info {\n  flex: 1;\n}\n.deteccoes-grid .deteccao-card .info .alerta-nome {\n  font-weight: 700;\n  font-size: 12.5px;\n  color: #ffffff;\n}\n.deteccoes-grid .deteccao-card .info .alerta-area {\n  font-size: 11.5px;\n  color: #ff5252;\n  font-weight: 700;\n}\n.deteccoes-grid .deteccao-card .info .badge-tipo {\n  background: rgba(255, 77, 77, 0.15);\n  color: #ff5252;\n  font-size: 10px;\n  font-weight: 800;\n  padding: 2px 6px;\n  border-radius: 4px;\n}\n.deteccoes-grid .deteccao-card .info .btn-focar-mapa {\n  background: transparent;\n  border: none;\n  color: #86efac;\n  font-size: 10.5px;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 2px;\n}\n.deteccoes-grid .deteccao-card .info .btn-focar-mapa mat-icon {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n}\n.deteccoes-grid .deteccao-card .info .btn-focar-mapa:hover {\n  text-decoration: underline;\n  color: #ffffff;\n}\n.form-motivo-section {\n  border-top: 1px solid #1e3827;\n  padding-top: 14px;\n}\n.form-motivo-section .input-label {\n  font-size: 12px;\n  color: #86efac;\n  font-weight: 700;\n  display: block;\n  margin-bottom: 6px;\n}\n.form-motivo-section .textarea-florestal {\n  width: 100%;\n  background: #0b1a10;\n  border: 1px solid #1e3827;\n  border-radius: 6px;\n  padding: 10px;\n  color: #ffffff;\n  font-size: 12px;\n  outline: none;\n  box-sizing: border-box;\n}\n.form-motivo-section .textarea-florestal:focus {\n  border-color: #4ade80;\n}\n.form-motivo-section .drawn-status-badge {\n  background: rgba(0, 191, 255, 0.15);\n  border: 1px solid #00bfff;\n  color: #00bfff;\n  font-size: 11px;\n  padding: 6px 10px;\n  border-radius: 4px;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.form-motivo-section .drawn-status-badge mat-icon {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n}\n.form-motivo-section .hidden-input {\n  display: none;\n}\n.form-motivo-section .btn-choose-files {\n  background: #0b1a10;\n  border: 1px dashed #1e3827;\n  color: #cbd5e1;\n  padding: 8px 12px;\n  border-radius: 6px;\n  font-size: 12px;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  justify-content: center;\n}\n.form-motivo-section .btn-choose-files:hover {\n  border-color: #4ade80;\n  color: #ffffff;\n}\n.form-motivo-section .file-list {\n  list-style: none;\n  padding: 0;\n  margin: 0;\n}\n.form-motivo-section .file-list .file-item {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  background: #0b1a10;\n  border: 1px solid #183321;\n  padding: 6px 10px;\n  border-radius: 4px;\n  font-size: 11.5px;\n  margin-bottom: 4px;\n}\n.form-motivo-section .file-list .file-item .btn-remove-file {\n  background: none;\n  border: none;\n  color: #ff5252;\n  cursor: pointer;\n}\n.form-motivo-section .btn-send-contestacao {\n  width: 100%;\n  height: 42px;\n  background: #a0f025;\n  color: #050b05;\n  font-weight: 800;\n  font-size: 13px;\n  border: none;\n  border-radius: 8px;\n  margin-top: 14px;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n}\n.form-motivo-section .btn-send-contestacao:hover:not([disabled]) {\n  background: #b5f547;\n  box-shadow: 0 0 16px rgba(160, 240, 37, 0.3);\n}\n.form-motivo-section .btn-send-contestacao:disabled {\n  background: #233524;\n  color: #5d735e;\n  cursor: not-allowed;\n}\n.panel-map-col {\n  background: #112217;\n  border: 1px solid #1e3827;\n  border-radius: 12px;\n  overflow: hidden;\n  position: relative;\n  min-height: 450px;\n}\n.panel-map-col .map-legend-box {\n  position: absolute;\n  top: 14px;\n  right: 14px;\n  z-index: 1000;\n  background: rgba(11, 26, 16, 0.92);\n  -webkit-backdrop-filter: blur(4px);\n  backdrop-filter: blur(4px);\n  border: 1px solid #1e3827;\n  border-radius: 8px;\n  padding: 10px 14px;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);\n  font-size: 11px;\n  color: #e2e8f0;\n}\n.panel-map-col .map-legend-box .legend-header {\n  font-weight: 800;\n  font-size: 10.5px;\n  color: #86efac;\n  letter-spacing: 0.05em;\n  margin-bottom: 8px;\n  border-bottom: 1px solid #1e3827;\n  padding-bottom: 4px;\n}\n.panel-map-col .map-legend-box .legend-item {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 6px;\n}\n.panel-map-col .map-legend-box .legend-item:last-child {\n  margin-bottom: 0;\n}\n.panel-map-col .map-legend-box .legend-item .color-box {\n  width: 14px;\n  height: 14px;\n  border-radius: 3px;\n  display: inline-block;\n}\n.panel-map-col .map-legend-box .legend-item .color-box.prop-box {\n  background: rgba(134, 239, 172, 0.2);\n  border: 2px solid #86efac;\n}\n.panel-map-col .map-legend-box .legend-item .color-box.det-box {\n  background: rgba(255, 77, 77, 0.4);\n  border: 1px solid #ff4d4d;\n}\n.panel-map-col .map-legend-box .legend-item .color-box.selected-box {\n  background: rgba(255, 230, 0, 0.7);\n  border: 1px solid #ffe600;\n}\n.panel-map-col .map-legend-box .legend-item .color-box.drawn-box {\n  background: rgba(0, 191, 255, 0.4);\n  border: 2px solid #00bfff;\n}\n.panel-map-col .leaflet-map-container {\n  width: 100%;\n  height: 100%;\n  min-height: 450px;\n  z-index: 1;\n}\n.empty-box {\n  text-align: center;\n  color: #94a3b8;\n  font-size: 12px;\n  padding: 20px;\n  font-style: italic;\n}\n.success-banner {\n  background: rgba(34, 197, 94, 0.15);\n  border: 1px solid #22c55e;\n  color: #4ade80;\n  padding: 10px;\n  border-radius: 6px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 12px;\n}\n/*# sourceMappingURL=contestacao-propriedade.component.css.map */\n'] }]
  }], () => [], { mapElement: [{
    type: ViewChild,
    args: ["mapElement"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ContestacaoPropriedadeComponent, { className: "ContestacaoPropriedadeComponent", filePath: "src/app/pages/contestacoes/produtor/contestacao-propriedade.component/contestacao-propriedade.component.ts", lineNumber: 41 });
})();
export {
  ContestacaoPropriedadeComponent
};
//# sourceMappingURL=chunk-YJCI7ZON.mjs.map
