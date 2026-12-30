import './polyfills.server.mjs';
import {
  NgxMaskDirective,
  SnackbarService
} from "./chunk-WVIBK6PF.mjs";
import "./chunk-IZG2HCYA.mjs";
import "./chunk-TGW7WTGD.mjs";
import "./chunk-XSCOKWGM.mjs";
import "./chunk-OU43ACZS.mjs";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  NgControlStatus,
  NgControlStatusGroup,
  ReactiveFormsModule,
  ɵNgNoValidate
} from "./chunk-PJSQ3NJ2.mjs";
import "./chunk-52AIZPC2.mjs";
import {
  CommonModule,
  DecimalPipe,
  HttpClient,
  NgClass,
  NgForOf,
  NgIf,
  environment
} from "./chunk-3WEWMDMD.mjs";
import {
  ChangeDetectorRef,
  Component,
  Injectable,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinject,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-W6DPN5J2.mjs";
import "./chunk-ML5XS5HX.mjs";

// src/app/service/consulta-car.service.ts
var ConsultaCarService = class _ConsultaCarService {
  http;
  constructor(http) {
    this.http = http;
  }
  consultaCarNacional(codigoCar) {
    return this.http.get(`${environment.urlProc}/produtor/car/${codigoCar}`);
  }
  static \u0275fac = function ConsultaCarService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ConsultaCarService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ConsultaCarService, factory: _ConsultaCarService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ConsultaCarService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: HttpClient }], null);
})();

