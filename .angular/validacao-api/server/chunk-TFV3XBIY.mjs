import './polyfills.server.mjs';
import {
  DashboardProdutorGlebaCardComponent
} from "./chunk-GN33A3B3.mjs";
import {
  MatInput,
  MatInputModule
} from "./chunk-SCEATTCT.mjs";
import {
  MatFormFieldModule
} from "./chunk-A7BULI7G.mjs";
import {
  MatFormField,
  MatLabel,
  MatSuffix
} from "./chunk-TXYGOL26.mjs";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-TYKGGHG3.mjs";
import {
  Router
} from "./chunk-62YVEFXO.mjs";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-PJSQ3NJ2.mjs";
import {
  MatIcon,
  MatIconModule
} from "./chunk-CHRBSP5S.mjs";
import {
  MatButton,
  MatButtonModule,
  MatIconButton
} from "./chunk-52AIZPC2.mjs";
import {
  PessoaService
} from "./chunk-XFC5AFPZ.mjs";
import {
  CommonModule,
  CurrencyPipe,
  DatePipe,
  HttpClient,
  HttpParams,
  environment
} from "./chunk-3WEWMDMD.mjs";
import {
  Component,
  EventEmitter,
  Injectable,
  Input,
  Output,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵpipeBind4,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-W6DPN5J2.mjs";

// src/app/pages/propriedades/propriedade.service.ts
var PropriedadeService = class _PropriedadeService {
  http = inject(HttpClient);
  baseUrl = environment.urlProc;
  // Consulta pública de compliance por CAR
  consultarComplianceCar(codImovel, raioMetros = 500) {
    const params = new HttpParams().set("cod_imovel", codImovel).set("raio_metros", raioMetros.toString());
    return this.http.get(`${this.baseUrl}/ambiental/car/compliance`, { params });
  }
  // Lista propriedades cadastradas para o produtor
  listarPropriedadesProdutor(idProdutor) {
    return this.http.get(`${this.baseUrl}/propriedades/produtor/${idProdutor}`);
  }
  obterDetalhesPropriedade(idPropriedade) {
    return this.http.get(`${this.baseUrl}/propriedades/${idPropriedade}/detalhes`);
  }
  cadastrarPropriedade(codigoCar, id_produtor) {
    const params = new HttpParams().set("id_produtor", id_produtor.toString());
    return this.http.post(`${this.baseUrl}/propriedades/cadastrar`, { codigo_car: codigoCar }, { params });
  }
  // Envia contestação referente a uma ou mais detecções selecionadas
  enviarContestacao(payload) {
    return this.http.post(`${this.baseUrl}/contestacoes/propriedade`, payload);
  }
  vincularSocio(idPropriedade, socioDto) {
    return this.http.post(`${this.baseUrl}/propriedades/${idPropriedade}/socios`, socioDto);
  }
  static \u0275fac = function PropriedadeService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PropriedadeService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PropriedadeService, factory: _PropriedadeService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PropriedadeService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/pages/propriedades/components/listar-propriedade.component/listar-propriedade.component.ts
var _forTrack0 = ($index, $item) => $item.id_propriedade;
function ListarPropriedadeComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 9);
    \u0275\u0275listener("click", function ListarPropriedadeComponent_Conditional_7_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.novaPropriedadeClick.emit());
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Cadastrar Propriedade");
    \u0275\u0275elementEnd()();
  }
}
function ListarPropriedadeComponent_For_28_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 16);
    \u0275\u0275listener("click", function ListarPropriedadeComponent_For_28_Conditional_17_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const prop_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onDetalhes(prop_r4));
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "visibility");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(3, "button", 17);
    \u0275\u0275listener("click", function ListarPropriedadeComponent_For_28_Conditional_17_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r3);
      const prop_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onVerificarMulta(prop_r4));
    });
    \u0275\u0275elementStart(4, "mat-icon");
    \u0275\u0275text(5, "monetization_on");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "button", 18);
    \u0275\u0275listener("click", function ListarPropriedadeComponent_For_28_Conditional_17_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r3);
      const prop_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onAdicionarSocio(prop_r4));
    });
    \u0275\u0275elementStart(7, "mat-icon");
    \u0275\u0275text(8, "person_add");
    \u0275\u0275elementEnd()();
  }
}
function ListarPropriedadeComponent_For_28_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 19);
    \u0275\u0275listener("click", function ListarPropriedadeComponent_For_28_Conditional_18_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const prop_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onContestar(prop_r4));
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "gavel");
    \u0275\u0275elementEnd()();
  }
}
function ListarPropriedadeComponent_For_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 10);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 11);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 8)(6, "span", 12);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "td", 13);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td", 8)(11, "span", 14);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "td");
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "td", 8);
    \u0275\u0275conditionalCreate(17, ListarPropriedadeComponent_For_28_Conditional_17_Template, 9, 0);
    \u0275\u0275conditionalCreate(18, ListarPropriedadeComponent_For_28_Conditional_18_Template, 3, 0, "button", 15);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const prop_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(prop_r4.codigo_car);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", prop_r4.area_hectares, " ha");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("alert", prop_r4.total_deteccoes > 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", prop_r4.total_deteccoes, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", prop_r4.area_desmatada_ha, " ha");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("danger", prop_r4.tem_sobreposicao_app_rl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", prop_r4.tem_sobreposicao_app_rl ? "SIM" : "N\xC3O", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(15, 12, prop_r4.data_criacao, "dd/MM/yyyy HH:mm"));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.modo === "GERENCIAMENTO" ? 17 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.modo === "CONTESTACAO" ? 18 : -1);
  }
}
function ListarPropriedadeComponent_ForEmpty_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 20)(2, "div", 21)(3, "mat-icon", 22);
    \u0275\u0275text(4, "search_off");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6, "Nenhuma propriedade cadastrada.");
    \u0275\u0275elementEnd()()()();
  }
}
var ListarPropriedadeComponent = class _ListarPropriedadeComponent {
  propriedades = [];
  modo = "GERENCIAMENTO";
  iniciarContestacao = new EventEmitter();
  novaPropriedadeClick = new EventEmitter();
  detalhesClick = new EventEmitter();
  adicionarSocioClick = new EventEmitter();
  verificarMultaClick = new EventEmitter();
  router = inject(Router);
  onContestar(prop) {
    if (this.iniciarContestacao.observed) {
      this.iniciarContestacao.emit(prop);
    } else {
      this.router.navigateByUrl(`/cadastro-contestacao-propriedade/${prop.id_propriedade}`);
    }
  }
  onDetalhes(prop) {
    this.detalhesClick.emit(prop);
  }
  onAdicionarSocio(propriedade) {
    this.adicionarSocioClick.emit(propriedade);
  }
  onVerificarMulta(propriedade) {
    this.verificarMultaClick.emit(propriedade);
  }
  static \u0275fac = function ListarPropriedadeComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ListarPropriedadeComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ListarPropriedadeComponent, selectors: [["app-listar-propriedade"]], inputs: { propriedades: "propriedades", modo: "modo" }, outputs: { iniciarContestacao: "iniciarContestacao", novaPropriedadeClick: "novaPropriedadeClick", detalhesClick: "detalhesClick", adicionarSocioClick: "adicionarSocioClick", verificarMultaClick: "verificarMultaClick" }, decls: 30, vars: 2, consts: [[1, "list-card"], [1, "list-header"], [1, "title-group"], [1, "sub-title"], ["mat-flat-button", "", 1, "btn-cadastrar"], [1, "table-responsive"], [1, "agro-table"], [1, "text-right"], [1, "text-center"], ["mat-flat-button", "", 1, "btn-cadastrar", 3, "click"], [1, "car-code"], [1, "text-right", "font-bold"], [1, "badge"], [1, "text-right", "danger-text"], [1, "status-tag"], ["mat-icon-button", "", "title", "Realizar Contesta\xE7\xE3o", 1, "btn-action", "btn-gavel"], ["mat-icon-button", "", "title", "Ver Detalhes", 1, "btn-action", 3, "click"], ["mat-icon-button", "", "title", "Verificar Multa", 1, "btn-action", "btn-multa", 3, "click"], ["mat-icon-button", "", "title", "Adicionar S\xF3cio", 1, "btn-action", 3, "click"], ["mat-icon-button", "", "title", "Realizar Contesta\xE7\xE3o", 1, "btn-action", "btn-gavel", 3, "click"], ["colspan", "7", 1, "empty-row"], [1, "empty-content"], [1, "empty-icon"]], template: function ListarPropriedadeComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "h3");
      \u0275\u0275text(4, "MINHAS PROPRIEDADES RURAIS");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "span", 3);
      \u0275\u0275text(6, "Gerenciamento de Im\xF3veis Rurais e Conformidade Ambiental");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(7, ListarPropriedadeComponent_Conditional_7_Template, 5, 0, "button", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "div", 5)(9, "table", 6)(10, "thead")(11, "tr")(12, "th");
      \u0275\u0275text(13, "C\xD3DIGO CAR");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "th", 7);
      \u0275\u0275text(15, "\xC1REA (HA)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "th", 8);
      \u0275\u0275text(17, "ALERTAS");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "th", 7);
      \u0275\u0275text(19, "DESMATADO (HA)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "th", 8);
      \u0275\u0275text(21, "APP/RL");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "th");
      \u0275\u0275text(23, "CADASTRO");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "th", 8);
      \u0275\u0275text(25, "A\xC7\xD5ES");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(26, "tbody");
      \u0275\u0275repeaterCreate(27, ListarPropriedadeComponent_For_28_Template, 19, 15, "tr", null, _forTrack0, false, ListarPropriedadeComponent_ForEmpty_29_Template, 7, 0, "tr");
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(7);
      \u0275\u0275conditional(ctx.modo === "GERENCIAMENTO" ? 7 : -1);
      \u0275\u0275advance(20);
      \u0275\u0275repeater(ctx.propriedades);
    }
  }, dependencies: [CommonModule, MatButtonModule, MatButton, MatIconButton, MatIconModule, MatIcon, DatePipe], styles: ['\n\n[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n}\n.list-card[_ngcontent-%COMP%] {\n  background-color: #0c140d;\n  border: 1px solid #1a2a1d;\n  border-radius: 12px;\n  padding: 24px;\n  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);\n  color: #e0e8e0;\n  font-family: "Inter", sans-serif;\n}\n.list-card[_ngcontent-%COMP%]   .list-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 24px;\n  padding-bottom: 16px;\n  border-bottom: 1px solid #1a2a1d;\n}\n.list-card[_ngcontent-%COMP%]   .list-header[_ngcontent-%COMP%]   .title-group[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 700;\n  color: #ffffff;\n  margin: 0 0 4px 0;\n  letter-spacing: 0.5px;\n}\n.list-card[_ngcontent-%COMP%]   .list-header[_ngcontent-%COMP%]   .title-group[_ngcontent-%COMP%]   .sub-title[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: #839884;\n}\n.list-card[_ngcontent-%COMP%]   .list-header[_ngcontent-%COMP%]   .btn-cadastrar[_ngcontent-%COMP%] {\n  background-color: #a0f025 !important;\n  color: #081009 !important;\n  font-weight: 700;\n  border-radius: 8px;\n  padding: 0 20px;\n  height: 42px;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n}\n.list-card[_ngcontent-%COMP%]   .list-header[_ngcontent-%COMP%]   .btn-cadastrar[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  width: 1.2rem;\n  height: 1.2rem;\n  color: #081009;\n}\n.list-card[_ngcontent-%COMP%]   .list-header[_ngcontent-%COMP%]   .btn-cadastrar[_ngcontent-%COMP%]:hover {\n  background-color: #8ce010 !important;\n  box-shadow: 0 0 12px rgba(160, 240, 37, 0.4);\n}\n.list-card[_ngcontent-%COMP%]   .table-responsive[_ngcontent-%COMP%] {\n  width: 100%;\n  overflow-x: auto;\n  border-radius: 8px;\n  border: 1px solid #1a2a1d;\n}\n.list-card[_ngcontent-%COMP%]   .agro-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  background-color: #101a11;\n}\n.list-card[_ngcontent-%COMP%]   .agro-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background-color: #142215;\n  color: #a0b4a1;\n  font-size: 0.72rem;\n  font-weight: 700;\n  letter-spacing: 0.8px;\n  padding: 14px 16px;\n  text-transform: uppercase;\n  border-bottom: 1px solid #1a2a1d;\n  white-space: nowrap;\n}\n.list-card[_ngcontent-%COMP%]   .agro-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 14px 16px;\n  font-size: 0.85rem;\n  color: #d1ded2;\n  border-bottom: 1px solid #182619;\n  vertical-align: middle;\n}\n.list-card[_ngcontent-%COMP%]   .agro-table[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child   td[_ngcontent-%COMP%] {\n  border-bottom: none;\n}\n.list-card[_ngcontent-%COMP%]   .agro-table[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover   td[_ngcontent-%COMP%] {\n  background-color: #142215;\n}\n.list-card[_ngcontent-%COMP%]   .agro-table[_ngcontent-%COMP%]   .car-code[_ngcontent-%COMP%] {\n  font-family: "JetBrains Mono", monospace;\n  font-weight: 600;\n  color: #ffffff;\n  font-size: 0.82rem;\n}\n.list-card[_ngcontent-%COMP%]   .agro-table[_ngcontent-%COMP%]   .text-right[_ngcontent-%COMP%] {\n  text-align: right;\n}\n.list-card[_ngcontent-%COMP%]   .agro-table[_ngcontent-%COMP%]   .text-center[_ngcontent-%COMP%] {\n  text-align: center;\n}\n.list-card[_ngcontent-%COMP%]   .agro-table[_ngcontent-%COMP%]   .font-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.list-card[_ngcontent-%COMP%]   .agro-table[_ngcontent-%COMP%]   .danger-text[_ngcontent-%COMP%] {\n  color: #ff5252;\n  font-weight: 600;\n}\n.list-card[_ngcontent-%COMP%]   .agro-table[_ngcontent-%COMP%]   .badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 3px 8px;\n  border-radius: 12px;\n  background-color: #1a2e1c;\n  color: #a0f025;\n  font-size: 0.75rem;\n  font-weight: 700;\n}\n.list-card[_ngcontent-%COMP%]   .agro-table[_ngcontent-%COMP%]   .badge.alert[_ngcontent-%COMP%] {\n  background-color: rgba(255, 82, 82, 0.15);\n  color: #ff5252;\n  border: 1px solid rgba(255, 82, 82, 0.3);\n}\n.list-card[_ngcontent-%COMP%]   .agro-table[_ngcontent-%COMP%]   .status-tag[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 2px 8px;\n  border-radius: 4px;\n  background-color: rgba(160, 240, 37, 0.1);\n  color: #a0f025;\n  font-size: 0.72rem;\n  font-weight: 700;\n}\n.list-card[_ngcontent-%COMP%]   .agro-table[_ngcontent-%COMP%]   .status-tag.danger[_ngcontent-%COMP%] {\n  background-color: rgba(255, 82, 82, 0.15);\n  color: #ff5252;\n}\n.list-card[_ngcontent-%COMP%]   .agro-table[_ngcontent-%COMP%]   .btn-action[_ngcontent-%COMP%] {\n  color: #a0f025;\n}\n.list-card[_ngcontent-%COMP%]   .agro-table[_ngcontent-%COMP%]   .btn-action[_ngcontent-%COMP%]:hover {\n  background-color: rgba(160, 240, 37, 0.12);\n}\n.list-card[_ngcontent-%COMP%]   .agro-table[_ngcontent-%COMP%]   .empty-row[_ngcontent-%COMP%] {\n  padding: 48px 16px;\n  text-align: center;\n}\n.list-card[_ngcontent-%COMP%]   .agro-table[_ngcontent-%COMP%]   .empty-row[_ngcontent-%COMP%]   .empty-content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 12px;\n  color: #6b826c;\n}\n.list-card[_ngcontent-%COMP%]   .agro-table[_ngcontent-%COMP%]   .empty-row[_ngcontent-%COMP%]   .empty-content[_ngcontent-%COMP%]   .empty-icon[_ngcontent-%COMP%] {\n  font-size: 2rem;\n  width: 2rem;\n  height: 2rem;\n  color: #435744;\n}\n.list-card[_ngcontent-%COMP%]   .agro-table[_ngcontent-%COMP%]   .empty-row[_ngcontent-%COMP%]   .empty-content[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 0.88rem;\n  color: #839884;\n}\n/*# sourceMappingURL=listar-propriedade.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ListarPropriedadeComponent, [{
    type: Component,
    args: [{ selector: "app-listar-propriedade", standalone: true, imports: [CommonModule, DatePipe, MatButtonModule, MatIconModule], template: `<div class="list-card">\r
  <div class="list-header">\r
    <div class="title-group">\r
      <h3>MINHAS PROPRIEDADES RURAIS</h3>\r
      <span class="sub-title">Gerenciamento de Im\xF3veis Rurais e Conformidade Ambiental</span>\r
    </div>\r
\r
    <!-- Exibe o bot\xE3o de cadastrar apenas no modo GERENCIAMENTO -->\r
    @if (modo === 'GERENCIAMENTO') {\r
      <button mat-flat-button class="btn-cadastrar" (click)="novaPropriedadeClick.emit()">\r
        <mat-icon>add</mat-icon>\r
        <span>Cadastrar Propriedade</span>\r
      </button>\r
    }\r
  </div>\r
\r
  <div class="table-responsive">\r
    <table class="agro-table">\r
      <thead>\r
      <tr>\r
        <th>C\xD3DIGO CAR</th>\r
        <th class="text-right">\xC1REA (HA)</th>\r
        <th class="text-center">ALERTAS</th>\r
        <th class="text-right">DESMATADO (HA)</th>\r
        <th class="text-center">APP/RL</th>\r
        <th>CADASTRO</th>\r
        <th class="text-center">A\xC7\xD5ES</th>\r
      </tr>\r
      </thead>\r
      <tbody>\r
        @for (prop of propriedades; track prop.id_propriedade) {\r
          <tr>\r
            <td class="car-code">{{ prop.codigo_car }}</td>\r
            <td class="text-right font-bold">{{ prop.area_hectares }} ha</td>\r
            <td class="text-center">\r
              <span class="badge" [class.alert]="prop.total_deteccoes > 0">\r
                {{ prop.total_deteccoes }}\r
              </span>\r
            </td>\r
            <td class="text-right danger-text">{{ prop.area_desmatada_ha }} ha</td>\r
            <td class="text-center">\r
              <span class="status-tag" [class.danger]="prop.tem_sobreposicao_app_rl">\r
                {{ prop.tem_sobreposicao_app_rl ? 'SIM' : 'N\xC3O' }}\r
              </span>\r
            </td>\r
            <td>{{ prop.data_criacao | date:'dd/MM/yyyy HH:mm' }}</td>\r
            <td class="text-center">\r
\r
              <!-- MODO GERENCIAMENTO: Exibe bot\xF5es de Detalhes e Edi\xE7\xE3o -->\r
              @if (modo === 'GERENCIAMENTO') {\r
                <button mat-icon-button class="btn-action" (click)="onDetalhes(prop)" title="Ver Detalhes">\r
                  <mat-icon>visibility</mat-icon>\r
                </button>\r
\r
                <button mat-icon-button class="btn-action btn-multa" (click)="onVerificarMulta(prop)" title="Verificar Multa">\r
                  <mat-icon>monetization_on</mat-icon>\r
                </button>\r
\r
                <button mat-icon-button class="btn-action" (click)="onAdicionarSocio(prop)" title="Adicionar S\xF3cio">\r
                  <mat-icon>person_add</mat-icon>\r
                </button>\r
              }\r
\r
              <!-- MODO CONTESTACAO: Exibe apenas o bot\xE3o de Contesta\xE7\xE3o -->\r
              @if (modo === 'CONTESTACAO') {\r
                <button mat-icon-button class="btn-action btn-gavel" (click)="onContestar(prop)" title="Realizar Contesta\xE7\xE3o">\r
                  <mat-icon>gavel</mat-icon>\r
                </button>\r
              }\r
\r
            </td>\r
          </tr>\r
        } @empty {\r
          <tr>\r
            <td colspan="7" class="empty-row">\r
              <div class="empty-content">\r
                <mat-icon class="empty-icon">search_off</mat-icon>\r
                <span>Nenhuma propriedade cadastrada.</span>\r
              </div>\r
            </td>\r
          </tr>\r
        }\r
      </tbody>\r
    </table>\r
  </div>\r
</div>\r
`, styles: ['/* src/app/pages/propriedades/components/listar-propriedade.component/listar-propriedade.component.scss */\n:host {\n  display: block;\n  width: 100%;\n}\n.list-card {\n  background-color: #0c140d;\n  border: 1px solid #1a2a1d;\n  border-radius: 12px;\n  padding: 24px;\n  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);\n  color: #e0e8e0;\n  font-family: "Inter", sans-serif;\n}\n.list-card .list-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 24px;\n  padding-bottom: 16px;\n  border-bottom: 1px solid #1a2a1d;\n}\n.list-card .list-header .title-group h3 {\n  font-size: 1.2rem;\n  font-weight: 700;\n  color: #ffffff;\n  margin: 0 0 4px 0;\n  letter-spacing: 0.5px;\n}\n.list-card .list-header .title-group .sub-title {\n  font-size: 0.75rem;\n  color: #839884;\n}\n.list-card .list-header .btn-cadastrar {\n  background-color: #a0f025 !important;\n  color: #081009 !important;\n  font-weight: 700;\n  border-radius: 8px;\n  padding: 0 20px;\n  height: 42px;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n}\n.list-card .list-header .btn-cadastrar mat-icon {\n  font-size: 1.2rem;\n  width: 1.2rem;\n  height: 1.2rem;\n  color: #081009;\n}\n.list-card .list-header .btn-cadastrar:hover {\n  background-color: #8ce010 !important;\n  box-shadow: 0 0 12px rgba(160, 240, 37, 0.4);\n}\n.list-card .table-responsive {\n  width: 100%;\n  overflow-x: auto;\n  border-radius: 8px;\n  border: 1px solid #1a2a1d;\n}\n.list-card .agro-table {\n  width: 100%;\n  border-collapse: collapse;\n  background-color: #101a11;\n}\n.list-card .agro-table th {\n  background-color: #142215;\n  color: #a0b4a1;\n  font-size: 0.72rem;\n  font-weight: 700;\n  letter-spacing: 0.8px;\n  padding: 14px 16px;\n  text-transform: uppercase;\n  border-bottom: 1px solid #1a2a1d;\n  white-space: nowrap;\n}\n.list-card .agro-table td {\n  padding: 14px 16px;\n  font-size: 0.85rem;\n  color: #d1ded2;\n  border-bottom: 1px solid #182619;\n  vertical-align: middle;\n}\n.list-card .agro-table tr:last-child td {\n  border-bottom: none;\n}\n.list-card .agro-table tr:hover td {\n  background-color: #142215;\n}\n.list-card .agro-table .car-code {\n  font-family: "JetBrains Mono", monospace;\n  font-weight: 600;\n  color: #ffffff;\n  font-size: 0.82rem;\n}\n.list-card .agro-table .text-right {\n  text-align: right;\n}\n.list-card .agro-table .text-center {\n  text-align: center;\n}\n.list-card .agro-table .font-bold {\n  font-weight: 700;\n}\n.list-card .agro-table .danger-text {\n  color: #ff5252;\n  font-weight: 600;\n}\n.list-card .agro-table .badge {\n  display: inline-block;\n  padding: 3px 8px;\n  border-radius: 12px;\n  background-color: #1a2e1c;\n  color: #a0f025;\n  font-size: 0.75rem;\n  font-weight: 700;\n}\n.list-card .agro-table .badge.alert {\n  background-color: rgba(255, 82, 82, 0.15);\n  color: #ff5252;\n  border: 1px solid rgba(255, 82, 82, 0.3);\n}\n.list-card .agro-table .status-tag {\n  display: inline-block;\n  padding: 2px 8px;\n  border-radius: 4px;\n  background-color: rgba(160, 240, 37, 0.1);\n  color: #a0f025;\n  font-size: 0.72rem;\n  font-weight: 700;\n}\n.list-card .agro-table .status-tag.danger {\n  background-color: rgba(255, 82, 82, 0.15);\n  color: #ff5252;\n}\n.list-card .agro-table .btn-action {\n  color: #a0f025;\n}\n.list-card .agro-table .btn-action:hover {\n  background-color: rgba(160, 240, 37, 0.12);\n}\n.list-card .agro-table .empty-row {\n  padding: 48px 16px;\n  text-align: center;\n}\n.list-card .agro-table .empty-row .empty-content {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 12px;\n  color: #6b826c;\n}\n.list-card .agro-table .empty-row .empty-content .empty-icon {\n  font-size: 2rem;\n  width: 2rem;\n  height: 2rem;\n  color: #435744;\n}\n.list-card .agro-table .empty-row .empty-content span {\n  font-size: 0.88rem;\n  color: #839884;\n}\n/*# sourceMappingURL=listar-propriedade.component.css.map */\n'] }]
  }], null, { propriedades: [{
    type: Input
  }], modo: [{
    type: Input
  }], iniciarContestacao: [{
    type: Output
  }], novaPropriedadeClick: [{
    type: Output
  }], detalhesClick: [{
    type: Output
  }], adicionarSocioClick: [{
    type: Output
  }], verificarMultaClick: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ListarPropriedadeComponent, { className: "ListarPropriedadeComponent", filePath: "src/app/pages/propriedades/components/listar-propriedade.component/listar-propriedade.component.ts", lineNumber: 17 });
})();

