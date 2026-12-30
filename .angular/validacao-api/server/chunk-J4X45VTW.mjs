import './polyfills.server.mjs';
import {
  authGuard
} from "./chunk-DPPLGH7K.mjs";
import {
  CadastrarPropriedadeComponent,
  ListarPropriedadeComponent,
  PropriedadeService
} from "./chunk-TFV3XBIY.mjs";
import {
  FinanceiroService
} from "./chunk-RRFVCIZR.mjs";
import {
  AlertService
} from "./chunk-TS3FSN2C.mjs";
import "./chunk-GN33A3B3.mjs";
import "./chunk-IZG2HCYA.mjs";
import "./chunk-CAK3EWXX.mjs";
import {
  MatInput,
  MatInputModule
} from "./chunk-SCEATTCT.mjs";
import {
  MatSelect,
  MatSelectModule
} from "./chunk-DLBOXNL2.mjs";
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogModule,
  MatDialogRef,
  MatDialogTitle
} from "./chunk-6255UNOG.mjs";
import {
  MatOption
} from "./chunk-4UZJEFI5.mjs";
import {
  MatFormFieldModule
} from "./chunk-A7BULI7G.mjs";
import "./chunk-TGW7WTGD.mjs";
import "./chunk-XSCOKWGM.mjs";
import "./chunk-3NCTQEJ3.mjs";
import {
  MatFormField,
  MatLabel
} from "./chunk-TXYGOL26.mjs";
import "./chunk-HKVS4G7J.mjs";
import "./chunk-OU43ACZS.mjs";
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
  MaxValidator,
  MinValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  NumberValueAccessor,
  RequiredValidator,
  ɵNgNoValidate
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
import "./chunk-GDBTMAWV.mjs";
import {
  PessoaService
} from "./chunk-XFC5AFPZ.mjs";
import "./chunk-AF4QVAWH.mjs";
import {
  CommonModule,
  CurrencyPipe,
  DecimalPipe
} from "./chunk-3WEWMDMD.mjs";
import {
  Component,
  Input,
  Output,
  computed,
  inject,
  input,
  output,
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
  ɵɵpipeBind4,
  ɵɵpipeBindV,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-W6DPN5J2.mjs";
import {
  __spreadValues
} from "./chunk-ML5XS5HX.mjs";

// src/app/pages/propriedades/components/detalhes-propriedade.component/detalhes-propriedade.component.ts
var _forTrack0 = ($index, $item) => $item.id_deteccao;
var _forTrack1 = ($index, $item) => $item.id_pessoa;
var _forTrack2 = ($index, $item) => $item.nome;
function DetalhesPropriedadeComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275element(1, "mat-spinner", 4);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Carregando dados da propriedade e renderizando espacializa\xE7\xE3o...");
    \u0275\u0275elementEnd()();
  }
}
function DetalhesPropriedadeComponent_Conditional_7_Conditional_32_For_5_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 28);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const socio_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", socio_r1.percentual_participacao, "% posse");
  }
}
function DetalhesPropriedadeComponent_Conditional_7_Conditional_32_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22)(1, "div", 23)(2, "span", 24);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 25);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 26)(7, "span", 27);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(9, DetalhesPropriedadeComponent_Conditional_7_Conditional_32_For_5_Conditional_9_Template, 2, 1, "span", 28);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const socio_r1 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(socio_r1.nome);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("CPF/CNPJ: ", socio_r1.cpf_cnpj);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(socio_r1.tipo_vinculo);
    \u0275\u0275advance();
    \u0275\u0275conditional(socio_r1.percentual_participacao > 0 ? 9 : -1);
  }
}
function DetalhesPropriedadeComponent_Conditional_7_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14)(1, "h4", 20);
    \u0275\u0275text(2, "OUTROS PROPRIET\xC1RIOS / S\xD3CIOS VINCULADOS");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 21);
    \u0275\u0275repeaterCreate(4, DetalhesPropriedadeComponent_Conditional_7_Conditional_32_For_5_Template, 10, 4, "div", 22, _forTrack1);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const d_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275repeater(d_r2.socios);
  }
}
function DetalhesPropriedadeComponent_Conditional_7_Conditional_36_For_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33);
    \u0275\u0275element(1, "span", 34);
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
function DetalhesPropriedadeComponent_Conditional_7_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275element(1, "img", 29);
    \u0275\u0275elementStart(2, "div", 30)(3, "span", 31);
    \u0275\u0275text(4, "Legenda das Camadas:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 32);
    \u0275\u0275repeaterCreate(6, DetalhesPropriedadeComponent_Conditional_7_Conditional_36_For_7_Template, 4, 3, "div", 33, _forTrack2);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const d_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("src", d_r2.mapa_base64, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(5);
    \u0275\u0275repeater(d_r2.legenda_mapa);
  }
}
function DetalhesPropriedadeComponent_Conditional_7_For_54_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 35);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 36);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td", 37);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const det_r4 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(det_r4.alerta);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(det_r4.tipo_conflito || "SOBREPOSI\xC7\xC3O");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(7, 4, det_r4.area_m2, "1.2-2"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", det_r4.area_ha, " ha");
  }
}
function DetalhesPropriedadeComponent_Conditional_7_ForEmpty_55_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 38)(2, "div", 39)(3, "mat-icon", 40);
    \u0275\u0275text(4, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6, "Nenhuma detec\xE7\xE3o registrada para esta propriedade.");
    \u0275\u0275elementEnd()()()();
  }
}
function DetalhesPropriedadeComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5)(1, "div", 6)(2, "h2");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 7);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 8)(7, "div", 9)(8, "span", 10);
    \u0275\u0275text(9, "PROPRIET\xC1RIO PRINCIPAL");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 11);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 9)(13, "span", 10);
    \u0275\u0275text(14, "CPF / CNPJ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span", 12);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 9)(18, "span", 10);
    \u0275\u0275text(19, "\xC1REA TOTAL");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "span", 11);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 9)(23, "span", 10);
    \u0275\u0275text(24, "MUNIC\xCDPIO / UF");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "span", 13);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "div", 9)(28, "span", 10);
    \u0275\u0275text(29, "DATA DE CADASTRO");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "span", 13);
    \u0275\u0275text(31);
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(32, DetalhesPropriedadeComponent_Conditional_7_Conditional_32_Template, 6, 0, "div", 14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "div", 5)(34, "h3", 15);
    \u0275\u0275text(35, "ESPACIALIZA\xC7\xC3O DO IM\xD3VEL E DETEC\xC7\xD5ES");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(36, DetalhesPropriedadeComponent_Conditional_7_Conditional_36_Template, 8, 1, "div", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "div", 5)(38, "h3", 15);
    \u0275\u0275text(39, "DETEC\xC7\xD5ES E SOBREPOSI\xC7\xD5ES ENCONTRADAS");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "div", 17)(41, "table", 18)(42, "thead")(43, "tr")(44, "th");
    \u0275\u0275text(45, "ALERTA / CAMADA");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "th");
    \u0275\u0275text(47, "TIPO DE CONFLITO");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "th", 19);
    \u0275\u0275text(49, "\xC1REA (M\xB2)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "th", 19);
    \u0275\u0275text(51, "\xC1REA (HA)");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(52, "tbody");
    \u0275\u0275repeaterCreate(53, DetalhesPropriedadeComponent_Conditional_7_For_54_Template, 10, 7, "tr", null, _forTrack0, false, DetalhesPropriedadeComponent_Conditional_7_ForEmpty_55_Template, 7, 0, "tr");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const d_r2 = ctx;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(d_r2.nome_propriedade);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("CAR: ", d_r2.codigo_car);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate((d_r2.proprietario == null ? null : d_r2.proprietario.nome) || "N\xE3o informado");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate((d_r2.proprietario == null ? null : d_r2.proprietario.cpf_cnpj) || "N\xE3o informado");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", d_r2.area_hectares, " ha");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2("", d_r2.municipio, " / ", d_r2.uf);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(d_r2.data_criacao);
    \u0275\u0275advance();
    \u0275\u0275conditional(d_r2.socios && d_r2.socios.length > 0 ? 32 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(d_r2.mapa_base64 ? 36 : -1);
    \u0275\u0275advance(17);
    \u0275\u0275repeater(d_r2.deteccoes);
  }
}
var DetalhesPropriedadeComponent = class _DetalhesPropriedadeComponent {
  idPropriedade = input.required(...ngDevMode ? [{ debugName: "idPropriedade" }] : []);
  voltarClick = output();
  loading = signal(true, ...ngDevMode ? [{ debugName: "loading" }] : []);
  detalhes = signal(null, ...ngDevMode ? [{ debugName: "detalhes" }] : []);
  propriedadeService = inject(PropriedadeService);
  ngOnInit() {
    this.carregarDetalhes();
  }
  carregarDetalhes() {
    this.loading.set(true);
    this.propriedadeService.obterDetalhesPropriedade(this.idPropriedade()).subscribe({
      next: (res) => {
        this.detalhes.set(res);
        this.loading.set(false);
      },
      error: (err) => {
        console.error("Erro ao carregar detalhes da propriedade:", err);
        this.loading.set(false);
      }
    });
  }
  static \u0275fac = function DetalhesPropriedadeComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DetalhesPropriedadeComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DetalhesPropriedadeComponent, selectors: [["app-detalhes-propriedade"]], inputs: { idPropriedade: [1, "idPropriedade"] }, outputs: { voltarClick: "voltarClick" }, decls: 8, vars: 1, consts: [[1, "detalhes-wrapper"], [1, "nav-header"], ["mat-button", "", 1, "btn-back", 3, "click"], [1, "loading-box"], ["diameter", "40"], [1, "detail-card"], [1, "card-header"], [1, "sub-title"], [1, "info-grid"], [1, "info-item"], [1, "label"], [1, "value", "font-bold"], [1, "value", "font-mono"], [1, "value"], [1, "socios-section"], [1, "section-title"], [1, "map-container"], [1, "table-responsive"], [1, "agro-table"], [1, "text-right"], [1, "socios-title"], [1, "socios-list"], [1, "socio-chip-card"], [1, "socio-info"], [1, "socio-name"], [1, "socio-doc", "font-mono"], [1, "socio-meta"], [1, "badge-vinculo"], [1, "badge-participacao"], ["alt", "Mapa da Propriedade", 3, "src"], [1, "legenda-box"], [1, "legenda-title"], [1, "legenda-items"], [1, "legenda-item"], [1, "color-badge"], [1, "font-bold"], [1, "text-right", "font-mono"], [1, "text-right", "danger-text", "font-bold"], ["colspan", "4", 1, "empty-row"], [1, "empty-content"], [1, "empty-icon"]], template: function DetalhesPropriedadeComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "button", 2);
      \u0275\u0275listener("click", function DetalhesPropriedadeComponent_Template_button_click_2_listener() {
        return ctx.voltarClick.emit();
      });
      \u0275\u0275elementStart(3, "mat-icon");
      \u0275\u0275text(4, "arrow_back");
      \u0275\u0275elementEnd();
      \u0275\u0275text(5, " Voltar para a lista ");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(6, DetalhesPropriedadeComponent_Conditional_6_Template, 4, 0, "div", 3)(7, DetalhesPropriedadeComponent_Conditional_7_Template, 56, 11);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      let tmp_0_0;
      \u0275\u0275advance(6);
      \u0275\u0275conditional(ctx.loading() ? 6 : (tmp_0_0 = ctx.detalhes()) ? 7 : -1, tmp_0_0);
    }
  }, dependencies: [
    CommonModule,
    MatButtonModule,
    MatButton,
    MatIconModule,
    MatIcon,
    MatProgressSpinnerModule,
    MatProgressSpinner,
    DecimalPipe
  ], styles: ['@charset "UTF-8";\n\n\n\n.detalhes-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.detalhes-wrapper[_ngcontent-%COMP%]   .btn-back[_ngcontent-%COMP%] {\n  color: #80ed99;\n}\n.detalhes-wrapper[_ngcontent-%COMP%]   .loading-box[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 12px;\n  padding: 40px;\n  color: #94a3b8;\n}\n.detalhes-wrapper[_ngcontent-%COMP%]   .detail-card[_ngcontent-%COMP%] {\n  background-color: #0b1913;\n  border: 1px solid #1b382b;\n  border-radius: 8px;\n  padding: 16px;\n}\n.detalhes-wrapper[_ngcontent-%COMP%]   .detail-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%] {\n  margin-bottom: 16px;\n}\n.detalhes-wrapper[_ngcontent-%COMP%]   .detail-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: #f8fafc;\n  margin: 0;\n  font-size: 1.25rem;\n}\n.detalhes-wrapper[_ngcontent-%COMP%]   .detail-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .sub-title[_ngcontent-%COMP%] {\n  color: #94a3b8;\n  font-family: monospace;\n  font-size: 0.85rem;\n}\n.detalhes-wrapper[_ngcontent-%COMP%]   .detail-card[_ngcontent-%COMP%]   .section-title[_ngcontent-%COMP%] {\n  color: #80ed99;\n  font-size: 0.9rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  margin-bottom: 12px;\n}\n.detalhes-wrapper[_ngcontent-%COMP%]   .detail-card[_ngcontent-%COMP%]   .info-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n  gap: 12px;\n}\n.detalhes-wrapper[_ngcontent-%COMP%]   .detail-card[_ngcontent-%COMP%]   .info-grid[_ngcontent-%COMP%]   .info-item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.detalhes-wrapper[_ngcontent-%COMP%]   .detail-card[_ngcontent-%COMP%]   .info-grid[_ngcontent-%COMP%]   .info-item[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  color: #64748b;\n  font-weight: bold;\n}\n.detalhes-wrapper[_ngcontent-%COMP%]   .detail-card[_ngcontent-%COMP%]   .info-grid[_ngcontent-%COMP%]   .info-item[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%] {\n  color: #e2e8f0;\n  font-size: 0.9rem;\n}\n.detalhes-wrapper[_ngcontent-%COMP%]   .detail-card[_ngcontent-%COMP%]   .map-container[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n}\n.detalhes-wrapper[_ngcontent-%COMP%]   .detail-card[_ngcontent-%COMP%]   .map-container[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: auto;\n  max-height: 520px;\n  object-fit: contain;\n  border-radius: 6px;\n  border: 1px solid #1b382b;\n  background-color: #040a06;\n}\n.detalhes-wrapper[_ngcontent-%COMP%]   .detail-card[_ngcontent-%COMP%]   .map-container[_ngcontent-%COMP%]   .legenda-box[_ngcontent-%COMP%] {\n  width: 100%;\n  margin-top: 10px;\n  padding: 10px 14px;\n  background-color: #040a06;\n  border-radius: 4px;\n  border: 1px solid #1b382b;\n}\n.detalhes-wrapper[_ngcontent-%COMP%]   .detail-card[_ngcontent-%COMP%]   .map-container[_ngcontent-%COMP%]   .legenda-box[_ngcontent-%COMP%]   .legenda-title[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  font-weight: bold;\n  color: #94a3b8;\n  display: block;\n  margin-bottom: 6px;\n}\n.detalhes-wrapper[_ngcontent-%COMP%]   .detail-card[_ngcontent-%COMP%]   .map-container[_ngcontent-%COMP%]   .legenda-box[_ngcontent-%COMP%]   .legenda-items[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 14px;\n}\n.detalhes-wrapper[_ngcontent-%COMP%]   .detail-card[_ngcontent-%COMP%]   .map-container[_ngcontent-%COMP%]   .legenda-box[_ngcontent-%COMP%]   .legenda-items[_ngcontent-%COMP%]   .legenda-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 0.8rem;\n  color: #e2e8f0;\n}\n.detalhes-wrapper[_ngcontent-%COMP%]   .detail-card[_ngcontent-%COMP%]   .map-container[_ngcontent-%COMP%]   .legenda-box[_ngcontent-%COMP%]   .legenda-items[_ngcontent-%COMP%]   .legenda-item[_ngcontent-%COMP%]   .color-badge[_ngcontent-%COMP%] {\n  width: 12px;\n  height: 12px;\n  border-radius: 2px;\n  border: 1px solid rgba(255, 255, 255, 0.2);\n}\n.socios-section[_ngcontent-%COMP%] {\n  margin-top: 20px;\n  padding-top: 16px;\n  border-top: 1px dashed #1b382b;\n}\n.socios-section[_ngcontent-%COMP%]   .socios-title[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  font-weight: 700;\n  color: #80ed99;\n  letter-spacing: 0.5px;\n  margin-bottom: 12px;\n}\n.socios-section[_ngcontent-%COMP%]   .socios-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n}\n.socios-section[_ngcontent-%COMP%]   .socio-chip-card[_ngcontent-%COMP%] {\n  background: #040a06;\n  border: 1px solid #1b382b;\n  border-radius: 6px;\n  padding: 10px 14px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  min-width: 280px;\n}\n.socios-section[_ngcontent-%COMP%]   .socio-chip-card[_ngcontent-%COMP%]   .socio-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.socios-section[_ngcontent-%COMP%]   .socio-chip-card[_ngcontent-%COMP%]   .socio-info[_ngcontent-%COMP%]   .socio-name[_ngcontent-%COMP%] {\n  color: #f8fafc;\n  font-size: 0.85rem;\n  font-weight: 600;\n}\n.socios-section[_ngcontent-%COMP%]   .socio-chip-card[_ngcontent-%COMP%]   .socio-info[_ngcontent-%COMP%]   .socio-doc[_ngcontent-%COMP%] {\n  color: #94a3b8;\n  font-size: 0.75rem;\n}\n.socios-section[_ngcontent-%COMP%]   .socio-chip-card[_ngcontent-%COMP%]   .socio-meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 4px;\n}\n.socios-section[_ngcontent-%COMP%]   .socio-chip-card[_ngcontent-%COMP%]   .socio-meta[_ngcontent-%COMP%]   .badge-vinculo[_ngcontent-%COMP%] {\n  background: rgba(128, 237, 153, 0.1);\n  color: #80ed99;\n  font-size: 0.65rem;\n  font-weight: 700;\n  padding: 2px 6px;\n  border-radius: 4px;\n  border: 1px solid rgba(128, 237, 153, 0.2);\n  text-transform: uppercase;\n}\n.socios-section[_ngcontent-%COMP%]   .socio-chip-card[_ngcontent-%COMP%]   .socio-meta[_ngcontent-%COMP%]   .badge-participacao[_ngcontent-%COMP%] {\n  color: #38bdf8;\n  font-size: 0.75rem;\n  font-weight: bold;\n  font-family: monospace;\n}\n/*# sourceMappingURL=detalhes-propriedade.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DetalhesPropriedadeComponent, [{
    type: Component,
    args: [{ selector: "app-detalhes-propriedade", standalone: true, imports: [
      CommonModule,
      MatButtonModule,
      MatIconModule,
      MatProgressSpinnerModule
    ], template: `<div class="detalhes-wrapper">\r
  <!-- Bot\xE3o Voltar -->\r
  <div class="nav-header">\r
    <button mat-button class="btn-back" (click)="voltarClick.emit()">\r
      <mat-icon>arrow_back</mat-icon> Voltar para a lista\r
    </button>\r
  </div>\r
\r
  @if (loading()) {\r
    <div class="loading-box">\r
      <mat-spinner diameter="40"></mat-spinner>\r
      <span>Carregando dados da propriedade e renderizando espacializa\xE7\xE3o...</span>\r
    </div>\r
  } @else if (detalhes(); as d) {\r
\r
    <!-- CARD DE INFORMA\xC7\xD5ES B\xC1SICAS DO IM\xD3VEL E PROPRIET\xC1RIO -->\r
    <div class="detail-card">\r
      <div class="card-header">\r
        <h2>{{ d.nome_propriedade }}</h2>\r
        <span class="sub-title">CAR: {{ d.codigo_car }}</span>\r
      </div>\r
\r
      <div class="info-grid">\r
        <div class="info-item">\r
          <span class="label">PROPRIET\xC1RIO PRINCIPAL</span>\r
          <span class="value font-bold">{{ d.proprietario?.nome || 'N\xE3o informado' }}</span>\r
        </div>\r
        <div class="info-item">\r
          <span class="label">CPF / CNPJ</span>\r
          <span class="value font-mono">{{ d.proprietario?.cpf_cnpj || 'N\xE3o informado' }}</span>\r
        </div>\r
        <div class="info-item">\r
          <span class="label">\xC1REA TOTAL</span>\r
          <span class="value font-bold">{{ d.area_hectares }} ha</span>\r
        </div>\r
        <div class="info-item">\r
          <span class="label">MUNIC\xCDPIO / UF</span>\r
          <span class="value">{{ d.municipio }} / {{ d.uf }}</span>\r
        </div>\r
        <div class="info-item">\r
          <span class="label">DATA DE CADASTRO</span>\r
          <span class="value">{{ d.data_criacao }}</span>\r
        </div>\r
      </div>\r
\r
      <!-- \u{1F7E2} SUB-SE\xC7\xC3O: OUTROS PROPRIET\xC1RIOS / S\xD3CIOS VINCULADOS -->\r
      @if (d.socios && d.socios.length > 0) {\r
        <div class="socios-section">\r
          <h4 class="socios-title">OUTROS PROPRIET\xC1RIOS / S\xD3CIOS VINCULADOS</h4>\r
          <div class="socios-list">\r
            @for (socio of d.socios; track socio.id_pessoa) {\r
              <div class="socio-chip-card">\r
                <div class="socio-info">\r
                  <span class="socio-name">{{ socio.nome }}</span>\r
                  <span class="socio-doc font-mono">CPF/CNPJ: {{ socio.cpf_cnpj }}</span>\r
                </div>\r
                <div class="socio-meta">\r
                  <span class="badge-vinculo">{{ socio.tipo_vinculo }}</span>\r
                  @if (socio.percentual_participacao > 0) {\r
                    <span class="badge-participacao">{{ socio.percentual_participacao }}% posse</span>\r
                  }\r
                </div>\r
              </div>\r
            }\r
          </div>\r
        </div>\r
      }\r
    </div>\r
\r
    <!-- MAPA DE ESPACIALIZA\xC7\xC3O DO IM\xD3VEL E DETEC\xC7\xD5ES -->\r
    <div class="detail-card">\r
      <h3 class="section-title">ESPACIALIZA\xC7\xC3O DO IM\xD3VEL E DETEC\xC7\xD5ES</h3>\r
\r
      @if (d.mapa_base64) {\r
        <div class="map-container">\r
          <img [src]="d.mapa_base64" alt="Mapa da Propriedade" />\r
\r
          <div class="legenda-box">\r
            <span class="legenda-title">Legenda das Camadas:</span>\r
            <div class="legenda-items">\r
              @for (item of d.legenda_mapa; track item.nome) {\r
                <div class="legenda-item">\r
                  <span class="color-badge" [style.background-color]="item.cor_hex"></span>\r
                  <span>{{ item.nome }}</span>\r
                </div>\r
              }\r
            </div>\r
          </div>\r
        </div>\r
      }\r
    </div>\r
\r
    <!-- TABELA DE DETEC\xC7\xD5ES -->\r
    <div class="detail-card">\r
      <h3 class="section-title">DETEC\xC7\xD5ES E SOBREPOSI\xC7\xD5ES ENCONTRADAS</h3>\r
\r
      <div class="table-responsive">\r
        <table class="agro-table">\r
          <thead>\r
          <tr>\r
            <th>ALERTA / CAMADA</th>\r
            <th>TIPO DE CONFLITO</th>\r
            <th class="text-right">\xC1REA (M\xB2)</th>\r
            <th class="text-right">\xC1REA (HA)</th>\r
          </tr>\r
          </thead>\r
          <tbody>\r
            @for (det of d.deteccoes; track det.id_deteccao) {\r
              <tr>\r
                <td class="font-bold">{{ det.alerta }}</td>\r
                <td>{{ det.tipo_conflito || 'SOBREPOSI\xC7\xC3O' }}</td>\r
                <td class="text-right font-mono">{{ det.area_m2 | number:'1.2-2' }}</td>\r
                <td class="text-right danger-text font-bold">{{ det.area_ha }} ha</td>\r
              </tr>\r
            } @empty {\r
              <tr>\r
                <td colspan="4" class="empty-row">\r
                  <div class="empty-content">\r
                    <mat-icon class="empty-icon">check_circle</mat-icon>\r
                    <span>Nenhuma detec\xE7\xE3o registrada para esta propriedade.</span>\r
                  </div>\r
                </td>\r
              </tr>\r
            }\r
          </tbody>\r
        </table>\r
      </div>\r
    </div>\r
\r
  }\r
</div>\r
`, styles: ['@charset "UTF-8";\n\n/* src/app/pages/propriedades/components/detalhes-propriedade.component/detalhes-propriedade.component.scss */\n.detalhes-wrapper {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.detalhes-wrapper .btn-back {\n  color: #80ed99;\n}\n.detalhes-wrapper .loading-box {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 12px;\n  padding: 40px;\n  color: #94a3b8;\n}\n.detalhes-wrapper .detail-card {\n  background-color: #0b1913;\n  border: 1px solid #1b382b;\n  border-radius: 8px;\n  padding: 16px;\n}\n.detalhes-wrapper .detail-card .card-header {\n  margin-bottom: 16px;\n}\n.detalhes-wrapper .detail-card .card-header h2 {\n  color: #f8fafc;\n  margin: 0;\n  font-size: 1.25rem;\n}\n.detalhes-wrapper .detail-card .card-header .sub-title {\n  color: #94a3b8;\n  font-family: monospace;\n  font-size: 0.85rem;\n}\n.detalhes-wrapper .detail-card .section-title {\n  color: #80ed99;\n  font-size: 0.9rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  margin-bottom: 12px;\n}\n.detalhes-wrapper .detail-card .info-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n  gap: 12px;\n}\n.detalhes-wrapper .detail-card .info-grid .info-item {\n  display: flex;\n  flex-direction: column;\n}\n.detalhes-wrapper .detail-card .info-grid .info-item .label {\n  font-size: 0.7rem;\n  color: #64748b;\n  font-weight: bold;\n}\n.detalhes-wrapper .detail-card .info-grid .info-item .value {\n  color: #e2e8f0;\n  font-size: 0.9rem;\n}\n.detalhes-wrapper .detail-card .map-container {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n}\n.detalhes-wrapper .detail-card .map-container img {\n  width: 100%;\n  height: auto;\n  max-height: 520px;\n  object-fit: contain;\n  border-radius: 6px;\n  border: 1px solid #1b382b;\n  background-color: #040a06;\n}\n.detalhes-wrapper .detail-card .map-container .legenda-box {\n  width: 100%;\n  margin-top: 10px;\n  padding: 10px 14px;\n  background-color: #040a06;\n  border-radius: 4px;\n  border: 1px solid #1b382b;\n}\n.detalhes-wrapper .detail-card .map-container .legenda-box .legenda-title {\n  font-size: 0.75rem;\n  font-weight: bold;\n  color: #94a3b8;\n  display: block;\n  margin-bottom: 6px;\n}\n.detalhes-wrapper .detail-card .map-container .legenda-box .legenda-items {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 14px;\n}\n.detalhes-wrapper .detail-card .map-container .legenda-box .legenda-items .legenda-item {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 0.8rem;\n  color: #e2e8f0;\n}\n.detalhes-wrapper .detail-card .map-container .legenda-box .legenda-items .legenda-item .color-badge {\n  width: 12px;\n  height: 12px;\n  border-radius: 2px;\n  border: 1px solid rgba(255, 255, 255, 0.2);\n}\n.socios-section {\n  margin-top: 20px;\n  padding-top: 16px;\n  border-top: 1px dashed #1b382b;\n}\n.socios-section .socios-title {\n  font-size: 0.75rem;\n  font-weight: 700;\n  color: #80ed99;\n  letter-spacing: 0.5px;\n  margin-bottom: 12px;\n}\n.socios-section .socios-list {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n}\n.socios-section .socio-chip-card {\n  background: #040a06;\n  border: 1px solid #1b382b;\n  border-radius: 6px;\n  padding: 10px 14px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  min-width: 280px;\n}\n.socios-section .socio-chip-card .socio-info {\n  display: flex;\n  flex-direction: column;\n}\n.socios-section .socio-chip-card .socio-info .socio-name {\n  color: #f8fafc;\n  font-size: 0.85rem;\n  font-weight: 600;\n}\n.socios-section .socio-chip-card .socio-info .socio-doc {\n  color: #94a3b8;\n  font-size: 0.75rem;\n}\n.socios-section .socio-chip-card .socio-meta {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 4px;\n}\n.socios-section .socio-chip-card .socio-meta .badge-vinculo {\n  background: rgba(128, 237, 153, 0.1);\n  color: #80ed99;\n  font-size: 0.65rem;\n  font-weight: 700;\n  padding: 2px 6px;\n  border-radius: 4px;\n  border: 1px solid rgba(128, 237, 153, 0.2);\n  text-transform: uppercase;\n}\n.socios-section .socio-chip-card .socio-meta .badge-participacao {\n  color: #38bdf8;\n  font-size: 0.75rem;\n  font-weight: bold;\n  font-family: monospace;\n}\n/*# sourceMappingURL=detalhes-propriedade.component.css.map */\n'] }]
  }], null, { idPropriedade: [{ type: Input, args: [{ isSignal: true, alias: "idPropriedade", required: true }] }], voltarClick: [{ type: Output, args: ["voltarClick"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DetalhesPropriedadeComponent, { className: "DetalhesPropriedadeComponent", filePath: "src/app/pages/propriedades/components/detalhes-propriedade.component/detalhes-propriedade.component.ts", lineNumber: 21 });
})();

// src/app/pages/propriedades/modal/modal-cadastrar-socio.component.ts
function ModalCadastrarSocioComponent_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 19);
  }
}
function ModalCadastrarSocioComponent_Conditional_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Vincular S\xF3cio");
    \u0275\u0275elementEnd();
  }
}
var ModalCadastrarSocioComponent = class _ModalCadastrarSocioComponent {
  dialogRef = inject(MatDialogRef);
  data = inject(MAT_DIALOG_DATA);
  propriedadeService = inject(PropriedadeService);
  alerta = inject(AlertService);
  salvando = false;
  socio = {
    cpf_cnpj: "",
    nome: "",
    email: "",
    percentual_participacao: 0,
    tipo_vinculo: "SOCIO"
  };
  salvar() {
    this.salvando = true;
    this.propriedadeService.vincularSocio(this.data.idPropriedade, this.socio).subscribe({
      next: () => {
        this.salvando = false;
        this.dialogRef.close(true);
      },
      error: (err) => {
        this.alerta.error(err.message);
        this.salvando = false;
      }
    });
  }
  static \u0275fac = function ModalCadastrarSocioComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ModalCadastrarSocioComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ModalCadastrarSocioComponent, selectors: [["app-modal-cadastrar-socio"]], decls: 42, vars: 9, consts: [["formSocio", "ngForm"], ["mat-dialog-title", "", 1, "dialog-title"], [1, "dialog-content"], [1, "subtitle"], [1, "form-grid"], ["appearance", "outline", 1, "full-width"], ["matInput", "", "name", "cpf_cnpj", "required", "", "placeholder", "000.000.000-00", 3, "ngModelChange", "ngModel"], ["matInput", "", "name", "nome", "required", "", 3, "ngModelChange", "ngModel"], ["matInput", "", "type", "email", "name", "email", "required", "", "placeholder", "socio@dominio.com", 3, "ngModelChange", "ngModel"], [1, "row-flex"], ["appearance", "outline", 1, "flex-1"], ["matInput", "", "type", "number", "name", "percentual", "min", "0", "max", "100", 3, "ngModelChange", "ngModel"], ["name", "tipo_vinculo", 3, "ngModelChange", "ngModel"], ["value", "SOCIO"], ["value", "CO_PROPRIETARIO"], ["value", "ARRENDATARIO"], ["align", "end"], ["mat-button", "", "mat-dialog-close", "", 3, "disabled"], ["mat-flat-button", "", 1, "btn-save", 3, "click", "disabled"], ["diameter", "20"]], template: function ModalCadastrarSocioComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "h2", 1);
      \u0275\u0275text(1, "ADICIONAR S\xD3CIO / CO-PROPRIET\xC1RIO");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(2, "mat-dialog-content", 2)(3, "p", 3);
      \u0275\u0275text(4, "CAR: ");
      \u0275\u0275elementStart(5, "strong");
      \u0275\u0275text(6);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "form", 4, 0)(9, "mat-form-field", 5)(10, "mat-label");
      \u0275\u0275text(11, "CPF / CNPJ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "input", 6);
      \u0275\u0275twoWayListener("ngModelChange", function ModalCadastrarSocioComponent_Template_input_ngModelChange_12_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.socio.cpf_cnpj, $event) || (ctx.socio.cpf_cnpj = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(13, "mat-form-field", 5)(14, "mat-label");
      \u0275\u0275text(15, "Nome Completo / Raz\xE3o Social");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "input", 7);
      \u0275\u0275twoWayListener("ngModelChange", function ModalCadastrarSocioComponent_Template_input_ngModelChange_16_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.socio.nome, $event) || (ctx.socio.nome = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(17, "mat-form-field", 5)(18, "mat-label");
      \u0275\u0275text(19, "E-mail do S\xF3cio");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "input", 8);
      \u0275\u0275twoWayListener("ngModelChange", function ModalCadastrarSocioComponent_Template_input_ngModelChange_20_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.socio.email, $event) || (ctx.socio.email = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(21, "div", 9)(22, "mat-form-field", 10)(23, "mat-label");
      \u0275\u0275text(24, "Participa\xE7\xE3o (%)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "input", 11);
      \u0275\u0275twoWayListener("ngModelChange", function ModalCadastrarSocioComponent_Template_input_ngModelChange_25_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.socio.percentual_participacao, $event) || (ctx.socio.percentual_participacao = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(26, "mat-form-field", 10)(27, "mat-label");
      \u0275\u0275text(28, "Tipo de V\xEDnculo");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "mat-select", 12);
      \u0275\u0275twoWayListener("ngModelChange", function ModalCadastrarSocioComponent_Template_mat_select_ngModelChange_29_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.socio.tipo_vinculo, $event) || (ctx.socio.tipo_vinculo = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementStart(30, "mat-option", 13);
      \u0275\u0275text(31, "S\xF3cio");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "mat-option", 14);
      \u0275\u0275text(33, "Co-Propriet\xE1rio");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "mat-option", 15);
      \u0275\u0275text(35, "Arrendat\xE1rio");
      \u0275\u0275elementEnd()()()()()();
      \u0275\u0275elementStart(36, "mat-dialog-actions", 16)(37, "button", 17);
      \u0275\u0275text(38, "Cancelar");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(39, "button", 18);
      \u0275\u0275listener("click", function ModalCadastrarSocioComponent_Template_button_click_39_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.salvar());
      });
      \u0275\u0275conditionalCreate(40, ModalCadastrarSocioComponent_Conditional_40_Template, 1, 0, "mat-spinner", 19)(41, ModalCadastrarSocioComponent_Conditional_41_Template, 2, 0, "span");
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      const formSocio_r2 = \u0275\u0275reference(8);
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate(ctx.data.codigoCar);
      \u0275\u0275advance(6);
      \u0275\u0275twoWayProperty("ngModel", ctx.socio.cpf_cnpj);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.socio.nome);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.socio.email);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.socio.percentual_participacao);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.socio.tipo_vinculo);
      \u0275\u0275advance(8);
      \u0275\u0275property("disabled", ctx.salvando);
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", ctx.salvando || !formSocio_r2.form.valid);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.salvando ? 40 : 41);
    }
  }, dependencies: [
    CommonModule,
    FormsModule,
    \u0275NgNoValidate,
    DefaultValueAccessor,
    NumberValueAccessor,
    NgControlStatus,
    NgControlStatusGroup,
    RequiredValidator,
    MinValidator,
    MaxValidator,
    NgModel,
    NgForm,
    MatDialogModule,
    MatDialogClose,
    MatDialogTitle,
    MatDialogActions,
    MatDialogContent,
    MatFormFieldModule,
    MatFormField,
    MatLabel,
    MatInputModule,
    MatInput,
    MatButtonModule,
    MatButton,
    MatSelectModule,
    MatSelect,
    MatOption,
    MatProgressSpinnerModule,
    MatProgressSpinner
  ], styles: ["\n\n.dialog-title[_ngcontent-%COMP%] {\n  color: #80ed99;\n  font-size: 1.1rem;\n  font-weight: bold;\n}\n.dialog-content[_ngcontent-%COMP%] {\n  min-width: 380px;\n}\n.subtitle[_ngcontent-%COMP%] {\n  color: #94a3b8;\n  font-family: monospace;\n  font-size: 0.8rem;\n  margin-bottom: 16px;\n}\n.form-grid[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.row-flex[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n}\n.flex-1[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.full-width[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.btn-save[_ngcontent-%COMP%] {\n  background-color: #80ed99;\n  color: #000;\n  font-weight: bold;\n}\n/*# sourceMappingURL=modal-cadastrar-socio.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ModalCadastrarSocioComponent, [{
    type: Component,
    args: [{ selector: "app-modal-cadastrar-socio", standalone: true, imports: [
      CommonModule,
      FormsModule,
      MatDialogModule,
      MatFormFieldModule,
      MatInputModule,
      MatButtonModule,
      MatSelectModule,
      MatProgressSpinnerModule
    ], template: `
    <h2 mat-dialog-title class="dialog-title">ADICIONAR S\xD3CIO / CO-PROPRIET\xC1RIO</h2>

    <mat-dialog-content class="dialog-content">
      <p class="subtitle">CAR: <strong>{{ data.codigoCar }}</strong></p>

      <form #formSocio="ngForm" class="form-grid">
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>CPF / CNPJ</mat-label>
          <input matInput [(ngModel)]="socio.cpf_cnpj" name="cpf_cnpj" required placeholder="000.000.000-00" />
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Nome Completo / Raz\xE3o Social</mat-label>
          <input matInput [(ngModel)]="socio.nome" name="nome" required />
        </mat-form-field>

        <!-- \u{1F7E2} Campo de E-mail Obrigat\xF3rio/Adicionado no Modal -->
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>E-mail do S\xF3cio</mat-label>
          <input matInput type="email" [(ngModel)]="socio.email" name="email" required placeholder="socio@dominio.com" />
        </mat-form-field>

        <div class="row-flex">
          <mat-form-field appearance="outline" class="flex-1">
            <mat-label>Participa\xE7\xE3o (%)</mat-label>
            <input matInput type="number" [(ngModel)]="socio.percentual_participacao" name="percentual" min="0" max="100" />
          </mat-form-field>

          <mat-form-field appearance="outline" class="flex-1">
            <mat-label>Tipo de V\xEDnculo</mat-label>
            <mat-select [(ngModel)]="socio.tipo_vinculo" name="tipo_vinculo">
              <mat-option value="SOCIO">S\xF3cio</mat-option>
              <mat-option value="CO_PROPRIETARIO">Co-Propriet\xE1rio</mat-option>
              <mat-option value="ARRENDATARIO">Arrendat\xE1rio</mat-option>
            </mat-select>
          </mat-form-field>
        </div>
      </form>
    </mat-dialog-content>

    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close [disabled]="salvando">Cancelar</button>
      <button mat-flat-button class="btn-save" (click)="salvar()" [disabled]="salvando || !formSocio.form.valid">
        @if (salvando) {
          <mat-spinner diameter="20"></mat-spinner>
        } @else {
          <span>Vincular S\xF3cio</span>
        }
      </button>
    </mat-dialog-actions>
  `, styles: ["/* angular:styles/component:scss;f4d52bd98aa05d066bcb17e9eb4b6d2b246dfdfc6adbe289ffc7ca32bdc3a559;D:/PROJETOS_PESSOAIS/AGROPRODES/agroprodes/src/app/pages/propriedades/modal/modal-cadastrar-socio.component.ts */\n.dialog-title {\n  color: #80ed99;\n  font-size: 1.1rem;\n  font-weight: bold;\n}\n.dialog-content {\n  min-width: 380px;\n}\n.subtitle {\n  color: #94a3b8;\n  font-family: monospace;\n  font-size: 0.8rem;\n  margin-bottom: 16px;\n}\n.form-grid {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.row-flex {\n  display: flex;\n  gap: 12px;\n}\n.flex-1 {\n  flex: 1;\n}\n.full-width {\n  width: 100%;\n}\n.btn-save {\n  background-color: #80ed99;\n  color: #000;\n  font-weight: bold;\n}\n/*# sourceMappingURL=modal-cadastrar-socio.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ModalCadastrarSocioComponent, { className: "ModalCadastrarSocioComponent", filePath: "src/app/pages/propriedades/modal/modal-cadastrar-socio.component.ts", lineNumber: 94 });
})();

// src/app/pages/propriedades/modal/sucesso-multa/modal-sucesso-multa.component.ts
var ModalSucessoMultaComponent = class _ModalSucessoMultaComponent {
  dialogRef = inject(MatDialogRef);
  router = inject(Router);
  fechar() {
    this.dialogRef.close();
  }
  irParaFinanceiro() {
    this.dialogRef.close();
    this.router.navigate(["/multas-produtor"]);
  }
  static \u0275fac = function ModalSucessoMultaComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ModalSucessoMultaComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ModalSucessoMultaComponent, selectors: [["app-modal-sucesso-multa"]], decls: 40, vars: 0, consts: [[1, "modal-sucesso-container"], [1, "modal-header"], [1, "header-badge"], [1, "icon-success"], [1, "modal-body"], [1, "sucesso-desc"], [1, "alerta-validade-card"], [1, "card-title"], [1, "orientacao-box"], [1, "icon-info"], [1, "orientacao-text"], [1, "modal-footer"], ["mat-button", "", 3, "click"], ["mat-flat-button", "", "color", "primary", 3, "click"]], template: function ModalSucessoMultaComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "mat-icon", 3);
      \u0275\u0275text(4, "check_circle");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "h2");
      \u0275\u0275text(6, "Multa Apurada e Lan\xE7ada com Sucesso!");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(7, "div", 4)(8, "p", 5);
      \u0275\u0275text(9, " A infra\xE7\xE3o ambiental foi apurada com base na Lei n\xBA 9.605/1998 e Resolu\xE7\xE3o CMN n\xBA 5.268/2025, e o registro financeiro foi criado para processamento de pagamento. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "div", 6)(11, "div", 7)(12, "mat-icon");
      \u0275\u0275text(13, "timer");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "span");
      \u0275\u0275text(15, "Validade da Apura\xE7\xE3o: 15 Dias");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(16, "p");
      \u0275\u0275text(17, " Esta apura\xE7\xE3o possui validade de ");
      \u0275\u0275elementStart(18, "strong");
      \u0275\u0275text(19, "15 dias");
      \u0275\u0275elementEnd();
      \u0275\u0275text(20, ". Ap\xF3s este per\xEDodo, caso o pagamento n\xE3o tenha sido emitido, a apura\xE7\xE3o expirar\xE1 e precisar\xE1 ser reprocessada. ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(21, "div", 8)(22, "mat-icon", 9);
      \u0275\u0275text(23, "account_balance_wallet");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "div", 10)(25, "strong");
      \u0275\u0275text(26, "O que fazer agora?");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "span");
      \u0275\u0275text(28, "Acesse o menu ");
      \u0275\u0275elementStart(29, "strong");
      \u0275\u0275text(30, "Financeiro");
      \u0275\u0275elementEnd();
      \u0275\u0275text(31, " no painel principal para visualizar a fatura e efetuar a emiss\xE3o do boleto ou PIX.");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(32, "div", 11)(33, "button", 12);
      \u0275\u0275listener("click", function ModalSucessoMultaComponent_Template_button_click_33_listener() {
        return ctx.fechar();
      });
      \u0275\u0275text(34, "Permanecer Aqui");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(35, "button", 13);
      \u0275\u0275listener("click", function ModalSucessoMultaComponent_Template_button_click_35_listener() {
        return ctx.irParaFinanceiro();
      });
      \u0275\u0275elementStart(36, "mat-icon");
      \u0275\u0275text(37, "payments");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(38, "span");
      \u0275\u0275text(39, "Ir para o Menu Financeiro");
      \u0275\u0275elementEnd()()()();
    }
  }, dependencies: [MatIconModule, MatIcon, MatButtonModule, MatButton, MatDialogModule], styles: ["\n\n.modal-sucesso-container[_ngcontent-%COMP%] {\n  background: #112217 !important;\n  color: #f1f5f9 !important;\n  padding: 24px !important;\n  border-radius: 12px !important;\n  max-width: 520px !important;\n}\n.modal-sucesso-container[_ngcontent-%COMP%]   .header-badge[_ngcontent-%COMP%] {\n  display: flex !important;\n  align-items: center !important;\n  gap: 12px !important;\n}\n.modal-sucesso-container[_ngcontent-%COMP%]   .header-badge[_ngcontent-%COMP%]   .icon-success[_ngcontent-%COMP%] {\n  color: #4ade80 !important;\n  font-size: 32px !important;\n  width: 32px !important;\n  height: 32px !important;\n}\n.modal-sucesso-container[_ngcontent-%COMP%]   .header-badge[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 18px !important;\n  font-weight: 800 !important;\n  margin: 0 !important;\n  color: #ffffff !important;\n}\n.modal-sucesso-container[_ngcontent-%COMP%]   .sucesso-desc[_ngcontent-%COMP%] {\n  font-size: 13.5px !important;\n  color: #cbd5e1 !important;\n  line-height: 1.5 !important;\n  margin: 16px 0 !important;\n}\n.modal-sucesso-container[_ngcontent-%COMP%]   .alerta-validade-card[_ngcontent-%COMP%] {\n  background: #1e3827 !important;\n  border: 1px solid #2e543b !important;\n  border-left: 4px solid #f59e0b !important;\n  border-radius: 8px !important;\n  padding: 14px !important;\n  margin-bottom: 16px !important;\n}\n.modal-sucesso-container[_ngcontent-%COMP%]   .alerta-validade-card[_ngcontent-%COMP%]   .card-title[_ngcontent-%COMP%] {\n  display: flex !important;\n  align-items: center !important;\n  gap: 6px !important;\n  color: #fcd34d !important;\n  font-weight: 700 !important;\n  font-size: 13px !important;\n  margin-bottom: 6px !important;\n}\n.modal-sucesso-container[_ngcontent-%COMP%]   .alerta-validade-card[_ngcontent-%COMP%]   .card-title[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px !important;\n  width: 18px !important;\n  height: 18px !important;\n}\n.modal-sucesso-container[_ngcontent-%COMP%]   .alerta-validade-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0 !important;\n  font-size: 12.5px !important;\n  color: #e2e8f0 !important;\n  line-height: 1.4 !important;\n}\n.modal-sucesso-container[_ngcontent-%COMP%]   .orientacao-box[_ngcontent-%COMP%] {\n  display: flex !important;\n  align-items: flex-start !important;\n  gap: 12px !important;\n  background: #0b1a10 !important;\n  border-radius: 8px !important;\n  padding: 14px !important;\n  border: 1px solid #183321 !important;\n}\n.modal-sucesso-container[_ngcontent-%COMP%]   .orientacao-box[_ngcontent-%COMP%]   .icon-info[_ngcontent-%COMP%] {\n  color: #60a5fa !important;\n  font-size: 24px !important;\n  width: 24px !important;\n  height: 24px !important;\n}\n.modal-sucesso-container[_ngcontent-%COMP%]   .orientacao-box[_ngcontent-%COMP%]   .orientacao-text[_ngcontent-%COMP%] {\n  display: flex !important;\n  flex-direction: column !important;\n  gap: 4px !important;\n  font-size: 12.5px !important;\n}\n.modal-sucesso-container[_ngcontent-%COMP%]   .orientacao-box[_ngcontent-%COMP%]   .orientacao-text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #ffffff !important;\n}\n.modal-sucesso-container[_ngcontent-%COMP%]   .orientacao-box[_ngcontent-%COMP%]   .orientacao-text[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #94a3b8 !important;\n}\n.modal-sucesso-container[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%] {\n  display: flex !important;\n  justify-content: flex-end !important;\n  gap: 12px !important;\n  margin-top: 24px !important;\n}\n.modal-sucesso-container[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  font-weight: 700 !important;\n  border-radius: 6px !important;\n}\n/*# sourceMappingURL=modal-sucesso-multa.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ModalSucessoMultaComponent, [{
    type: Component,
    args: [{ selector: "app-modal-sucesso-multa", standalone: true, imports: [
      MatIconModule,
      MatButtonModule,
      MatDialogModule
    ], template: '<div class="modal-sucesso-container">\r\n  <div class="modal-header">\r\n    <div class="header-badge">\r\n      <mat-icon class="icon-success">check_circle</mat-icon>\r\n      <h2>Multa Apurada e Lan\xE7ada com Sucesso!</h2>\r\n    </div>\r\n  </div>\r\n\r\n  <div class="modal-body">\r\n    <p class="sucesso-desc">\r\n      A infra\xE7\xE3o ambiental foi apurada com base na Lei n\xBA 9.605/1998 e Resolu\xE7\xE3o CMN n\xBA 5.268/2025, e o registro financeiro foi criado para processamento de pagamento.\r\n    </p>\r\n\r\n    <div class="alerta-validade-card">\r\n      <div class="card-title">\r\n        <mat-icon>timer</mat-icon>\r\n        <span>Validade da Apura\xE7\xE3o: 15 Dias</span>\r\n      </div>\r\n      <p>\r\n        Esta apura\xE7\xE3o possui validade de <strong>15 dias</strong>. Ap\xF3s este per\xEDodo, caso o pagamento n\xE3o tenha sido emitido, a apura\xE7\xE3o expirar\xE1 e precisar\xE1 ser reprocessada.\r\n      </p>\r\n    </div>\r\n\r\n    <div class="orientacao-box">\r\n      <mat-icon class="icon-info">account_balance_wallet</mat-icon>\r\n      <div class="orientacao-text">\r\n        <strong>O que fazer agora?</strong>\r\n        <span>Acesse o menu <strong>Financeiro</strong> no painel principal para visualizar a fatura e efetuar a emiss\xE3o do boleto ou PIX.</span>\r\n      </div>\r\n    </div>\r\n  </div>\r\n\r\n  <div class="modal-footer">\r\n    <button mat-button (click)="fechar()">Permanecer Aqui</button>\r\n    <button mat-flat-button color="primary" (click)="irParaFinanceiro()">\r\n      <mat-icon>payments</mat-icon>\r\n      <span>Ir para o Menu Financeiro</span>\r\n    </button>\r\n  </div>\r\n</div>\r\n', styles: ["/* src/app/pages/propriedades/modal/sucesso-multa/modal-sucesso-multa.component.scss */\n.modal-sucesso-container {\n  background: #112217 !important;\n  color: #f1f5f9 !important;\n  padding: 24px !important;\n  border-radius: 12px !important;\n  max-width: 520px !important;\n}\n.modal-sucesso-container .header-badge {\n  display: flex !important;\n  align-items: center !important;\n  gap: 12px !important;\n}\n.modal-sucesso-container .header-badge .icon-success {\n  color: #4ade80 !important;\n  font-size: 32px !important;\n  width: 32px !important;\n  height: 32px !important;\n}\n.modal-sucesso-container .header-badge h2 {\n  font-size: 18px !important;\n  font-weight: 800 !important;\n  margin: 0 !important;\n  color: #ffffff !important;\n}\n.modal-sucesso-container .sucesso-desc {\n  font-size: 13.5px !important;\n  color: #cbd5e1 !important;\n  line-height: 1.5 !important;\n  margin: 16px 0 !important;\n}\n.modal-sucesso-container .alerta-validade-card {\n  background: #1e3827 !important;\n  border: 1px solid #2e543b !important;\n  border-left: 4px solid #f59e0b !important;\n  border-radius: 8px !important;\n  padding: 14px !important;\n  margin-bottom: 16px !important;\n}\n.modal-sucesso-container .alerta-validade-card .card-title {\n  display: flex !important;\n  align-items: center !important;\n  gap: 6px !important;\n  color: #fcd34d !important;\n  font-weight: 700 !important;\n  font-size: 13px !important;\n  margin-bottom: 6px !important;\n}\n.modal-sucesso-container .alerta-validade-card .card-title mat-icon {\n  font-size: 18px !important;\n  width: 18px !important;\n  height: 18px !important;\n}\n.modal-sucesso-container .alerta-validade-card p {\n  margin: 0 !important;\n  font-size: 12.5px !important;\n  color: #e2e8f0 !important;\n  line-height: 1.4 !important;\n}\n.modal-sucesso-container .orientacao-box {\n  display: flex !important;\n  align-items: flex-start !important;\n  gap: 12px !important;\n  background: #0b1a10 !important;\n  border-radius: 8px !important;\n  padding: 14px !important;\n  border: 1px solid #183321 !important;\n}\n.modal-sucesso-container .orientacao-box .icon-info {\n  color: #60a5fa !important;\n  font-size: 24px !important;\n  width: 24px !important;\n  height: 24px !important;\n}\n.modal-sucesso-container .orientacao-box .orientacao-text {\n  display: flex !important;\n  flex-direction: column !important;\n  gap: 4px !important;\n  font-size: 12.5px !important;\n}\n.modal-sucesso-container .orientacao-box .orientacao-text strong {\n  color: #ffffff !important;\n}\n.modal-sucesso-container .orientacao-box .orientacao-text span {\n  color: #94a3b8 !important;\n}\n.modal-sucesso-container .modal-footer {\n  display: flex !important;\n  justify-content: flex-end !important;\n  gap: 12px !important;\n  margin-top: 24px !important;\n}\n.modal-sucesso-container .modal-footer button {\n  font-weight: 700 !important;\n  border-radius: 6px !important;\n}\n/*# sourceMappingURL=modal-sucesso-multa.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ModalSucessoMultaComponent, { className: "ModalSucessoMultaComponent", filePath: "src/app/pages/propriedades/modal/sucesso-multa/modal-sucesso-multa.component.ts", lineNumber: 18 });
})();

// src/app/pages/propriedades/modal/modal-verificar/modal-verificar-multa.component.ts
var _c0 = (a0) => [a0, "BRL", "symbol", "1.2-2", "pt-BR"];
var _forTrack02 = ($index, $item) => $item.id_deteccao;
function ModalVerificarMultaComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275element(1, "mat-spinner", 8);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Calculando dosimetria e infra\xE7\xF5es autu\xE1veis...");
    \u0275\u0275elementEnd()();
  }
}
function ModalVerificarMultaComponent_Conditional_11_Conditional_28_For_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td")(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "td")(5, "span", 24);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "td", 23);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td", 23);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "currency");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td", 25);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "currency");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r1.nome_alerta);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r1.tipo_conflito || "N/A");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", item_r1.area_ha, " ha");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind4(11, 5, item_r1.valor_base_ha, "BRL", "symbol", "1.2-2"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind4(14, 10, item_r1.valor_estimado, "BRL", "symbol", "1.2-2"));
  }
}
function ModalVerificarMultaComponent_Conditional_11_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14)(1, "div", 15)(2, "span", 16);
    \u0275\u0275text(3, "Im\xF3vel Rural:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 15)(7, "span", 16);
    \u0275\u0275text(8, "Infra\xE7\xF5es Autu\xE1veis:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 17);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 18)(12, "span", 16);
    \u0275\u0275text(13, "Valor Total Estimado:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "strong", 19);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "currency");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "h4", 20);
    \u0275\u0275text(18, "Detalhamento das Infra\xE7\xF5es Identificadas");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 21)(20, "table", 22)(21, "thead")(22, "tr")(23, "th");
    \u0275\u0275text(24, "Alerta");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "th");
    \u0275\u0275text(26, "Conflito");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "th", 23);
    \u0275\u0275text(28, "\xC1rea (ha)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "th", 23);
    \u0275\u0275text(30, "Base / ha");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "th", 23);
    \u0275\u0275text(32, "Valor Estimado");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(33, "tbody");
    \u0275\u0275repeaterCreate(34, ModalVerificarMultaComponent_Conditional_11_Conditional_28_For_35_Template, 15, 15, "tr", null, _forTrack02);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const sim_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(sim_r2.nome_propriedade);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", sim_r2.total_deteccoes, " alerta(s)");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBindV(16, 3, \u0275\u0275pureFunction1(9, _c0, sim_r2.valor_total_estimado)));
    \u0275\u0275advance(19);
    \u0275\u0275repeater(sim_r2.detalhamento_multas);
  }
}
function ModalVerificarMultaComponent_Conditional_11_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13)(1, "mat-icon", 26);
    \u0275\u0275text(2, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4, "Nenhuma Infra\xE7\xE3o Autu\xE1vel Identificada");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "Esta propriedade est\xE1 em conformidade. N\xE3o foram detectadas infra\xE7\xF5es ativas posteriores ao marco temporal de 22/07/2008.");
    \u0275\u0275elementEnd()();
  }
}
function ModalVerificarMultaComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9)(1, "div", 10)(2, "mat-icon");
    \u0275\u0275text(3, "gavel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5, "Fundamenta\xE7\xE3o Legal e Diretrizes de C\xE1lculo");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "p", 11);
    \u0275\u0275text(7, " A apura\xE7\xE3o do valor estimado considera estritamente ");
    \u0275\u0275elementStart(8, "strong");
    \u0275\u0275text(9, "alertas de infra\xE7\xF5es n\xE3o autorizadas");
    \u0275\u0275elementEnd();
    \u0275\u0275text(10, " (desmatamentos recentes, queimadas e embargos), alinhando o valor base \xE0 dosimetria administrativa e \xE0s exig\xEAncias de conformidade do cr\xE9dito rural. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "ul", 12)(12, "li")(13, "strong");
    \u0275\u0275text(14, "Lei n\xBA 9.605/1998 & Decreto n\xBA 6.514/2008:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(15, " Define os tipos infracionais e os par\xE2metros operacionais para a grada\xE7\xE3o das multas administrativas ambientais. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "li")(17, "strong");
    \u0275\u0275text(18, "Resolu\xE7\xE3o CMN n\xBA 5.268/2025:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(19, " Regulamenta as veda\xE7\xF5es socioambientais no Cr\xE9dito Rural e os crit\xE9rios de apura\xE7\xE3o de inconsist\xEAncias ambientais. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "li")(21, "strong");
    \u0275\u0275text(22, "Portaria SDI/MAPA n\xBA 739/2025:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(23, " Baliza o cruzamento geogr\xE1fico do CAR/ZARC com registros de eventos adversos e alertas de corte raso n\xE3o autorizado. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "li")(25, "strong");
    \u0275\u0275text(26, "Marco Temporal de 22/07/2008:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(27, " Exclui do c\xE1lculo de multas ativas a vegeta\xE7\xE3o nativa preservada, \xE1reas cadastrais do CAR e supress\xF5es hist\xF3ricas consolidadas e pass\xEDveis de regulariza\xE7\xE3o pelo PRA (C\xF3digo Florestal). ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(28, ModalVerificarMultaComponent_Conditional_11_Conditional_28_Template, 36, 11)(29, ModalVerificarMultaComponent_Conditional_11_Conditional_29_Template, 7, 0, "div", 13);
  }
  if (rf & 2) {
    \u0275\u0275advance(28);
    \u0275\u0275conditional(ctx.total_deteccoes > 0 ? 28 : 29);
  }
}
function ModalVerificarMultaComponent_Conditional_15_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 27);
    \u0275\u0275element(1, "mat-spinner", 29);
    \u0275\u0275elementEnd();
  }
}
function ModalVerificarMultaComponent_Conditional_15_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 30);
    \u0275\u0275listener("click", function ModalVerificarMultaComponent_Conditional_15_Conditional_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.gerarMulta());
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "receipt");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Lan\xE7ar e Gerar Multa");
    \u0275\u0275elementEnd()();
  }
}
function ModalVerificarMultaComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, ModalVerificarMultaComponent_Conditional_15_Conditional_0_Template, 2, 0, "button", 27)(1, ModalVerificarMultaComponent_Conditional_15_Conditional_1_Template, 5, 0, "button", 28);
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r3.processandoGeracao() ? 0 : 1);
  }
}
var ModalVerificarMultaComponent = class _ModalVerificarMultaComponent {
  dialogRef = inject(MatDialogRef);
  financeiroService = inject(FinanceiroService);
  data = inject(MAT_DIALOG_DATA);
  carregando = signal(true, ...ngDevMode ? [{ debugName: "carregando" }] : []);
  processandoGeracao = signal(false, ...ngDevMode ? [{ debugName: "processandoGeracao" }] : []);
  dadosSimulacao = signal(null, ...ngDevMode ? [{ debugName: "dadosSimulacao" }] : []);
  dialog = inject(MatDialog);
  alertService = inject(AlertService);
  ngOnInit() {
    this.carregarSimulacao();
  }
  carregarSimulacao() {
    this.carregando.set(true);
    this.financeiroService.simularMultasPropriedade(this.data.idPropriedade).subscribe({
      next: (res) => {
        this.dadosSimulacao.set(res);
        this.carregando.set(false);
      },
      error: (err) => {
        console.error("Erro ao consultar pr\xE9via da multa:", err);
        this.carregando.set(false);
      }
    });
  }
  gerarMulta() {
    if (!this.data.idProdutor)
      return;
    this.processandoGeracao.set(true);
    this.financeiroService.processarMultasPropriedade(this.data.idPropriedade, this.data.idProdutor).subscribe({
      next: () => {
        this.processandoGeracao.set(false);
        this.dialogRef.close();
        this.dialog.open(ModalSucessoMultaComponent, {
          width: "520px",
          disableClose: true,
          panelClass: "custom-modal-dark"
        });
      },
      error: (err) => {
        console.error("Erro ao consultar multa:", err);
        this.alertService.error(err.error.detail);
        this.processandoGeracao.set(false);
      }
    });
  }
  fechar() {
    this.dialogRef.close(false);
  }
  static \u0275fac = function ModalVerificarMultaComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ModalVerificarMultaComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ModalVerificarMultaComponent, selectors: [["app-modal-verificar-multa"]], decls: 16, vars: 2, consts: [[1, "modal-multa-container"], [1, "modal-header"], [1, "icon-warning"], ["mat-icon-button", "", 3, "click"], [1, "modal-body"], [1, "loading-state"], [1, "modal-footer"], ["mat-button", "", 3, "click"], ["diameter", "40"], [1, "legal-info-card"], [1, "legal-title"], [1, "legal-desc"], [1, "legal-bullets"], [1, "empty-state"], [1, "summary-box"], [1, "info-item"], [1, "lbl"], [1, "badge-alert"], [1, "info-item", "total-highlight"], [1, "val"], [1, "table-title"], [1, "table-wrapper"], [1, "infracoes-table"], [1, "text-right"], [1, "tag-conflito"], [1, "text-right", "font-bold", "text-danger"], [1, "icon-ok"], ["mat-flat-button", "", "color", "warn", "disabled", ""], ["mat-flat-button", "", "color", "warn"], ["diameter", "20"], ["mat-flat-button", "", "color", "warn", 3, "click"]], template: function ModalVerificarMultaComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h2")(3, "mat-icon", 2);
      \u0275\u0275text(4, "gavel");
      \u0275\u0275elementEnd();
      \u0275\u0275text(5, " Pr\xE9via e Apura\xE7\xE3o de Multa Ambiental ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "button", 3);
      \u0275\u0275listener("click", function ModalVerificarMultaComponent_Template_button_click_6_listener() {
        return ctx.fechar();
      });
      \u0275\u0275elementStart(7, "mat-icon");
      \u0275\u0275text(8, "close");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(9, "div", 4);
      \u0275\u0275conditionalCreate(10, ModalVerificarMultaComponent_Conditional_10_Template, 4, 0, "div", 5)(11, ModalVerificarMultaComponent_Conditional_11_Template, 30, 1);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "div", 6)(13, "button", 7);
      \u0275\u0275listener("click", function ModalVerificarMultaComponent_Template_button_click_13_listener() {
        return ctx.fechar();
      });
      \u0275\u0275text(14, "Cancelar");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(15, ModalVerificarMultaComponent_Conditional_15_Template, 2, 1);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      let tmp_0_0;
      \u0275\u0275advance(10);
      \u0275\u0275conditional(ctx.carregando() ? 10 : (tmp_0_0 = ctx.dadosSimulacao()) ? 11 : -1, tmp_0_0);
      \u0275\u0275advance(5);
      \u0275\u0275conditional(ctx.dadosSimulacao() && ctx.dadosSimulacao().total_deteccoes > 0 ? 15 : -1);
    }
  }, dependencies: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatButton,
    MatIconButton,
    MatIconModule,
    MatIcon,
    MatProgressSpinnerModule,
    MatProgressSpinner,
    CurrencyPipe
  ], styles: ['@charset "UTF-8";\n\n\n\n[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n}\n.modal-multa-container[_ngcontent-%COMP%] {\n  background-color: #0b1a10 !important;\n  color: #f8fafc !important;\n  padding: 24px !important;\n  border-radius: 12px !important;\n  display: flex !important;\n  flex-direction: column !important;\n  max-height: 85vh !important;\n  box-sizing: border-box !important;\n}\n.modal-header[_ngcontent-%COMP%] {\n  display: flex !important;\n  justify-content: space-between !important;\n  align-items: center !important;\n  padding-bottom: 16px !important;\n  border-bottom: 1px solid #1e3827 !important;\n  margin-bottom: 20px !important;\n}\n.modal-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 18px !important;\n  font-weight: 800 !important;\n  color: #ffffff !important;\n  margin: 0 !important;\n  display: flex !important;\n  align-items: center !important;\n  gap: 10px !important;\n}\n.modal-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]   .icon-warning[_ngcontent-%COMP%] {\n  color: #f59e0b !important;\n  font-size: 24px !important;\n  width: 24px !important;\n  height: 24px !important;\n}\n.modal-header[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  color: #94a3b8 !important;\n}\n.modal-header[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover {\n  color: #ffffff !important;\n}\n.modal-body[_ngcontent-%COMP%] {\n  overflow-y: auto !important;\n  overflow-x: hidden !important;\n  padding-right: 6px !important;\n  flex: 1 !important;\n}\n.modal-body[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 6px;\n}\n.modal-body[_ngcontent-%COMP%]::-webkit-scrollbar-track {\n  background: #08120b;\n  border-radius: 4px;\n}\n.modal-body[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: #1e3827;\n  border-radius: 4px;\n}\n.modal-body[_ngcontent-%COMP%]::-webkit-scrollbar-thumb:hover {\n  background: #2e543b;\n}\n.summary-box[_ngcontent-%COMP%] {\n  background-color: #112217 !important;\n  border: 1px solid #1e3827 !important;\n  border-radius: 10px !important;\n  padding: 16px !important;\n  margin-bottom: 20px !important;\n  display: grid !important;\n  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)) !important;\n  gap: 16px !important;\n}\n.summary-box[_ngcontent-%COMP%]   .info-item[_ngcontent-%COMP%] {\n  display: flex !important;\n  flex-direction: column !important;\n  gap: 4px !important;\n}\n.summary-box[_ngcontent-%COMP%]   .info-item[_ngcontent-%COMP%]   .lbl[_ngcontent-%COMP%] {\n  font-size: 11px !important;\n  font-weight: 700 !important;\n  color: #94a3b8 !important;\n  text-transform: uppercase !important;\n  letter-spacing: 0.05em !important;\n}\n.summary-box[_ngcontent-%COMP%]   .info-item[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 14px !important;\n  color: #f1f5f9 !important;\n}\n.summary-box[_ngcontent-%COMP%]   .info-item[_ngcontent-%COMP%]   .badge-alert[_ngcontent-%COMP%] {\n  background-color: rgba(245, 158, 11, 0.15) !important;\n  color: #fbbf24 !important;\n  border: 1px solid rgba(245, 158, 11, 0.3) !important;\n  padding: 3px 8px !important;\n  border-radius: 6px !important;\n  font-size: 12px !important;\n  font-weight: 700 !important;\n  width: fit-content !important;\n}\n.summary-box[_ngcontent-%COMP%]   .info-item.total-highlight[_ngcontent-%COMP%]   .val[_ngcontent-%COMP%] {\n  font-size: 18px !important;\n  font-weight: 900 !important;\n  color: #f43f5e !important;\n  font-family: "JetBrains Mono", monospace !important;\n}\n.table-title[_ngcontent-%COMP%] {\n  font-size: 13px !important;\n  font-weight: 800 !important;\n  color: #86efac !important;\n  text-transform: uppercase !important;\n  letter-spacing: 0.05em !important;\n  margin: 0 0 12px 0 !important;\n}\n.table-wrapper[_ngcontent-%COMP%] {\n  width: 100% !important;\n  overflow-x: auto !important;\n  border: 1px solid #1e3827 !important;\n  border-radius: 8px !important;\n}\n.infracoes-table[_ngcontent-%COMP%] {\n  width: 100% !important;\n  border-collapse: collapse !important;\n  text-align: left !important;\n  font-size: 13px !important;\n}\n.infracoes-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%] {\n  background-color: #142a1d !important;\n}\n.infracoes-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  padding: 10px 14px !important;\n  color: #94a3b8 !important;\n  font-size: 11px !important;\n  font-weight: 700 !important;\n  text-transform: uppercase !important;\n  letter-spacing: 0.04em !important;\n  border-bottom: 1px solid #1e3827 !important;\n  white-space: nowrap !important;\n}\n.infracoes-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  border-bottom: 1px solid #162e20 !important;\n  transition: background 0.2s ease !important;\n}\n.infracoes-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover {\n  background-color: rgba(255, 255, 255, 0.02) !important;\n}\n.infracoes-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child {\n  border-bottom: none !important;\n}\n.infracoes-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 12px 14px !important;\n  color: #e2e8f0 !important;\n  vertical-align: middle !important;\n  white-space: nowrap !important;\n}\n.infracoes-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #ffffff !important;\n}\n.infracoes-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .tag-conflito[_ngcontent-%COMP%] {\n  background-color: #1a3324 !important;\n  color: #cbd5e1 !important;\n  padding: 3px 8px !important;\n  border-radius: 4px !important;\n  font-size: 11px !important;\n  font-weight: 600 !important;\n}\n.infracoes-table[_ngcontent-%COMP%]   .text-right[_ngcontent-%COMP%] {\n  text-align: right !important;\n}\n.infracoes-table[_ngcontent-%COMP%]   .font-bold[_ngcontent-%COMP%] {\n  font-weight: 800 !important;\n}\n.infracoes-table[_ngcontent-%COMP%]   .text-danger[_ngcontent-%COMP%] {\n  color: #f87171 !important;\n  font-family: "JetBrains Mono", monospace !important;\n}\n.modal-footer[_ngcontent-%COMP%] {\n  display: flex !important;\n  justify-content: flex-end !important;\n  align-items: center !important;\n  gap: 12px !important;\n  padding-top: 16px !important;\n  margin-top: 16px !important;\n  border-top: 1px solid #1e3827 !important;\n}\n.modal-footer[_ngcontent-%COMP%]   button[mat-button][_ngcontent-%COMP%] {\n  color: #94a3b8 !important;\n}\n.modal-footer[_ngcontent-%COMP%]   button[mat-button][_ngcontent-%COMP%]:hover {\n  color: #ffffff !important;\n}\n.modal-footer[_ngcontent-%COMP%]   button[mat-flat-button][_ngcontent-%COMP%] {\n  background-color: #dc2626 !important;\n  color: #ffffff !important;\n  font-weight: 700 !important;\n  padding: 0 20px !important;\n  height: 40px !important;\n}\n.modal-footer[_ngcontent-%COMP%]   button[mat-flat-button][_ngcontent-%COMP%]:hover {\n  background-color: #b91c1c !important;\n}\n.modal-footer[_ngcontent-%COMP%]   button[mat-flat-button][_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  margin-right: 6px !important;\n}\n.loading-state[_ngcontent-%COMP%], \n.empty-state[_ngcontent-%COMP%] {\n  display: flex !important;\n  flex-direction: column !important;\n  align-items: center !important;\n  justify-content: center !important;\n  padding: 40px 20px !important;\n  text-align: center !important;\n  gap: 12px !important;\n  color: #94a3b8 !important;\n}\n.empty-state[_ngcontent-%COMP%]   .icon-ok[_ngcontent-%COMP%] {\n  font-size: 48px !important;\n  width: 48px !important;\n  height: 48px !important;\n  color: #4ade80 !important;\n}\n.empty-state[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  color: #ffffff !important;\n  margin: 0 !important;\n  font-weight: 800 !important;\n}\n.legal-info-card[_ngcontent-%COMP%] {\n  background-color: #112217 !important;\n  border: 1px solid #1e3827 !important;\n  border-left: 4px solid #3b82f6 !important;\n  border-radius: 8px !important;\n  padding: 16px !important;\n  margin-bottom: 20px !important;\n}\n.legal-info-card[_ngcontent-%COMP%]   .legal-title[_ngcontent-%COMP%] {\n  display: flex !important;\n  align-items: center !important;\n  gap: 8px !important;\n  color: #60a5fa !important;\n  font-size: 13px !important;\n  font-weight: 800 !important;\n  text-transform: uppercase !important;\n  letter-spacing: 0.04em !important;\n  margin-bottom: 8px !important;\n}\n.legal-info-card[_ngcontent-%COMP%]   .legal-title[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px !important;\n  width: 18px !important;\n  height: 18px !important;\n}\n.legal-info-card[_ngcontent-%COMP%]   .legal-desc[_ngcontent-%COMP%] {\n  font-size: 12.5px !important;\n  color: #cbd5e1 !important;\n  line-height: 1.5 !important;\n  margin: 0 0 12px 0 !important;\n}\n.legal-info-card[_ngcontent-%COMP%]   .legal-desc[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #ffffff !important;\n}\n.legal-info-card[_ngcontent-%COMP%]   .legal-bullets[_ngcontent-%COMP%] {\n  margin: 0 !important;\n  padding-left: 18px !important;\n  display: flex !important;\n  flex-direction: column !important;\n  gap: 6px !important;\n}\n.legal-info-card[_ngcontent-%COMP%]   .legal-bullets[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  font-size: 11.5px !important;\n  color: #94a3b8 !important;\n  line-height: 1.4 !important;\n}\n.legal-info-card[_ngcontent-%COMP%]   .legal-bullets[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #e2e8f0 !important;\n}\n/*# sourceMappingURL=modal-verificar-multa.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ModalVerificarMultaComponent, [{
    type: Component,
    args: [{ selector: "app-modal-verificar-multa", standalone: true, imports: [
      CommonModule,
      CurrencyPipe,
      MatDialogModule,
      MatButtonModule,
      MatIconModule,
      MatProgressSpinnerModule
    ], template: `<div class="modal-multa-container">\r
  <div class="modal-header">\r
    <h2>\r
      <mat-icon class="icon-warning">gavel</mat-icon>\r
      Pr\xE9via e Apura\xE7\xE3o de Multa Ambiental\r
    </h2>\r
    <button mat-icon-button (click)="fechar()"><mat-icon>close</mat-icon></button>\r
  </div>\r
\r
  <div class="modal-body">\r
    @if (carregando()) {\r
      <div class="loading-state">\r
        <mat-spinner diameter="40"></mat-spinner>\r
        <span>Calculando dosimetria e infra\xE7\xF5es autu\xE1veis...</span>\r
      </div>\r
    } @else if (dadosSimulacao(); as sim) {\r
\r
      <!-- \u{1F7E2} CARD DE EXPLICA\xC7\xC3O DA BASE LEGAL E METODOLOGIA -->\r
      <div class="legal-info-card">\r
        <div class="legal-title">\r
          <mat-icon>gavel</mat-icon>\r
          <span>Fundamenta\xE7\xE3o Legal e Diretrizes de C\xE1lculo</span>\r
        </div>\r
        <p class="legal-desc">\r
          A apura\xE7\xE3o do valor estimado considera estritamente <strong>alertas de infra\xE7\xF5es n\xE3o autorizadas</strong> (desmatamentos recentes, queimadas e embargos), alinhando o valor base \xE0 dosimetria administrativa e \xE0s exig\xEAncias de conformidade do cr\xE9dito rural.\r
        </p>\r
\r
        <ul class="legal-bullets">\r
          <li>\r
            <strong>Lei n\xBA 9.605/1998 & Decreto n\xBA 6.514/2008:</strong> Define os tipos infracionais e os par\xE2metros operacionais para a grada\xE7\xE3o das multas administrativas ambientais.\r
          </li>\r
          <li>\r
            <strong>Resolu\xE7\xE3o CMN n\xBA 5.268/2025:</strong> Regulamenta as veda\xE7\xF5es socioambientais no Cr\xE9dito Rural e os crit\xE9rios de apura\xE7\xE3o de inconsist\xEAncias ambientais.\r
          </li>\r
          <li>\r
            <strong>Portaria SDI/MAPA n\xBA 739/2025:</strong> Baliza o cruzamento geogr\xE1fico do CAR/ZARC com registros de eventos adversos e alertas de corte raso n\xE3o autorizado.\r
          </li>\r
          <li>\r
            <strong>Marco Temporal de 22/07/2008:</strong> Exclui do c\xE1lculo de multas ativas a vegeta\xE7\xE3o nativa preservada, \xE1reas cadastrais do CAR e supress\xF5es hist\xF3ricas consolidadas e pass\xEDveis de regulariza\xE7\xE3o pelo PRA (C\xF3digo Florestal).\r
          </li>\r
        </ul>\r
      </div>\r
\r
      @if (sim.total_deteccoes > 0) {\r
        <div class="summary-box">\r
          <div class="info-item">\r
            <span class="lbl">Im\xF3vel Rural:</span>\r
            <strong>{{ sim.nome_propriedade }}</strong>\r
          </div>\r
          <div class="info-item">\r
            <span class="lbl">Infra\xE7\xF5es Autu\xE1veis:</span>\r
            <span class="badge-alert">{{ sim.total_deteccoes }} alerta(s)</span>\r
          </div>\r
          <div class="info-item total-highlight">\r
            <span class="lbl">Valor Total Estimado:</span>\r
            <strong class="val">{{ sim.valor_total_estimado | currency:'BRL':'symbol':'1.2-2':'pt-BR' }}</strong>\r
          </div>\r
        </div>\r
\r
        <h4 class="table-title">Detalhamento das Infra\xE7\xF5es Identificadas</h4>\r
        <div class="table-wrapper">\r
          <table class="infracoes-table">\r
            <thead>\r
            <tr>\r
              <th>Alerta</th>\r
              <th>Conflito</th>\r
              <th class="text-right">\xC1rea (ha)</th>\r
              <th class="text-right">Base / ha</th>\r
              <th class="text-right">Valor Estimado</th>\r
            </tr>\r
            </thead>\r
            <tbody>\r
              @for (item of sim.detalhamento_multas; track item.id_deteccao) {\r
                <tr>\r
                  <td><strong>{{ item.nome_alerta }}</strong></td>\r
                  <td><span class="tag-conflito">{{ item.tipo_conflito || 'N/A' }}</span></td>\r
                  <td class="text-right">{{ item.area_ha }} ha</td>\r
                  <td class="text-right">{{ item.valor_base_ha | currency:'BRL':'symbol':'1.2-2' }}</td>\r
                  <td class="text-right font-bold text-danger">{{ item.valor_estimado | currency:'BRL':'symbol':'1.2-2' }}</td>\r
                </tr>\r
              }\r
            </tbody>\r
          </table>\r
        </div>\r
      } @else {\r
        <div class="empty-state">\r
          <mat-icon class="icon-ok">check_circle</mat-icon>\r
          <h3>Nenhuma Infra\xE7\xE3o Autu\xE1vel Identificada</h3>\r
          <p>Esta propriedade est\xE1 em conformidade. N\xE3o foram detectadas infra\xE7\xF5es ativas posteriores ao marco temporal de 22/07/2008.</p>\r
        </div>\r
      }\r
    }\r
  </div>\r
\r
  <div class="modal-footer">\r
    <button mat-button (click)="fechar()">Cancelar</button>\r
    @if (dadosSimulacao() && dadosSimulacao()!.total_deteccoes > 0) {\r
      @if (processandoGeracao()) {\r
        <button mat-flat-button color="warn" disabled>\r
          <mat-spinner diameter="20"></mat-spinner>\r
        </button>\r
      } @else {\r
        <button mat-flat-button color="warn" (click)="gerarMulta()">\r
          <mat-icon>receipt</mat-icon>\r
          <span>Lan\xE7ar e Gerar Multa</span>\r
        </button>\r
      }\r
    }\r
  </div>\r
</div>\r
`, styles: ['@charset "UTF-8";\n\n/* src/app/pages/propriedades/modal/modal-verificar/modal-verificar-multa.component.scss */\n:host {\n  display: block;\n  width: 100%;\n}\n.modal-multa-container {\n  background-color: #0b1a10 !important;\n  color: #f8fafc !important;\n  padding: 24px !important;\n  border-radius: 12px !important;\n  display: flex !important;\n  flex-direction: column !important;\n  max-height: 85vh !important;\n  box-sizing: border-box !important;\n}\n.modal-header {\n  display: flex !important;\n  justify-content: space-between !important;\n  align-items: center !important;\n  padding-bottom: 16px !important;\n  border-bottom: 1px solid #1e3827 !important;\n  margin-bottom: 20px !important;\n}\n.modal-header h2 {\n  font-size: 18px !important;\n  font-weight: 800 !important;\n  color: #ffffff !important;\n  margin: 0 !important;\n  display: flex !important;\n  align-items: center !important;\n  gap: 10px !important;\n}\n.modal-header h2 .icon-warning {\n  color: #f59e0b !important;\n  font-size: 24px !important;\n  width: 24px !important;\n  height: 24px !important;\n}\n.modal-header button {\n  color: #94a3b8 !important;\n}\n.modal-header button:hover {\n  color: #ffffff !important;\n}\n.modal-body {\n  overflow-y: auto !important;\n  overflow-x: hidden !important;\n  padding-right: 6px !important;\n  flex: 1 !important;\n}\n.modal-body::-webkit-scrollbar {\n  width: 6px;\n}\n.modal-body::-webkit-scrollbar-track {\n  background: #08120b;\n  border-radius: 4px;\n}\n.modal-body::-webkit-scrollbar-thumb {\n  background: #1e3827;\n  border-radius: 4px;\n}\n.modal-body::-webkit-scrollbar-thumb:hover {\n  background: #2e543b;\n}\n.summary-box {\n  background-color: #112217 !important;\n  border: 1px solid #1e3827 !important;\n  border-radius: 10px !important;\n  padding: 16px !important;\n  margin-bottom: 20px !important;\n  display: grid !important;\n  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)) !important;\n  gap: 16px !important;\n}\n.summary-box .info-item {\n  display: flex !important;\n  flex-direction: column !important;\n  gap: 4px !important;\n}\n.summary-box .info-item .lbl {\n  font-size: 11px !important;\n  font-weight: 700 !important;\n  color: #94a3b8 !important;\n  text-transform: uppercase !important;\n  letter-spacing: 0.05em !important;\n}\n.summary-box .info-item strong {\n  font-size: 14px !important;\n  color: #f1f5f9 !important;\n}\n.summary-box .info-item .badge-alert {\n  background-color: rgba(245, 158, 11, 0.15) !important;\n  color: #fbbf24 !important;\n  border: 1px solid rgba(245, 158, 11, 0.3) !important;\n  padding: 3px 8px !important;\n  border-radius: 6px !important;\n  font-size: 12px !important;\n  font-weight: 700 !important;\n  width: fit-content !important;\n}\n.summary-box .info-item.total-highlight .val {\n  font-size: 18px !important;\n  font-weight: 900 !important;\n  color: #f43f5e !important;\n  font-family: "JetBrains Mono", monospace !important;\n}\n.table-title {\n  font-size: 13px !important;\n  font-weight: 800 !important;\n  color: #86efac !important;\n  text-transform: uppercase !important;\n  letter-spacing: 0.05em !important;\n  margin: 0 0 12px 0 !important;\n}\n.table-wrapper {\n  width: 100% !important;\n  overflow-x: auto !important;\n  border: 1px solid #1e3827 !important;\n  border-radius: 8px !important;\n}\n.infracoes-table {\n  width: 100% !important;\n  border-collapse: collapse !important;\n  text-align: left !important;\n  font-size: 13px !important;\n}\n.infracoes-table thead {\n  background-color: #142a1d !important;\n}\n.infracoes-table thead th {\n  padding: 10px 14px !important;\n  color: #94a3b8 !important;\n  font-size: 11px !important;\n  font-weight: 700 !important;\n  text-transform: uppercase !important;\n  letter-spacing: 0.04em !important;\n  border-bottom: 1px solid #1e3827 !important;\n  white-space: nowrap !important;\n}\n.infracoes-table tbody tr {\n  border-bottom: 1px solid #162e20 !important;\n  transition: background 0.2s ease !important;\n}\n.infracoes-table tbody tr:hover {\n  background-color: rgba(255, 255, 255, 0.02) !important;\n}\n.infracoes-table tbody tr:last-child {\n  border-bottom: none !important;\n}\n.infracoes-table tbody td {\n  padding: 12px 14px !important;\n  color: #e2e8f0 !important;\n  vertical-align: middle !important;\n  white-space: nowrap !important;\n}\n.infracoes-table tbody td strong {\n  color: #ffffff !important;\n}\n.infracoes-table tbody td .tag-conflito {\n  background-color: #1a3324 !important;\n  color: #cbd5e1 !important;\n  padding: 3px 8px !important;\n  border-radius: 4px !important;\n  font-size: 11px !important;\n  font-weight: 600 !important;\n}\n.infracoes-table .text-right {\n  text-align: right !important;\n}\n.infracoes-table .font-bold {\n  font-weight: 800 !important;\n}\n.infracoes-table .text-danger {\n  color: #f87171 !important;\n  font-family: "JetBrains Mono", monospace !important;\n}\n.modal-footer {\n  display: flex !important;\n  justify-content: flex-end !important;\n  align-items: center !important;\n  gap: 12px !important;\n  padding-top: 16px !important;\n  margin-top: 16px !important;\n  border-top: 1px solid #1e3827 !important;\n}\n.modal-footer button[mat-button] {\n  color: #94a3b8 !important;\n}\n.modal-footer button[mat-button]:hover {\n  color: #ffffff !important;\n}\n.modal-footer button[mat-flat-button] {\n  background-color: #dc2626 !important;\n  color: #ffffff !important;\n  font-weight: 700 !important;\n  padding: 0 20px !important;\n  height: 40px !important;\n}\n.modal-footer button[mat-flat-button]:hover {\n  background-color: #b91c1c !important;\n}\n.modal-footer button[mat-flat-button] mat-icon {\n  margin-right: 6px !important;\n}\n.loading-state,\n.empty-state {\n  display: flex !important;\n  flex-direction: column !important;\n  align-items: center !important;\n  justify-content: center !important;\n  padding: 40px 20px !important;\n  text-align: center !important;\n  gap: 12px !important;\n  color: #94a3b8 !important;\n}\n.empty-state .icon-ok {\n  font-size: 48px !important;\n  width: 48px !important;\n  height: 48px !important;\n  color: #4ade80 !important;\n}\n.empty-state h3 {\n  color: #ffffff !important;\n  margin: 0 !important;\n  font-weight: 800 !important;\n}\n.legal-info-card {\n  background-color: #112217 !important;\n  border: 1px solid #1e3827 !important;\n  border-left: 4px solid #3b82f6 !important;\n  border-radius: 8px !important;\n  padding: 16px !important;\n  margin-bottom: 20px !important;\n}\n.legal-info-card .legal-title {\n  display: flex !important;\n  align-items: center !important;\n  gap: 8px !important;\n  color: #60a5fa !important;\n  font-size: 13px !important;\n  font-weight: 800 !important;\n  text-transform: uppercase !important;\n  letter-spacing: 0.04em !important;\n  margin-bottom: 8px !important;\n}\n.legal-info-card .legal-title mat-icon {\n  font-size: 18px !important;\n  width: 18px !important;\n  height: 18px !important;\n}\n.legal-info-card .legal-desc {\n  font-size: 12.5px !important;\n  color: #cbd5e1 !important;\n  line-height: 1.5 !important;\n  margin: 0 0 12px 0 !important;\n}\n.legal-info-card .legal-desc strong {\n  color: #ffffff !important;\n}\n.legal-info-card .legal-bullets {\n  margin: 0 !important;\n  padding-left: 18px !important;\n  display: flex !important;\n  flex-direction: column !important;\n  gap: 6px !important;\n}\n.legal-info-card .legal-bullets li {\n  font-size: 11.5px !important;\n  color: #94a3b8 !important;\n  line-height: 1.4 !important;\n}\n.legal-info-card .legal-bullets li strong {\n  color: #e2e8f0 !important;\n}\n/*# sourceMappingURL=modal-verificar-multa.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ModalVerificarMultaComponent, { className: "ModalVerificarMultaComponent", filePath: "src/app/pages/propriedades/modal/modal-verificar/modal-verificar-multa.component.ts", lineNumber: 27 });
})();

// src/app/pages/propriedades/propriedade.component/propriedade.component.ts
function PropriedadeComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-listar-propriedade", 4);
    \u0275\u0275listener("novaPropriedadeClick", function PropriedadeComponent_Conditional_1_Template_app_listar_propriedade_novaPropriedadeClick_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.abrirCadastro());
    })("detalhesClick", function PropriedadeComponent_Conditional_1_Template_app_listar_propriedade_detalhesClick_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.verDetalhes($event));
    })("adicionarSocioClick", function PropriedadeComponent_Conditional_1_Template_app_listar_propriedade_adicionarSocioClick_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.abrirModalAdicionarSocio($event));
    })("verificarMultaClick", function PropriedadeComponent_Conditional_1_Template_app_listar_propriedade_verificarMultaClick_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.abrirModalVerificarMulta($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("propriedades", ctx_r1.listaPropriedades());
  }
}
function PropriedadeComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "button", 5);
    \u0275\u0275listener("click", function PropriedadeComponent_Conditional_2_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.voltarParaLista());
    });
    \u0275\u0275elementStart(2, "mat-icon");
    \u0275\u0275text(3, "arrow_back");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " Voltar para a lista ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "app-cadastrar-propriedade", 6);
    \u0275\u0275listener("cadastradoSucesso", function PropriedadeComponent_Conditional_2_Template_app_cadastrar_propriedade_cadastradoSucesso_5_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onCadastradoComSucesso());
    });
    \u0275\u0275elementEnd();
  }
}
function PropriedadeComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-detalhes-propriedade", 7);
    \u0275\u0275listener("voltarClick", function PropriedadeComponent_Conditional_3_Template_app_detalhes_propriedade_voltarClick_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.voltarParaLista());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("idPropriedade", ctx_r1.idPropriedadeSelecionada());
  }
}
function PropriedadeComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "button", 5);
    \u0275\u0275listener("click", function PropriedadeComponent_Conditional_4_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.voltarParaLista());
    });
    \u0275\u0275elementStart(2, "mat-icon");
    \u0275\u0275text(3, "arrow_back");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " Voltar para a lista ");
    \u0275\u0275elementEnd()();
  }
}
var PropriedadeComponent = class _PropriedadeComponent {
  viewModo = signal("LISTA", ...ngDevMode ? [{ debugName: "viewModo" }] : []);
  listaPropriedades = signal([], ...ngDevMode ? [{ debugName: "listaPropriedades" }] : []);
  idPropriedadeSelecionada = signal(null, ...ngDevMode ? [{ debugName: "idPropriedadeSelecionada" }] : []);
  produtor = computed(() => this.pessoaService.produtorAtual(), ...ngDevMode ? [{ debugName: "produtor" }] : []);
  pessoaService = inject(PessoaService);
  idProdutorLogado = this.pessoaService.idProdutorLogado;
  dialog = inject(MatDialog);
  propriedadeService = inject(PropriedadeService);
  ngOnInit() {
    this.carregarPropriedades();
  }
  /**
   * Consulta apenas as propriedades vinculadas estritamente ao idProdutor logado
   */
  carregarPropriedades() {
    const idProdutor = this.idProdutorLogado();
    if (idProdutor) {
      this.propriedadeService.listarPropriedadesProdutor(idProdutor).subscribe({
        next: (dados) => this.listaPropriedades.set(dados),
        error: (err) => console.error("Erro ao carregar propriedades do produtor:", err)
      });
    }
  }
  abrirCadastro() {
    this.viewModo.set("CADASTRO");
  }
  /**
   * Garante a validação de segurança antes de abrir os detalhes da propriedade
   */
  verDetalhes(prop) {
    if (!this.idProdutorLogado()) {
      console.warn("Acesso negado: Tentativa de visualiza\xE7\xE3o de propriedade de outro titular.");
      return;
    }
    this.idPropriedadeSelecionada.set(prop.id_propriedade);
    this.viewModo.set("DETALHES");
  }
  abrirModalAdicionarSocio(propriedade) {
    const dialogRef = this.dialog.open(ModalCadastrarSocioComponent, {
      width: "440px",
      data: {
        idPropriedade: propriedade.id_propriedade,
        codigoCar: propriedade.codigo_car,
        idProdutor: this.idProdutorLogado()
      }
    });
    dialogRef.afterClosed().subscribe((recarregar) => {
      if (recarregar) {
        this.carregarPropriedades();
      }
    });
  }
  voltarParaLista() {
    this.viewModo.set("LISTA");
    this.idPropriedadeSelecionada.set(null);
  }
  onCadastradoComSucesso() {
    this.carregarPropriedades();
    this.voltarParaLista();
  }
  abrirModalVerificarMulta(propriedade) {
    const dialogRef = this.dialog.open(ModalVerificarMultaComponent, {
      width: "680px",
      data: {
        idPropriedade: propriedade.id_propriedade,
        idProdutor: this.idProdutorLogado()
      }
    });
    dialogRef.afterClosed().subscribe((gerado) => {
      if (gerado) {
        this.carregarPropriedades();
      }
    });
  }
  static \u0275fac = function PropriedadeComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PropriedadeComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PropriedadeComponent, selectors: [["app-propriedade"]], decls: 5, vars: 4, consts: [[1, "propriedade-wrapper"], ["modo", "GERENCIAMENTO", 3, "propriedades"], [3, "idPropriedade"], [1, "nav-back"], ["modo", "GERENCIAMENTO", 3, "novaPropriedadeClick", "detalhesClick", "adicionarSocioClick", "verificarMultaClick", "propriedades"], ["mat-button", "", 3, "click"], [3, "cadastradoSucesso"], [3, "voltarClick", "idPropriedade"]], template: function PropriedadeComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275conditionalCreate(1, PropriedadeComponent_Conditional_1_Template, 1, 1, "app-listar-propriedade", 1);
      \u0275\u0275conditionalCreate(2, PropriedadeComponent_Conditional_2_Template, 6, 0);
      \u0275\u0275conditionalCreate(3, PropriedadeComponent_Conditional_3_Template, 1, 1, "app-detalhes-propriedade", 2);
      \u0275\u0275conditionalCreate(4, PropriedadeComponent_Conditional_4_Template, 5, 0, "div", 3);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.viewModo() === "LISTA" ? 1 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.viewModo() === "CADASTRO" ? 2 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.viewModo() === "DETALHES" && ctx.idPropriedadeSelecionada() ? 3 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.viewModo() === "EDICAO" ? 4 : -1);
    }
  }, dependencies: [
    CommonModule,
    MatButtonModule,
    MatButton,
    MatIconModule,
    MatIcon,
    ListarPropriedadeComponent,
    CadastrarPropriedadeComponent,
    DetalhesPropriedadeComponent
  ], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PropriedadeComponent, [{
    type: Component,
    args: [{ selector: "app-propriedade", standalone: true, imports: [
      CommonModule,
      MatButtonModule,
      MatIconModule,
      ListarPropriedadeComponent,
      CadastrarPropriedadeComponent,
      DetalhesPropriedadeComponent
    ], template: `<div class="propriedade-wrapper">\r
\r
  <!-- VIS\xC3O 1: LISTA (Modo Gerenciamento) -->\r
  @if (viewModo() === 'LISTA') {\r
    <app-listar-propriedade\r
      [propriedades]="listaPropriedades()"\r
      modo="GERENCIAMENTO"\r
      (novaPropriedadeClick)="abrirCadastro()"\r
      (detalhesClick)="verDetalhes($event)"\r
      (adicionarSocioClick)="abrirModalAdicionarSocio($event)"\r
      (verificarMultaClick)="abrirModalVerificarMulta($event)"\r
    ></app-listar-propriedade>\r
  }\r
\r
  <!-- VIS\xC3O 2: CADASTRO -->\r
  @if (viewModo() === 'CADASTRO') {\r
    <div class="nav-back">\r
      <button mat-button (click)="voltarParaLista()">\r
        <mat-icon>arrow_back</mat-icon> Voltar para a lista\r
      </button>\r
    </div>\r
    <app-cadastrar-propriedade (cadastradoSucesso)="onCadastradoComSucesso()"></app-cadastrar-propriedade>\r
  }\r
\r
  <!-- VIS\xC3O 3: DETALHES -->\r
  @if (viewModo() === 'DETALHES' && idPropriedadeSelecionada()) {\r
    <app-detalhes-propriedade\r
      [idPropriedade]="idPropriedadeSelecionada()!"\r
      (voltarClick)="voltarParaLista()"\r
    ></app-detalhes-propriedade>\r
  }\r
\r
  <!-- VIS\xC3O 4: EDI\xC7\xC3O -->\r
  @if (viewModo() === 'EDICAO') {\r
    <div class="nav-back">\r
      <button mat-button (click)="voltarParaLista()">\r
        <mat-icon>arrow_back</mat-icon> Voltar para a lista\r
      </button>\r
    </div>\r
    <!-- <app-editar-propriedade [propriedade]="propriedadeSelecionada()"></app-editar-propriedade> -->\r
  }\r
\r
</div>\r
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PropriedadeComponent, { className: "PropriedadeComponent", filePath: "src/app/pages/propriedades/propriedade.component/propriedade.component.ts", lineNumber: 38 });
})();

// src/app/routes/produtor.routes.ts
var PRODUTOR_ROUTES = [
  {
    path: "",
    canActivate: [authGuard],
    data: { roles: ["USER_PRODUTOR"] },
    children: [
      __spreadValues({
        path: "consulta-gleba",
        loadComponent: () => import("./chunk-UXDPMUXE.mjs").then((m) => m.ConsultaGlebaComponent)
      }, true ? { \u0275entryName: "src/app/pages/produtor/consulta-gleba/consulta-gleba.ts" } : {}),
      __spreadValues({
        path: "cadastro-gleba",
        loadComponent: () => import("./chunk-QITXKLUF.mjs").then((m) => m.CadastroGlebaComponent)
      }, true ? { \u0275entryName: "src/app/pages/produtor/cadastro-gleba/cadastro-gleba.component.ts" } : {}),
      __spreadValues({
        path: "cadastrar-contestacao/:idGleba",
        loadComponent: () => import("./chunk-HQK6HLB6.mjs").then((m) => m.CadastroContestacaoComponent)
      }, true ? { \u0275entryName: "src/app/pages/contestacoes/components/cadastro-contestacao/cadastro-contestacao.ts" } : {}),
      __spreadValues({
        path: "cadastro-contestacao-propriedade/:idPropriedade",
        loadComponent: () => import("./chunk-DSJEU6L2.mjs").then((m) => m.CadastroContestacaoPropriedadeComponent)
      }, true ? { \u0275entryName: "src/app/pages/contestacoes/components/cadastro-contestacao-propriedade/cadastro-contestacao-propriedade.component.ts" } : {}),
      __spreadValues({
        path: "acompanhamento-contestacao",
        loadComponent: () => import("./chunk-D4F73X7Q.mjs").then((m) => m.AcompanhamentoContestacaoComponent)
      }, true ? { \u0275entryName: "src/app/pages/contestacoes/components/acompanhamento-contestacao.component/acompanhamento-contestacao.component.ts" } : {}),
      __spreadValues({
        path: "consulta-analise-produtor",
        loadComponent: () => import("./chunk-X3UEB33X.mjs").then((m) => m.PainelAnaliseComponent)
      }, true ? { \u0275entryName: "src/app/pages/produtor/painel-analise.component/painel-analise.component.ts" } : {}),
      __spreadValues({
        path: "atestados-produtor",
        loadComponent: () => import("./chunk-GAQQYAHO.mjs").then((m) => m.RelatorioProdutorComponent)
      }, true ? { \u0275entryName: "src/app/pages/relatorios/produtor/relatorio-produtor.component/relatorio-produtor.component.ts" } : {}),
      __spreadValues({
        path: "relatorio-detalhe-car",
        loadComponent: () => import("./chunk-2CRG5PMA.mjs").then((m) => m.RelatorioDetalheCarComponent)
      }, true ? { \u0275entryName: "src/app/pages/relatorios/produtor/detalhe-car/relatorio-detalhe-car.component.ts" } : {}),
      __spreadValues({
        path: "glebas",
        loadComponent: () => import("./chunk-BNSLAW4P.mjs").then((m) => m.AppGlebasListComponent)
      }, true ? { \u0275entryName: "src/app/pages/monitoramento/analista/components/glebas-list/glebas-list.ts" } : {}),
      __spreadValues({
        path: "caderno-campo",
        loadComponent: () => import("./chunk-FMSAJWDV.mjs").then((m) => m.CadernoCampoPageComponent)
      }, true ? { \u0275entryName: "src/app/pages/caderno-campo/caderno-campo-page.component.ts" } : {}),
      __spreadValues({
        path: "verificacao-agricola",
        loadComponent: () => import("./chunk-RJAPS2ID.mjs").then((m) => m.VerificacaoAgricolaComponent)
      }, true ? { \u0275entryName: "src/app/pages/verificacao-agricola/verificacao-agricola.component/verificacao-agricola.component.ts" } : {}),
      __spreadValues({
        path: "contestacao-produtor",
        loadComponent: () => import("./chunk-ZCBQZOOS.mjs").then((m) => m.ContestacaoProdutorComponent)
      }, true ? { \u0275entryName: "src/app/pages/contestacoes/produtor/contestacaoes-produtor/contestacao-produtor.ts" } : {}),
      __spreadValues({
        path: "contestacao-propriedade",
        loadComponent: () => import("./chunk-KFDFEILM.mjs").then((m) => m.ContestacaoPropriedadeComponent),
        data: { origem: "contestacao" }
      }, true ? { \u0275entryName: "src/app/pages/contestacoes/produtor/contestacao-propriedade.component/contestacao-propriedade.component.ts" } : {}),
      __spreadValues({
        path: "multas-produtor",
        loadComponent: () => import("./chunk-WD3DVR7Y.mjs").then((m) => m.MultasProdutorComponent)
      }, true ? { \u0275entryName: "src/app/pages/financeiro/produtor/multas-produtor.component/multas-produtor.component.ts" } : {}),
      __spreadValues({
        path: "pagamento-podutor",
        loadComponent: () => import("./chunk-E3TES6YM.mjs").then((m) => m.PagamentoProdutorComponent)
      }, true ? { \u0275entryName: "src/app/pages/financeiro/produtor/pagamento-produtor.component/pagamento-produtor.component.ts" } : {}),
      {
        path: "propriedades",
        component: PropriedadeComponent,
        data: { origem: "propriedades" }
      }
    ]
  }
];
export {
  PRODUTOR_ROUTES
};
//# sourceMappingURL=chunk-J4X45VTW.mjs.map