// src/app/components/consulta-car/consulta-car.component.ts
var _c0 = () => ["-"];
function ConsultaCarComponent_div_16_tr_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td")(2, "div", 16)(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 17);
    \u0275\u0275listener("click", function ConsultaCarComponent_div_16_tr_17_Template_button_click_5_listener() {
      const element_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.copiarCodigo(element_r2.cod_imovel));
    });
    \u0275\u0275text(6, " \u{1F4CB} ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(7, "td")(8, "span", 18);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "td");
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td");
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "td", 19);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const element_r2 = ctx.$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(element_r2.cod_imovel);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngClass", element_r2.status.toLowerCase());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r2.status, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(12, 7, element_r2.area_total_declarada_ha, "1.2-4"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", element_r2.detalhamento_ambiental.reserva_legal ? "Possui" : "N\xE3o Informado", " ");
    \u0275\u0275advance();
    \u0275\u0275property("title", element_r2.geometria);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(element_r2.geometria);
  }
}
function ConsultaCarComponent_div_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "div", 3)(2, "div", 13)(3, "table", 14)(4, "thead")(5, "tr")(6, "th");
    \u0275\u0275text(7, "C\xF3digo do Im\xF3vel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "\xC1rea Total (ha)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Reserva Legal");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th");
    \u0275\u0275text(15, "Geometria");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "tbody");
    \u0275\u0275template(17, ConsultaCarComponent_div_16_tr_17_Template, 17, 10, "tr", 15);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(17);
    \u0275\u0275property("ngForOf", ctx_r2.dadosCar);
  }
}
var ConsultaCarComponent = class _ConsultaCarComponent {
  fb;
  service;
  snackBar;
  cdr;
  filterForm;
  carMask = "AA-0000000-AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA";
  // Substituído o MatTableDataSource por um array nativo simples
  dadosCar = [];
  constructor(fb, service, snackBar, cdr) {
    this.fb = fb;
    this.service = service;
    this.snackBar = snackBar;
    this.cdr = cdr;
  }
  ngOnInit() {
    this.initForm();
  }
  initForm() {
    this.filterForm = this.fb.group({
      codigoCar: [""]
    });
  }
  pesquisar() {
    const filtros = this.filterForm.value;
    this.dadosCar = [];
    this.service.consultaCarNacional(filtros.codigoCar).subscribe({
      next: (res) => {
        this.dadosCar = [...this.dadosCar, res];
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error(error);
        this.snackBar.error(error.error?.detail || "Erro ao buscar dados.");
      }
    });
  }
  limpar() {
    this.filterForm.reset();
    this.dadosCar = [];
  }
  copiarCodigo(codigo) {
    navigator.clipboard.writeText(codigo).then(() => {
      this.snackBar.info("Item copiado para a \xE1rea de transfer\xEAncia!", "Fechar");
    });
  }
  static \u0275fac = function ConsultaCarComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ConsultaCarComponent)(\u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(ConsultaCarService), \u0275\u0275directiveInject(SnackbarService), \u0275\u0275directiveInject(ChangeDetectorRef));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ConsultaCarComponent, selectors: [["app-consulta-car"]], decls: 17, vars: 7, consts: [[1, "consulta-car-container"], [1, "card", "filter-card"], [1, "card-header"], [1, "card-content"], [1, "filter-form", 3, "ngSubmit", "formGroup"], [1, "form-group"], ["for", "codigoCar"], ["id", "codigoCar", "type", "text", "formControlName", "codigoCar", "placeholder", "DF-5300108-40289181C3CA4753905FBA898C3CAE90", 2, "text-transform", "uppercase", 3, "mask", "dropSpecialCharacters", "specialCharacters"], [1, "actions-container"], ["type", "button", 1, "btn", "btn-secondary", 3, "click"], ["type", "submit", 1, "btn", "btn-primary", 3, "disabled"], ["class", "card table-card", 4, "ngIf"], [1, "card", "table-card"], [1, "table-responsive"], [1, "native-table"], [4, "ngFor", "ngForOf"], [1, "codigo-imovel-cell"], ["type", "button", "title", "Copiar c\xF3digo", 1, "btn-icon", 3, "click"], [1, "badge", 3, "ngClass"], [1, "truncate-cell", 3, "title"]], template: function ConsultaCarComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "h2");
      \u0275\u0275text(4, "Consulta CAR Nacional");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(5, "div", 3)(6, "form", 4);
      \u0275\u0275listener("ngSubmit", function ConsultaCarComponent_Template_form_ngSubmit_6_listener() {
        return ctx.pesquisar();
      });
      \u0275\u0275elementStart(7, "div", 5)(8, "label", 6);
      \u0275\u0275text(9, "C\xF3digo CAR");
      \u0275\u0275elementEnd();
      \u0275\u0275element(10, "input", 7);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "div", 8)(12, "button", 9);
      \u0275\u0275listener("click", function ConsultaCarComponent_Template_button_click_12_listener() {
        return ctx.limpar();
      });
      \u0275\u0275text(13, " Limpar ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "button", 10);
      \u0275\u0275text(15, " Pesquisar ");
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275template(16, ConsultaCarComponent_div_16_Template, 18, 1, "div", 11);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(6);
      \u0275\u0275property("formGroup", ctx.filterForm);
      \u0275\u0275advance(4);
      \u0275\u0275property("mask", ctx.carMask)("dropSpecialCharacters", false)("specialCharacters", \u0275\u0275pureFunction0(6, _c0));
      \u0275\u0275advance(4);
      \u0275\u0275property("disabled", !ctx.filterForm.value.codigoCar);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", ctx.dadosCar.length > 0);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, NgxMaskDirective, DecimalPipe], styles: ['\n\n.consulta-car-container[_ngcontent-%COMP%] {\n  padding: 20px;\n  font-family:\n    system-ui,\n    -apple-system,\n    BlinkMacSystemFont,\n    "Segoe UI",\n    Roboto,\n    sans-serif;\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n  max-width: 1200px;\n  margin: 0 auto;\n}\n.consulta-car-container[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border-radius: 8px;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);\n  border: 1px solid #e2e8f0;\n  overflow: hidden;\n}\n.consulta-car-container[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%] {\n  padding: 16px 24px;\n  border-bottom: 1px solid #e2e8f0;\n  background-color: #f8fafc;\n}\n.consulta-car-container[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.15rem;\n  color: #1e293b;\n  font-weight: 600;\n}\n.consulta-car-container[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%]   .card-content[_ngcontent-%COMP%] {\n  padding: 24px;\n}\n.consulta-car-container[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  margin-bottom: 20px;\n}\n.consulta-car-container[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-weight: 500;\n  color: #475569;\n  font-size: 0.875rem;\n}\n.consulta-car-container[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  padding: 10px 14px;\n  border: 1px solid #cbd5e1;\n  border-radius: 6px;\n  font-size: 0.95rem;\n  color: #334155;\n  outline: none;\n  transition: border-color 0.2s, box-shadow 0.2s;\n}\n.consulta-car-container[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus {\n  border-color: #3b82f6;\n  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15);\n}\n.consulta-car-container[_ngcontent-%COMP%]   .actions-container[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n}\n.consulta-car-container[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n  padding: 10px 20px;\n  border-radius: 6px;\n  font-size: 0.875rem;\n  cursor: pointer;\n  font-weight: 500;\n  border: none;\n  transition: background-color 0.2s, color 0.2s;\n}\n.consulta-car-container[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%]:disabled {\n  background-color: #cbd5e1;\n  cursor: not-allowed;\n  color: #64748b;\n}\n.consulta-car-container[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%] {\n  background-color: #2563eb;\n  color: #ffffff;\n}\n.consulta-car-container[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%]:not(:disabled):hover {\n  background-color: #1d4ed8;\n}\n.consulta-car-container[_ngcontent-%COMP%]   .btn-secondary[_ngcontent-%COMP%] {\n  background-color: #ffffff;\n  border: 1px solid #cbd5e1;\n  color: #334155;\n}\n.consulta-car-container[_ngcontent-%COMP%]   .btn-secondary[_ngcontent-%COMP%]:hover {\n  background-color: #f8fafc;\n  border-color: #94a3b8;\n}\n.consulta-car-container[_ngcontent-%COMP%]   .btn-icon[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  cursor: pointer;\n  font-size: 1rem;\n  padding: 6px;\n  border-radius: 4px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.consulta-car-container[_ngcontent-%COMP%]   .btn-icon[_ngcontent-%COMP%]:hover {\n  background-color: #f1f5f9;\n}\n.consulta-car-container[_ngcontent-%COMP%]   .table-responsive[_ngcontent-%COMP%] {\n  overflow-x: auto;\n  width: 100%;\n}\n.consulta-car-container[_ngcontent-%COMP%]   .native-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  text-align: left;\n}\n.consulta-car-container[_ngcontent-%COMP%]   .native-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.consulta-car-container[_ngcontent-%COMP%]   .native-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 14px 16px;\n  border-bottom: 1px solid #e2e8f0;\n  font-size: 0.875rem;\n  color: #334155;\n}\n.consulta-car-container[_ngcontent-%COMP%]   .native-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background-color: #f8fafc;\n  color: #64748b;\n  font-weight: 600;\n  text-transform: uppercase;\n  font-size: 0.75rem;\n  letter-spacing: 0.05em;\n}\n.consulta-car-container[_ngcontent-%COMP%]   .native-table[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover   td[_ngcontent-%COMP%] {\n  background-color: #f8fafc;\n}\n.consulta-car-container[_ngcontent-%COMP%]   .codigo-imovel-cell[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.consulta-car-container[_ngcontent-%COMP%]   .truncate-cell[_ngcontent-%COMP%] {\n  max-width: 180px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.consulta-car-container[_ngcontent-%COMP%]   .badge[_ngcontent-%COMP%] {\n  padding: 4px 8px;\n  border-radius: 9999px;\n  font-size: 0.75rem;\n  font-weight: 600;\n  display: inline-block;\n}\n.consulta-car-container[_ngcontent-%COMP%]   .badge.ativo[_ngcontent-%COMP%] {\n  background-color: #dcfce7;\n  color: #15803d;\n}\n.consulta-car-container[_ngcontent-%COMP%]   .badge.cancelado[_ngcontent-%COMP%] {\n  background-color: #fee2e2;\n  color: #b91c1c;\n}\n.consulta-car-container[_ngcontent-%COMP%]   .badge.pendente[_ngcontent-%COMP%] {\n  background-color: #fef9c3;\n  color: #a16207;\n}\n/*# sourceMappingURL=consulta-car.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ConsultaCarComponent, [{
    type: Component,
    args: [{ selector: "app-consulta-car", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      NgxMaskDirective
    ], template: `<div class="consulta-car-container">\r
\r
  <!-- Formul\xE1rio de Filtro Nativo -->\r
  <div class="card filter-card">\r
    <div class="card-header">\r
      <h2>Consulta CAR Nacional</h2>\r
    </div>\r
\r
    <div class="card-content">\r
      <form [formGroup]="filterForm" (ngSubmit)="pesquisar()" class="filter-form">\r
        <div class="form-group">\r
          <label for="codigoCar">C\xF3digo CAR</label>\r
          <input id="codigoCar"\r
                 type="text"\r
                 formControlName="codigoCar"\r
                 [mask]="carMask"\r
                 [dropSpecialCharacters]="false"\r
                 [specialCharacters]="['-']"\r
                 style="text-transform: uppercase;"\r
                 placeholder="DF-5300108-40289181C3CA4753905FBA898C3CAE90">\r
        </div>\r
\r
        <div class="actions-container">\r
          <button class="btn btn-secondary" type="button" (click)="limpar()">\r
            Limpar\r
          </button>\r
          <button class="btn btn-primary" type="submit" [disabled]="!filterForm.value.codigoCar">\r
            Pesquisar\r
          </button>\r
        </div>\r
      </form>\r
    </div>\r
  </div>\r
\r
  <!-- Tabela Nativa de Resultados -->\r
  <div class="card table-card" *ngIf="dadosCar.length > 0">\r
    <div class="card-content">\r
      <div class="table-responsive">\r
        <table class="native-table">\r
          <thead>\r
          <tr>\r
            <th>C\xF3digo do Im\xF3vel</th>\r
            <th>Status</th>\r
            <th>\xC1rea Total (ha)</th>\r
            <th>Reserva Legal</th>\r
            <th>Geometria</th>\r
          </tr>\r
          </thead>\r
          <tbody>\r
          <tr *ngFor="let element of dadosCar">\r
            <td>\r
              <div class="codigo-imovel-cell">\r
                <span>{{ element.cod_imovel }}</span>\r
                <button class="btn-icon" type="button" (click)="copiarCodigo(element.cod_imovel)" title="Copiar c\xF3digo">\r
                  \u{1F4CB}\r
                </button>\r
              </div>\r
            </td>\r
            <td>\r
              <!-- CORRE\xC7\xC3O 1: Substitu\xEDdo 'element.status?.toLowerCase()' por 'element.status.toLowerCase()' -->\r
              <span class="badge" [ngClass]="element.status.toLowerCase()">\r
                {{ element.status }}\r
              </span>\r
            </td>\r
            <td>{{ element.area_total_declarada_ha | number:'1.2-4' }}</td>\r
            <td>\r
              {{ element.detalhamento_ambiental.reserva_legal ? 'Possui' : 'N\xE3o Informado' }}\r
            </td>\r
            <td class="truncate-cell" [title]="element.geometria">{{ element.geometria }}</td>\r
          </tr>\r
          </tbody>\r
        </table>\r
      </div>\r
    </div>\r
  </div>\r
\r
</div>\r
`, styles: ['/* src/app/components/consulta-car/consulta-car.component.scss */\n.consulta-car-container {\n  padding: 20px;\n  font-family:\n    system-ui,\n    -apple-system,\n    BlinkMacSystemFont,\n    "Segoe UI",\n    Roboto,\n    sans-serif;\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n  max-width: 1200px;\n  margin: 0 auto;\n}\n.consulta-car-container .card {\n  background: #ffffff;\n  border-radius: 8px;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);\n  border: 1px solid #e2e8f0;\n  overflow: hidden;\n}\n.consulta-car-container .card .card-header {\n  padding: 16px 24px;\n  border-bottom: 1px solid #e2e8f0;\n  background-color: #f8fafc;\n}\n.consulta-car-container .card .card-header h2 {\n  margin: 0;\n  font-size: 1.15rem;\n  color: #1e293b;\n  font-weight: 600;\n}\n.consulta-car-container .card .card-content {\n  padding: 24px;\n}\n.consulta-car-container .form-group {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  margin-bottom: 20px;\n}\n.consulta-car-container .form-group label {\n  font-weight: 500;\n  color: #475569;\n  font-size: 0.875rem;\n}\n.consulta-car-container .form-group input {\n  padding: 10px 14px;\n  border: 1px solid #cbd5e1;\n  border-radius: 6px;\n  font-size: 0.95rem;\n  color: #334155;\n  outline: none;\n  transition: border-color 0.2s, box-shadow 0.2s;\n}\n.consulta-car-container .form-group input:focus {\n  border-color: #3b82f6;\n  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15);\n}\n.consulta-car-container .actions-container {\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n}\n.consulta-car-container .btn {\n  padding: 10px 20px;\n  border-radius: 6px;\n  font-size: 0.875rem;\n  cursor: pointer;\n  font-weight: 500;\n  border: none;\n  transition: background-color 0.2s, color 0.2s;\n}\n.consulta-car-container .btn:disabled {\n  background-color: #cbd5e1;\n  cursor: not-allowed;\n  color: #64748b;\n}\n.consulta-car-container .btn-primary {\n  background-color: #2563eb;\n  color: #ffffff;\n}\n.consulta-car-container .btn-primary:not(:disabled):hover {\n  background-color: #1d4ed8;\n}\n.consulta-car-container .btn-secondary {\n  background-color: #ffffff;\n  border: 1px solid #cbd5e1;\n  color: #334155;\n}\n.consulta-car-container .btn-secondary:hover {\n  background-color: #f8fafc;\n  border-color: #94a3b8;\n}\n.consulta-car-container .btn-icon {\n  background: none;\n  border: none;\n  cursor: pointer;\n  font-size: 1rem;\n  padding: 6px;\n  border-radius: 4px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.consulta-car-container .btn-icon:hover {\n  background-color: #f1f5f9;\n}\n.consulta-car-container .table-responsive {\n  overflow-x: auto;\n  width: 100%;\n}\n.consulta-car-container .native-table {\n  width: 100%;\n  border-collapse: collapse;\n  text-align: left;\n}\n.consulta-car-container .native-table th,\n.consulta-car-container .native-table td {\n  padding: 14px 16px;\n  border-bottom: 1px solid #e2e8f0;\n  font-size: 0.875rem;\n  color: #334155;\n}\n.consulta-car-container .native-table th {\n  background-color: #f8fafc;\n  color: #64748b;\n  font-weight: 600;\n  text-transform: uppercase;\n  font-size: 0.75rem;\n  letter-spacing: 0.05em;\n}\n.consulta-car-container .native-table tr:hover td {\n  background-color: #f8fafc;\n}\n.consulta-car-container .codigo-imovel-cell {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.consulta-car-container .truncate-cell {\n  max-width: 180px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.consulta-car-container .badge {\n  padding: 4px 8px;\n  border-radius: 9999px;\n  font-size: 0.75rem;\n  font-weight: 600;\n  display: inline-block;\n}\n.consulta-car-container .badge.ativo {\n  background-color: #dcfce7;\n  color: #15803d;\n}\n.consulta-car-container .badge.cancelado {\n  background-color: #fee2e2;\n  color: #b91c1c;\n}\n.consulta-car-container .badge.pendente {\n  background-color: #fef9c3;\n  color: #a16207;\n}\n/*# sourceMappingURL=consulta-car.component.css.map */\n'] }]
  }], () => [{ type: FormBuilder }, { type: ConsultaCarService }, { type: SnackbarService }, { type: ChangeDetectorRef }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ConsultaCarComponent, { className: "ConsultaCarComponent", filePath: "src/app/components/consulta-car/consulta-car.component.ts", lineNumber: 20 });
})();
export {
  ConsultaCarComponent
};
//# sourceMappingURL=chunk-J3XPP7A2.mjs.map