// src/app/pages/propriedades/components/cadastrar-propriedade.component/cadastrar-propriedade.component.ts
function CadastrarPropriedadeComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275element(1, "mat-spinner", 11);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Varrendo camadas do PostGIS e PRODES...");
    \u0275\u0275elementEnd()();
  }
}
function CadastrarPropriedadeComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9)(1, "mat-icon");
    \u0275\u0275text(2, "error");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.erroMensagem());
  }
}
function CadastrarPropriedadeComponent_Conditional_17_For_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 22);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const alerta_r3 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(alerta_r3.nome || alerta_r3.descricao);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(alerta_r3.tipo_conflito);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", alerta_r3.area_ha, " ha");
  }
}
function CadastrarPropriedadeComponent_Conditional_17_ForEmpty_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 26);
    \u0275\u0275text(2, "Nenhum conflito ambiental detectado.");
    \u0275\u0275elementEnd()();
  }
}
function CadastrarPropriedadeComponent_Conditional_17_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 25);
  }
}
function CadastrarPropriedadeComponent_Conditional_17_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon");
    \u0275\u0275text(1, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Confirmar e Salvar Propriedade");
    \u0275\u0275elementEnd();
  }
}
function CadastrarPropriedadeComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 10)(1, "div", 12)(2, "div", 13)(3, "span", 14);
    \u0275\u0275text(4, "M\xD3DULOS FISCAIS");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 15);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 13)(8, "span", 14);
    \u0275\u0275text(9, "DESMATAMENTO TOTAL");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 16);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 13)(13, "span", 14);
    \u0275\u0275text(14, "SOBREPOSI\xC7\xC3O APP / RL");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span", 15);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 17)(18, "span", 14);
    \u0275\u0275text(19, "MULTA INDENIZAT\xD3RIA");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "span", 18);
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "currency");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(23, "div", 19)(24, "h4");
    \u0275\u0275text(25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "div", 20)(27, "table", 21)(28, "thead")(29, "tr")(30, "th");
    \u0275\u0275text(31, "Descri\xE7\xE3o do Alerta / Camada");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "th");
    \u0275\u0275text(33, "Tipo Conflito");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "th", 22);
    \u0275\u0275text(35, "\xC1rea (Ha)");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(36, "tbody");
    \u0275\u0275repeaterCreate(37, CadastrarPropriedadeComponent_Conditional_17_For_38_Template, 7, 3, "tr", null, \u0275\u0275repeaterTrackByIndex, false, CadastrarPropriedadeComponent_Conditional_17_ForEmpty_39_Template, 3, 0, "tr");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(40, "div", 23)(41, "button", 24);
    \u0275\u0275listener("click", function CadastrarPropriedadeComponent_Conditional_17_Template_button_click_41_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.confirmarEGravar());
    });
    \u0275\u0275conditionalCreate(42, CadastrarPropriedadeComponent_Conditional_17_Conditional_42_Template, 1, 0, "mat-spinner", 25)(43, CadastrarPropriedadeComponent_Conditional_17_Conditional_43_Template, 4, 0);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_1_0;
    let tmp_2_0;
    let tmp_3_0;
    let tmp_4_0;
    let tmp_5_0;
    let tmp_6_0;
    let tmp_7_0;
    let tmp_8_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("", (tmp_1_0 = ctx_r0.complianceResultado()) == null ? null : tmp_1_0.numero_modulos_fiscais, " MF");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", (tmp_2_0 = ctx_r0.complianceResultado()) == null ? null : tmp_2_0.area_total_desmatada_ha, " ha");
    \u0275\u0275advance(4);
    \u0275\u0275classProp("danger", ((tmp_3_0 = ctx_r0.complianceResultado()) == null ? null : tmp_3_0.sobreposicao_app_rl) === "SIM");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", (tmp_4_0 = ctx_r0.complianceResultado()) == null ? null : tmp_4_0.sobreposicao_app_rl, " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind4(22, 10, (tmp_5_0 = ctx_r0.complianceResultado()) == null ? null : tmp_5_0.valor_multa_indenizatoria, "BRL", "symbol", "1.2-2"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("DETEC\xC7\xD5ES ENCONTRADAS (", ((tmp_6_0 = ctx_r0.complianceResultado()) == null ? null : tmp_6_0.detalhes_alertas == null ? null : tmp_6_0.detalhes_alertas.length) || 0, ")");
    \u0275\u0275advance(12);
    \u0275\u0275repeater((tmp_7_0 = ctx_r0.complianceResultado()) == null ? null : tmp_7_0.detalhes_alertas);
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r0.loadingSalvar() || !((tmp_8_0 = ctx_r0.complianceResultado()) == null ? null : tmp_8_0.valor_multa_indenizatoria));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.loadingSalvar() ? 42 : 43);
  }
}
var CadastrarPropriedadeComponent = class _CadastrarPropriedadeComponent {
  cadastradoSucesso = new EventEmitter();
  propriedadeService = inject(PropriedadeService);
  pessoaService = inject(PessoaService);
  idProdutorLogado = this.pessoaService.idProdutorLogado;
  codCarInput = signal("", ...ngDevMode ? [{ debugName: "codCarInput" }] : []);
  loadingConsulta = signal(false, ...ngDevMode ? [{ debugName: "loadingConsulta" }] : []);
  loadingSalvar = signal(false, ...ngDevMode ? [{ debugName: "loadingSalvar" }] : []);
  erroMensagem = signal(null, ...ngDevMode ? [{ debugName: "erroMensagem" }] : []);
  complianceResultado = signal(null, ...ngDevMode ? [{ debugName: "complianceResultado" }] : []);
  // Executado automaticamente ao clicar em um card de Gleba
  onGlebaSelecionada(gleba) {
    if (gleba && gleba.codigoCar) {
      this.codCarInput.set(gleba.codigoCar);
      this.buscarCompliance();
    }
  }
  buscarCompliance() {
    const carValido = this.codCarInput().trim();
    if (!carValido) {
      this.erroMensagem.set("Informe ou selecione uma gleba com c\xF3digo CAR v\xE1lido.");
      return;
    }
    this.loadingConsulta.set(true);
    this.erroMensagem.set(null);
    this.complianceResultado.set(null);
    this.propriedadeService.consultarComplianceCar(carValido).subscribe({
      next: (res) => {
        this.complianceResultado.set(res);
        this.loadingConsulta.set(false);
      },
      error: (err) => {
        console.error(err);
        this.erroMensagem.set("Propriedade n\xE3o localizada no banco do CAR ou falha no PostGIS.");
        this.loadingConsulta.set(false);
      }
    });
  }
  confirmarEGravar() {
    const resultado = this.complianceResultado();
    const car = this.codCarInput().trim();
    if (!car || !resultado || !resultado.valor_multa_indenizatoria || resultado.valor_multa_indenizatoria <= 0) {
      this.erroMensagem.set("Propriedades isentas ou sem multa indenizat\xF3ria devida n\xE3o necessitam de cadastro.");
      return;
    }
    this.loadingSalvar.set(true);
    const id = this.idProdutorLogado();
    if (id) {
      this.propriedadeService.cadastrarPropriedade(car, id).subscribe({
        next: () => {
          this.loadingSalvar.set(false);
          this.cadastradoSucesso.emit();
        },
        error: (err) => {
          console.error(err);
          this.erroMensagem.set("Erro ao efetivar o cadastro da propriedade no banco.");
          this.loadingSalvar.set(false);
        }
      });
    } else {
      this.loadingSalvar.set(false);
    }
  }
  static \u0275fac = function CadastrarPropriedadeComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CadastrarPropriedadeComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CadastrarPropriedadeComponent, selectors: [["app-cadastrar-propriedade"]], outputs: { cadastradoSucesso: "cadastradoSucesso" }, decls: 18, vars: 4, consts: [[1, "cadastrar-propriedade-card"], [1, "card-header"], [1, "sub-header"], [3, "glebaObjetoChange"], [1, "search-box"], ["appearance", "outline", 1, "input-car"], ["matInput", "", "placeholder", "Ex: MT-5108907-...", 3, "ngModelChange", "keyup.enter", "ngModel"], ["matSuffix", "", "mat-icon-button", "", "aria-label", "Buscar CAR", 3, "click"], [1, "spinner-box"], [1, "error-box"], [1, "preview-compliance"], ["diameter", "32"], [1, "metrics-grid"], [1, "m-card"], [1, "label"], [1, "val"], [1, "val", "danger"], [1, "m-card", "highlight"], [1, "val", "green"], [1, "table-box"], [1, "table-scroll-wrapper"], [1, "data-table"], [1, "text-right"], [1, "actions-bar"], ["type", "button", 1, "btn-confirm", 3, "click", "disabled"], ["diameter", "18"], ["colspan", "3", 1, "empty"]], template: function CadastrarPropriedadeComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h3");
      \u0275\u0275text(3, "CADASTRAR E CONSULTAR PROPRIEDADE RURAL (CAR)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "span", 2);
      \u0275\u0275text(5, "Pr\xE9-valida\xE7\xE3o geoespacial oficial SDI/MAPA Portaria 739/2025");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(6, "app-dashboard-produtor-gleba-card", 3);
      \u0275\u0275listener("glebaObjetoChange", function CadastrarPropriedadeComponent_Template_app_dashboard_produtor_gleba_card_glebaObjetoChange_6_listener($event) {
        return ctx.onGlebaSelecionada($event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "div", 4)(8, "mat-form-field", 5)(9, "mat-label");
      \u0275\u0275text(10, "C\xF3digo do Im\xF3vel no CAR");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "input", 6);
      \u0275\u0275listener("ngModelChange", function CadastrarPropriedadeComponent_Template_input_ngModelChange_11_listener($event) {
        return ctx.codCarInput.set($event);
      })("keyup.enter", function CadastrarPropriedadeComponent_Template_input_keyup_enter_11_listener() {
        return ctx.buscarCompliance();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "button", 7);
      \u0275\u0275listener("click", function CadastrarPropriedadeComponent_Template_button_click_12_listener() {
        return ctx.buscarCompliance();
      });
      \u0275\u0275elementStart(13, "mat-icon");
      \u0275\u0275text(14, "search");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275conditionalCreate(15, CadastrarPropriedadeComponent_Conditional_15_Template, 4, 0, "div", 8);
      \u0275\u0275conditionalCreate(16, CadastrarPropriedadeComponent_Conditional_16_Template, 5, 1, "div", 9);
      \u0275\u0275conditionalCreate(17, CadastrarPropriedadeComponent_Conditional_17_Template, 44, 15, "div", 10);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(11);
      \u0275\u0275property("ngModel", ctx.codCarInput());
      \u0275\u0275advance(4);
      \u0275\u0275conditional(ctx.loadingConsulta() ? 15 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.erroMensagem() ? 16 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.complianceResultado() && !ctx.loadingConsulta() ? 17 : -1);
    }
  }, dependencies: [
    CommonModule,
    FormsModule,
    DefaultValueAccessor,
    NgControlStatus,
    NgModel,
    MatFormFieldModule,
    MatFormField,
    MatLabel,
    MatSuffix,
    MatInputModule,
    MatInput,
    MatButtonModule,
    MatIconButton,
    MatIconModule,
    MatIcon,
    MatProgressSpinnerModule,
    MatProgressSpinner,
    DashboardProdutorGlebaCardComponent,
    CurrencyPipe
  ], styles: ['@charset "UTF-8";\n\n\n\n.cadastrar-propriedade-card[_ngcontent-%COMP%] {\n  background-color: #0c120c !important;\n  color: #e0e8e0 !important;\n  border: 1px solid #1f2e20 !important;\n  border-top: 3px solid #a0f025 !important;\n  border-radius: 12px !important;\n  padding: 24px !important;\n  font-family: "Inter", sans-serif !important;\n  position: relative !important;\n  box-sizing: border-box !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%] {\n  margin-bottom: 20px !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 1.15rem !important;\n  font-weight: 700 !important;\n  color: #ffffff !important;\n  margin: 0 0 4px 0 !important;\n  letter-spacing: -0.01em !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .sub-header[_ngcontent-%COMP%] {\n  font-size: 0.75rem !important;\n  color: #a0f025 !important;\n  font-family: monospace !important;\n  display: block !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%] {\n  margin-bottom: 16px !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .input-car[_ngcontent-%COMP%] {\n  width: 100% !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .input-car[_ngcontent-%COMP%]     .mat-mdc-text-field-wrapper {\n  background-color: #141f14 !important;\n  border-radius: 8px !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .input-car[_ngcontent-%COMP%]     input.mat-mdc-input-element {\n  color: #ffffff !important;\n  font-family:\n    "JetBrains Mono",\n    monospace,\n    sans-serif !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .input-car[_ngcontent-%COMP%]     .mat-mdc-floating-label {\n  color: #8fa38f !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .input-car[_ngcontent-%COMP%]     .mat-mdc-form-field-icon-suffix button {\n  color: #a0f025 !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .spinner-box[_ngcontent-%COMP%] {\n  display: flex !important;\n  flex-direction: column !important;\n  align-items: center !important;\n  gap: 10px !important;\n  padding: 20px !important;\n  color: #a0f025 !important;\n  font-size: 0.85rem !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .error-box[_ngcontent-%COMP%] {\n  display: flex !important;\n  align-items: center !important;\n  gap: 8px !important;\n  background-color: rgba(255, 77, 77, 0.1) !important;\n  border: 1px solid #ff4d4d !important;\n  color: #ff4d4d !important;\n  padding: 10px 14px !important;\n  border-radius: 6px !important;\n  margin-bottom: 16px !important;\n  font-size: 0.85rem !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .metrics-grid[_ngcontent-%COMP%] {\n  display: grid !important;\n  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)) !important;\n  gap: 12px !important;\n  margin-bottom: 16px !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .metrics-grid[_ngcontent-%COMP%]   .m-card[_ngcontent-%COMP%] {\n  background: #121c13 !important;\n  border: 1px solid #1f2e20 !important;\n  border-radius: 8px !important;\n  padding: 12px !important;\n  display: flex !important;\n  flex-direction: column !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .metrics-grid[_ngcontent-%COMP%]   .m-card[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%] {\n  font-size: 0.65rem !important;\n  color: #819482 !important;\n  margin-bottom: 4px !important;\n  font-weight: 600 !important;\n  text-transform: uppercase !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .metrics-grid[_ngcontent-%COMP%]   .m-card[_ngcontent-%COMP%]   .val[_ngcontent-%COMP%] {\n  font-size: 1.1rem !important;\n  font-weight: 700 !important;\n  color: #ffffff !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .metrics-grid[_ngcontent-%COMP%]   .m-card[_ngcontent-%COMP%]   .val.danger[_ngcontent-%COMP%] {\n  color: #ff5252 !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .metrics-grid[_ngcontent-%COMP%]   .m-card[_ngcontent-%COMP%]   .val.green[_ngcontent-%COMP%] {\n  color: #a0f025 !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .metrics-grid[_ngcontent-%COMP%]   .m-card.highlight[_ngcontent-%COMP%] {\n  border-color: #a0f025 !important;\n  background: #142415 !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .regulatory-notice-box[_ngcontent-%COMP%] {\n  background-color: #142015 !important;\n  border: 1px solid #243d26 !important;\n  border-left: 3px solid #a0f025 !important;\n  border-radius: 6px !important;\n  padding: 12px 14px !important;\n  margin-bottom: 18px !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .regulatory-notice-box[_ngcontent-%COMP%]   .notice-header[_ngcontent-%COMP%] {\n  display: flex !important;\n  align-items: center !important;\n  gap: 6px !important;\n  margin-bottom: 4px !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .regulatory-notice-box[_ngcontent-%COMP%]   .notice-header[_ngcontent-%COMP%]   .notice-icon[_ngcontent-%COMP%] {\n  font-size: 1rem !important;\n  width: 1rem !important;\n  height: 1rem !important;\n  color: #a0f025 !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .regulatory-notice-box[_ngcontent-%COMP%]   .notice-header[_ngcontent-%COMP%]   .notice-title[_ngcontent-%COMP%] {\n  font-size: 0.7rem !important;\n  font-weight: 700 !important;\n  color: #a0f025 !important;\n  letter-spacing: 0.8px !important;\n  font-family: monospace !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .regulatory-notice-box[_ngcontent-%COMP%]   .notice-text[_ngcontent-%COMP%] {\n  font-size: 0.78rem !important;\n  color: #b8c9b9 !important;\n  line-height: 1.4 !important;\n  margin: 0 !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .regulatory-notice-box[_ngcontent-%COMP%]   .notice-text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #ffffff !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .table-box[_ngcontent-%COMP%] {\n  margin-bottom: 20px !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .table-box[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  font-size: 0.7rem !important;\n  color: #a0f025 !important;\n  letter-spacing: 1px !important;\n  margin-bottom: 8px !important;\n  font-family: monospace !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .table-box[_ngcontent-%COMP%]   .table-scroll-wrapper[_ngcontent-%COMP%] {\n  max-height: 220px !important;\n  overflow-y: auto !important;\n  border: 1px solid #1f2e20 !important;\n  border-radius: 8px !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .table-box[_ngcontent-%COMP%]   .table-scroll-wrapper[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 6px !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .table-box[_ngcontent-%COMP%]   .table-scroll-wrapper[_ngcontent-%COMP%]::-webkit-scrollbar-track {\n  background: #121c13 !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .table-box[_ngcontent-%COMP%]   .table-scroll-wrapper[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: #1f3820 !important;\n  border-radius: 4px !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .table-box[_ngcontent-%COMP%]   .table-scroll-wrapper[_ngcontent-%COMP%]::-webkit-scrollbar-thumb:hover {\n  background: #a0f025 !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .table-box[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%] {\n  width: 100% !important;\n  border-collapse: collapse !important;\n  background-color: #121c13 !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .table-box[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .table-box[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 10px 14px !important;\n  font-size: 0.8rem !important;\n  text-align: left !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .table-box[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background-color: #1a281b !important;\n  color: #9cb09d !important;\n  font-weight: 600 !important;\n  position: sticky !important;\n  top: 0 !important;\n  z-index: 1 !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .table-box[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  color: #e2e8f0 !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .table-box[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  border-bottom: 1px solid #1f2e20 !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .table-box[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child {\n  border-bottom: none !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .table-box[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   .text-right[_ngcontent-%COMP%] {\n  text-align: right !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .table-box[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   .empty[_ngcontent-%COMP%] {\n  text-align: center !important;\n  color: #777777 !important;\n  padding: 16px !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .actions-bar[_ngcontent-%COMP%] {\n  display: flex !important;\n  justify-content: flex-end !important;\n  align-items: center !important;\n  margin-top: 24px !important;\n  padding-top: 16px !important;\n  border-top: 1px solid #1f2e20 !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .actions-bar[_ngcontent-%COMP%]     button.btn-confirm.mat-mdc-flat-button, \n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .actions-bar[_ngcontent-%COMP%]     button.btn-confirm.mat-mdc-raised-button, \n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .actions-bar[_ngcontent-%COMP%]   button.btn-confirm[_ngcontent-%COMP%] {\n  height: 44px !important;\n  padding: 0 24px !important;\n  background-color: #a0f025 !important;\n  color: #050b05 !important;\n  font-weight: 800 !important;\n  font-size: 0.85rem !important;\n  letter-spacing: 0.02em !important;\n  border: none !important;\n  border-radius: 9999px !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  gap: 8px !important;\n  cursor: pointer !important;\n  box-shadow: 0 0 16px rgba(160, 240, 37, 0.25) !important;\n  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1) !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .actions-bar[_ngcontent-%COMP%]     button.btn-confirm.mat-mdc-flat-button .mdc-button__label, \n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .actions-bar[_ngcontent-%COMP%]     button.btn-confirm.mat-mdc-raised-button .mdc-button__label, \n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .actions-bar[_ngcontent-%COMP%]   button.btn-confirm[_ngcontent-%COMP%]   .mdc-button__label[_ngcontent-%COMP%] {\n  display: inline-flex !important;\n  align-items: center !important;\n  gap: 8px !important;\n  color: #050b05 !important;\n  font-weight: 800 !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .actions-bar[_ngcontent-%COMP%]     button.btn-confirm.mat-mdc-flat-button mat-icon, \n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .actions-bar[_ngcontent-%COMP%]     button.btn-confirm.mat-mdc-raised-button mat-icon, \n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .actions-bar[_ngcontent-%COMP%]   button.btn-confirm[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 1.15rem !important;\n  width: 1.15rem !important;\n  height: 1.15rem !important;\n  line-height: 1.15rem !important;\n  color: #050b05 !important;\n  margin: 0 !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .actions-bar[_ngcontent-%COMP%]     button.btn-confirm.mat-mdc-flat-button:hover:not([disabled]), \n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .actions-bar[_ngcontent-%COMP%]     button.btn-confirm.mat-mdc-raised-button:hover:not([disabled]), \n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .actions-bar[_ngcontent-%COMP%]   button.btn-confirm[_ngcontent-%COMP%]:hover:not([disabled]) {\n  background-color: #b5f547 !important;\n  box-shadow: 0 0 24px rgba(160, 240, 37, 0.45) !important;\n  transform: translateY(-1px) !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .actions-bar[_ngcontent-%COMP%]     button.btn-confirm.mat-mdc-flat-button:active:not([disabled]), \n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .actions-bar[_ngcontent-%COMP%]     button.btn-confirm.mat-mdc-raised-button:active:not([disabled]), \n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .actions-bar[_ngcontent-%COMP%]   button.btn-confirm[_ngcontent-%COMP%]:active:not([disabled]) {\n  transform: translateY(0) !important;\n  box-shadow: 0 0 12px rgba(160, 240, 37, 0.2) !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .actions-bar[_ngcontent-%COMP%]     button.btn-confirm.mat-mdc-flat-button[disabled], \n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .actions-bar[_ngcontent-%COMP%]     button.btn-confirm.mat-mdc-flat-button:disabled, \n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .actions-bar[_ngcontent-%COMP%]     button.btn-confirm.mat-mdc-raised-button[disabled], \n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .actions-bar[_ngcontent-%COMP%]     button.btn-confirm.mat-mdc-raised-button:disabled, \n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .actions-bar[_ngcontent-%COMP%]   button.btn-confirm[disabled][_ngcontent-%COMP%], \n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .actions-bar[_ngcontent-%COMP%]   button.btn-confirm[_ngcontent-%COMP%]:disabled {\n  background-color: #233524 !important;\n  color: #5d735e !important;\n  box-shadow: none !important;\n  cursor: not-allowed !important;\n}\n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .actions-bar[_ngcontent-%COMP%]     button.btn-confirm.mat-mdc-flat-button[disabled] .mdc-button__label, \n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .actions-bar[_ngcontent-%COMP%]     button.btn-confirm.mat-mdc-flat-button[disabled] mat-icon, \n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .actions-bar[_ngcontent-%COMP%]     button.btn-confirm.mat-mdc-flat-button:disabled .mdc-button__label, \n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .actions-bar[_ngcontent-%COMP%]     button.btn-confirm.mat-mdc-flat-button:disabled mat-icon, \n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .actions-bar[_ngcontent-%COMP%]     button.btn-confirm.mat-mdc-raised-button[disabled] .mdc-button__label, \n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .actions-bar[_ngcontent-%COMP%]     button.btn-confirm.mat-mdc-raised-button[disabled] mat-icon, \n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .actions-bar[_ngcontent-%COMP%]     button.btn-confirm.mat-mdc-raised-button:disabled .mdc-button__label, \n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .actions-bar[_ngcontent-%COMP%]     button.btn-confirm.mat-mdc-raised-button:disabled mat-icon, \n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .actions-bar[_ngcontent-%COMP%]   button.btn-confirm[disabled][_ngcontent-%COMP%]   .mdc-button__label[_ngcontent-%COMP%], \n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .actions-bar[_ngcontent-%COMP%]   button.btn-confirm[disabled][_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%], \n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .actions-bar[_ngcontent-%COMP%]   button.btn-confirm[_ngcontent-%COMP%]:disabled   .mdc-button__label[_ngcontent-%COMP%], \n.cadastrar-propriedade-card[_ngcontent-%COMP%]   .actions-bar[_ngcontent-%COMP%]   button.btn-confirm[_ngcontent-%COMP%]:disabled   mat-icon[_ngcontent-%COMP%] {\n  color: #5d735e !important;\n}\n/*# sourceMappingURL=cadastrar-propriedade.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CadastrarPropriedadeComponent, [{
    type: Component,
    args: [{ selector: "app-cadastrar-propriedade", standalone: true, imports: [
      CommonModule,
      FormsModule,
      CurrencyPipe,
      MatFormFieldModule,
      MatInputModule,
      MatButtonModule,
      MatIconModule,
      MatProgressSpinnerModule,
      DashboardProdutorGlebaCardComponent
    ], template: `<div class="cadastrar-propriedade-card">\r
  <div class="card-header">\r
    <h3>CADASTRAR E CONSULTAR PROPRIEDADE RURAL (CAR)</h3>\r
    <span class="sub-header">Pr\xE9-valida\xE7\xE3o geoespacial oficial SDI/MAPA Portaria 739/2025</span>\r
  </div>\r
\r
  <!-- Reuso do Componente Existente de Cards das Glebas -->\r
  <app-dashboard-produtor-gleba-card\r
    (glebaObjetoChange)="onGlebaSelecionada($event)">\r
  </app-dashboard-produtor-gleba-card>\r
\r
  <!-- Campo de Pesquisa Manual / Autopreenchido pelo Card -->\r
  <div class="search-box">\r
    <mat-form-field appearance="outline" class="input-car">\r
      <mat-label>C\xF3digo do Im\xF3vel no CAR</mat-label>\r
      <input\r
        matInput\r
        [ngModel]="codCarInput()"\r
        (ngModelChange)="codCarInput.set($event)"\r
        placeholder="Ex: MT-5108907-..."\r
        (keyup.enter)="buscarCompliance()"\r
      />\r
      <button matSuffix mat-icon-button (click)="buscarCompliance()" aria-label="Buscar CAR">\r
        <mat-icon>search</mat-icon>\r
      </button>\r
    </mat-form-field>\r
  </div>\r
\r
  <!-- Carregamento e Mensagens -->\r
  @if (loadingConsulta()) {\r
    <div class="spinner-box">\r
      <mat-spinner diameter="32"></mat-spinner>\r
      <span>Varrendo camadas do PostGIS e PRODES...</span>\r
    </div>\r
  }\r
\r
  @if (erroMensagem()) {\r
    <div class="error-box">\r
      <mat-icon>error</mat-icon>\r
      <span>{{ erroMensagem() }}</span>\r
    </div>\r
  }\r
\r
  <!-- Pr\xE9-Visualiza\xE7\xE3o do Compliance -->\r
  @if (complianceResultado() && !loadingConsulta()) {\r
    <div class="preview-compliance">\r
      <div class="metrics-grid">\r
        <div class="m-card">\r
          <span class="label">M\xD3DULOS FISCAIS</span>\r
          <span class="val">{{ complianceResultado()?.numero_modulos_fiscais }} MF</span>\r
        </div>\r
        <div class="m-card">\r
          <span class="label">DESMATAMENTO TOTAL</span>\r
          <span class="val danger">{{ complianceResultado()?.area_total_desmatada_ha }} ha</span>\r
        </div>\r
        <div class="m-card">\r
          <span class="label">SOBREPOSI\xC7\xC3O APP / RL</span>\r
          <span class="val" [class.danger]="complianceResultado()?.sobreposicao_app_rl === 'SIM'">\r
            {{ complianceResultado()?.sobreposicao_app_rl }}\r
          </span>\r
        </div>\r
        <div class="m-card highlight">\r
          <span class="label">MULTA INDENIZAT\xD3RIA</span>\r
          <span class="val green">\r
            {{ complianceResultado()?.valor_multa_indenizatoria | currency:'BRL':'symbol':'1.2-2' }}\r
          </span>\r
        </div>\r
      </div>\r
\r
      <!-- Tabela de Alertas -->\r
      <div class="table-box">\r
        <h4>DETEC\xC7\xD5ES ENCONTRADAS ({{ complianceResultado()?.detalhes_alertas?.length || 0 }})</h4>\r
        <div class="table-scroll-wrapper">\r
          <table class="data-table">\r
            <thead>\r
            <tr>\r
              <th>Descri\xE7\xE3o do Alerta / Camada</th>\r
              <th>Tipo Conflito</th>\r
              <th class="text-right">\xC1rea (Ha)</th>\r
            </tr>\r
            </thead>\r
            <tbody>\r
              @for (alerta of complianceResultado()?.detalhes_alertas; track $index) {\r
                <tr>\r
                  <td>{{ alerta.nome || alerta.descricao }}</td>\r
                  <td>{{ alerta.tipo_conflito }}</td>\r
                  <td class="text-right">{{ alerta.area_ha }} ha</td>\r
                </tr>\r
              } @empty {\r
                <tr>\r
                  <td colspan="3" class="empty">Nenhum conflito ambiental detectado.</td>\r
                </tr>\r
              }\r
            </tbody>\r
          </table>\r
        </div>\r
      </div>\r
\r
      <div class="actions-bar">\r
        <button\r
          type="button"\r
          class="btn-confirm"\r
          (click)="confirmarEGravar()"\r
          [disabled]="loadingSalvar() || !complianceResultado()?.valor_multa_indenizatoria"\r
        >\r
          @if (loadingSalvar()) {\r
            <mat-spinner diameter="18"></mat-spinner>\r
          } @else {\r
            <mat-icon>check_circle</mat-icon>\r
            <span>Confirmar e Salvar Propriedade</span>\r
          }\r
        </button>\r
      </div>\r
    </div>\r
  }\r
</div>\r
`, styles: ['@charset "UTF-8";\n\n/* src/app/pages/propriedades/components/cadastrar-propriedade.component/cadastrar-propriedade.component.scss */\n.cadastrar-propriedade-card {\n  background-color: #0c120c !important;\n  color: #e0e8e0 !important;\n  border: 1px solid #1f2e20 !important;\n  border-top: 3px solid #a0f025 !important;\n  border-radius: 12px !important;\n  padding: 24px !important;\n  font-family: "Inter", sans-serif !important;\n  position: relative !important;\n  box-sizing: border-box !important;\n}\n.cadastrar-propriedade-card .card-header {\n  margin-bottom: 20px !important;\n}\n.cadastrar-propriedade-card .card-header h3 {\n  font-size: 1.15rem !important;\n  font-weight: 700 !important;\n  color: #ffffff !important;\n  margin: 0 0 4px 0 !important;\n  letter-spacing: -0.01em !important;\n}\n.cadastrar-propriedade-card .card-header .sub-header {\n  font-size: 0.75rem !important;\n  color: #a0f025 !important;\n  font-family: monospace !important;\n  display: block !important;\n}\n.cadastrar-propriedade-card .search-box {\n  margin-bottom: 16px !important;\n}\n.cadastrar-propriedade-card .search-box .input-car {\n  width: 100% !important;\n}\n.cadastrar-propriedade-card .search-box .input-car ::ng-deep .mat-mdc-text-field-wrapper {\n  background-color: #141f14 !important;\n  border-radius: 8px !important;\n}\n.cadastrar-propriedade-card .search-box .input-car ::ng-deep input.mat-mdc-input-element {\n  color: #ffffff !important;\n  font-family:\n    "JetBrains Mono",\n    monospace,\n    sans-serif !important;\n}\n.cadastrar-propriedade-card .search-box .input-car ::ng-deep .mat-mdc-floating-label {\n  color: #8fa38f !important;\n}\n.cadastrar-propriedade-card .search-box .input-car ::ng-deep .mat-mdc-form-field-icon-suffix button {\n  color: #a0f025 !important;\n}\n.cadastrar-propriedade-card .spinner-box {\n  display: flex !important;\n  flex-direction: column !important;\n  align-items: center !important;\n  gap: 10px !important;\n  padding: 20px !important;\n  color: #a0f025 !important;\n  font-size: 0.85rem !important;\n}\n.cadastrar-propriedade-card .error-box {\n  display: flex !important;\n  align-items: center !important;\n  gap: 8px !important;\n  background-color: rgba(255, 77, 77, 0.1) !important;\n  border: 1px solid #ff4d4d !important;\n  color: #ff4d4d !important;\n  padding: 10px 14px !important;\n  border-radius: 6px !important;\n  margin-bottom: 16px !important;\n  font-size: 0.85rem !important;\n}\n.cadastrar-propriedade-card .metrics-grid {\n  display: grid !important;\n  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)) !important;\n  gap: 12px !important;\n  margin-bottom: 16px !important;\n}\n.cadastrar-propriedade-card .metrics-grid .m-card {\n  background: #121c13 !important;\n  border: 1px solid #1f2e20 !important;\n  border-radius: 8px !important;\n  padding: 12px !important;\n  display: flex !important;\n  flex-direction: column !important;\n}\n.cadastrar-propriedade-card .metrics-grid .m-card .label {\n  font-size: 0.65rem !important;\n  color: #819482 !important;\n  margin-bottom: 4px !important;\n  font-weight: 600 !important;\n  text-transform: uppercase !important;\n}\n.cadastrar-propriedade-card .metrics-grid .m-card .val {\n  font-size: 1.1rem !important;\n  font-weight: 700 !important;\n  color: #ffffff !important;\n}\n.cadastrar-propriedade-card .metrics-grid .m-card .val.danger {\n  color: #ff5252 !important;\n}\n.cadastrar-propriedade-card .metrics-grid .m-card .val.green {\n  color: #a0f025 !important;\n}\n.cadastrar-propriedade-card .metrics-grid .m-card.highlight {\n  border-color: #a0f025 !important;\n  background: #142415 !important;\n}\n.cadastrar-propriedade-card .regulatory-notice-box {\n  background-color: #142015 !important;\n  border: 1px solid #243d26 !important;\n  border-left: 3px solid #a0f025 !important;\n  border-radius: 6px !important;\n  padding: 12px 14px !important;\n  margin-bottom: 18px !important;\n}\n.cadastrar-propriedade-card .regulatory-notice-box .notice-header {\n  display: flex !important;\n  align-items: center !important;\n  gap: 6px !important;\n  margin-bottom: 4px !important;\n}\n.cadastrar-propriedade-card .regulatory-notice-box .notice-header .notice-icon {\n  font-size: 1rem !important;\n  width: 1rem !important;\n  height: 1rem !important;\n  color: #a0f025 !important;\n}\n.cadastrar-propriedade-card .regulatory-notice-box .notice-header .notice-title {\n  font-size: 0.7rem !important;\n  font-weight: 700 !important;\n  color: #a0f025 !important;\n  letter-spacing: 0.8px !important;\n  font-family: monospace !important;\n}\n.cadastrar-propriedade-card .regulatory-notice-box .notice-text {\n  font-size: 0.78rem !important;\n  color: #b8c9b9 !important;\n  line-height: 1.4 !important;\n  margin: 0 !important;\n}\n.cadastrar-propriedade-card .regulatory-notice-box .notice-text strong {\n  color: #ffffff !important;\n}\n.cadastrar-propriedade-card .table-box {\n  margin-bottom: 20px !important;\n}\n.cadastrar-propriedade-card .table-box h4 {\n  font-size: 0.7rem !important;\n  color: #a0f025 !important;\n  letter-spacing: 1px !important;\n  margin-bottom: 8px !important;\n  font-family: monospace !important;\n}\n.cadastrar-propriedade-card .table-box .table-scroll-wrapper {\n  max-height: 220px !important;\n  overflow-y: auto !important;\n  border: 1px solid #1f2e20 !important;\n  border-radius: 8px !important;\n}\n.cadastrar-propriedade-card .table-box .table-scroll-wrapper::-webkit-scrollbar {\n  width: 6px !important;\n}\n.cadastrar-propriedade-card .table-box .table-scroll-wrapper::-webkit-scrollbar-track {\n  background: #121c13 !important;\n}\n.cadastrar-propriedade-card .table-box .table-scroll-wrapper::-webkit-scrollbar-thumb {\n  background: #1f3820 !important;\n  border-radius: 4px !important;\n}\n.cadastrar-propriedade-card .table-box .table-scroll-wrapper::-webkit-scrollbar-thumb:hover {\n  background: #a0f025 !important;\n}\n.cadastrar-propriedade-card .table-box .data-table {\n  width: 100% !important;\n  border-collapse: collapse !important;\n  background-color: #121c13 !important;\n}\n.cadastrar-propriedade-card .table-box .data-table th,\n.cadastrar-propriedade-card .table-box .data-table td {\n  padding: 10px 14px !important;\n  font-size: 0.8rem !important;\n  text-align: left !important;\n}\n.cadastrar-propriedade-card .table-box .data-table th {\n  background-color: #1a281b !important;\n  color: #9cb09d !important;\n  font-weight: 600 !important;\n  position: sticky !important;\n  top: 0 !important;\n  z-index: 1 !important;\n}\n.cadastrar-propriedade-card .table-box .data-table td {\n  color: #e2e8f0 !important;\n}\n.cadastrar-propriedade-card .table-box .data-table tr {\n  border-bottom: 1px solid #1f2e20 !important;\n}\n.cadastrar-propriedade-card .table-box .data-table tr:last-child {\n  border-bottom: none !important;\n}\n.cadastrar-propriedade-card .table-box .data-table .text-right {\n  text-align: right !important;\n}\n.cadastrar-propriedade-card .table-box .data-table .empty {\n  text-align: center !important;\n  color: #777777 !important;\n  padding: 16px !important;\n}\n.cadastrar-propriedade-card .actions-bar {\n  display: flex !important;\n  justify-content: flex-end !important;\n  align-items: center !important;\n  margin-top: 24px !important;\n  padding-top: 16px !important;\n  border-top: 1px solid #1f2e20 !important;\n}\n.cadastrar-propriedade-card .actions-bar ::ng-deep button.btn-confirm.mat-mdc-flat-button,\n.cadastrar-propriedade-card .actions-bar ::ng-deep button.btn-confirm.mat-mdc-raised-button,\n.cadastrar-propriedade-card .actions-bar button.btn-confirm {\n  height: 44px !important;\n  padding: 0 24px !important;\n  background-color: #a0f025 !important;\n  color: #050b05 !important;\n  font-weight: 800 !important;\n  font-size: 0.85rem !important;\n  letter-spacing: 0.02em !important;\n  border: none !important;\n  border-radius: 9999px !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  gap: 8px !important;\n  cursor: pointer !important;\n  box-shadow: 0 0 16px rgba(160, 240, 37, 0.25) !important;\n  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1) !important;\n}\n.cadastrar-propriedade-card .actions-bar ::ng-deep button.btn-confirm.mat-mdc-flat-button .mdc-button__label,\n.cadastrar-propriedade-card .actions-bar ::ng-deep button.btn-confirm.mat-mdc-raised-button .mdc-button__label,\n.cadastrar-propriedade-card .actions-bar button.btn-confirm .mdc-button__label {\n  display: inline-flex !important;\n  align-items: center !important;\n  gap: 8px !important;\n  color: #050b05 !important;\n  font-weight: 800 !important;\n}\n.cadastrar-propriedade-card .actions-bar ::ng-deep button.btn-confirm.mat-mdc-flat-button mat-icon,\n.cadastrar-propriedade-card .actions-bar ::ng-deep button.btn-confirm.mat-mdc-raised-button mat-icon,\n.cadastrar-propriedade-card .actions-bar button.btn-confirm mat-icon {\n  font-size: 1.15rem !important;\n  width: 1.15rem !important;\n  height: 1.15rem !important;\n  line-height: 1.15rem !important;\n  color: #050b05 !important;\n  margin: 0 !important;\n}\n.cadastrar-propriedade-card .actions-bar ::ng-deep button.btn-confirm.mat-mdc-flat-button:hover:not([disabled]),\n.cadastrar-propriedade-card .actions-bar ::ng-deep button.btn-confirm.mat-mdc-raised-button:hover:not([disabled]),\n.cadastrar-propriedade-card .actions-bar button.btn-confirm:hover:not([disabled]) {\n  background-color: #b5f547 !important;\n  box-shadow: 0 0 24px rgba(160, 240, 37, 0.45) !important;\n  transform: translateY(-1px) !important;\n}\n.cadastrar-propriedade-card .actions-bar ::ng-deep button.btn-confirm.mat-mdc-flat-button:active:not([disabled]),\n.cadastrar-propriedade-card .actions-bar ::ng-deep button.btn-confirm.mat-mdc-raised-button:active:not([disabled]),\n.cadastrar-propriedade-card .actions-bar button.btn-confirm:active:not([disabled]) {\n  transform: translateY(0) !important;\n  box-shadow: 0 0 12px rgba(160, 240, 37, 0.2) !important;\n}\n.cadastrar-propriedade-card .actions-bar ::ng-deep button.btn-confirm.mat-mdc-flat-button[disabled],\n.cadastrar-propriedade-card .actions-bar ::ng-deep button.btn-confirm.mat-mdc-flat-button:disabled,\n.cadastrar-propriedade-card .actions-bar ::ng-deep button.btn-confirm.mat-mdc-raised-button[disabled],\n.cadastrar-propriedade-card .actions-bar ::ng-deep button.btn-confirm.mat-mdc-raised-button:disabled,\n.cadastrar-propriedade-card .actions-bar button.btn-confirm[disabled],\n.cadastrar-propriedade-card .actions-bar button.btn-confirm:disabled {\n  background-color: #233524 !important;\n  color: #5d735e !important;\n  box-shadow: none !important;\n  cursor: not-allowed !important;\n}\n.cadastrar-propriedade-card .actions-bar ::ng-deep button.btn-confirm.mat-mdc-flat-button[disabled] .mdc-button__label,\n.cadastrar-propriedade-card .actions-bar ::ng-deep button.btn-confirm.mat-mdc-flat-button[disabled] mat-icon,\n.cadastrar-propriedade-card .actions-bar ::ng-deep button.btn-confirm.mat-mdc-flat-button:disabled .mdc-button__label,\n.cadastrar-propriedade-card .actions-bar ::ng-deep button.btn-confirm.mat-mdc-flat-button:disabled mat-icon,\n.cadastrar-propriedade-card .actions-bar ::ng-deep button.btn-confirm.mat-mdc-raised-button[disabled] .mdc-button__label,\n.cadastrar-propriedade-card .actions-bar ::ng-deep button.btn-confirm.mat-mdc-raised-button[disabled] mat-icon,\n.cadastrar-propriedade-card .actions-bar ::ng-deep button.btn-confirm.mat-mdc-raised-button:disabled .mdc-button__label,\n.cadastrar-propriedade-card .actions-bar ::ng-deep button.btn-confirm.mat-mdc-raised-button:disabled mat-icon,\n.cadastrar-propriedade-card .actions-bar button.btn-confirm[disabled] .mdc-button__label,\n.cadastrar-propriedade-card .actions-bar button.btn-confirm[disabled] mat-icon,\n.cadastrar-propriedade-card .actions-bar button.btn-confirm:disabled .mdc-button__label,\n.cadastrar-propriedade-card .actions-bar button.btn-confirm:disabled mat-icon {\n  color: #5d735e !important;\n}\n/*# sourceMappingURL=cadastrar-propriedade.component.css.map */\n'] }]
  }], null, { cadastradoSucesso: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CadastrarPropriedadeComponent, { className: "CadastrarPropriedadeComponent", filePath: "src/app/pages/propriedades/components/cadastrar-propriedade.component/cadastrar-propriedade.component.ts", lineNumber: 36 });
})();

export {
  PropriedadeService,
  ListarPropriedadeComponent,
  CadastrarPropriedadeComponent
};
//# sourceMappingURL=chunk-TFV3XBIY.mjs.map
