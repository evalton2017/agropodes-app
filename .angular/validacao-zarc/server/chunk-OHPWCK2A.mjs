import './polyfills.server.mjs';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatRow,
  MatRowDef,
  MatTable,
  MatTableDataSource,
  MatTableModule
} from "./chunk-NEBEXH4G.mjs";
import "./chunk-HUJ4IH6F.mjs";
import "./chunk-KJTOIUMZ.mjs";
import "./chunk-CTF76GOZ.mjs";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-UGNRRCAS.mjs";
import {
  MatIcon,
  MatIconModule
} from "./chunk-YTIJEWFR.mjs";
import {
  MatButton,
  MatButtonModule
} from "./chunk-EZIPWNBP.mjs";
import "./chunk-X37ZZTG6.mjs";
import {
  CommonModule,
  HttpClient,
  environment
} from "./chunk-TNGPTFJL.mjs";
import {
  Component,
  Injectable,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinject,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-TNOAQXMK.mjs";
import "./chunk-ML5XS5HX.mjs";

// src/app/service/relatorio.service.ts
var RelatorioService = class _RelatorioService {
  http;
  constructor(http) {
    this.http = http;
  }
  solicitarRelatorio(codigoCar) {
    return this.http.get(`${environment.url}/relatorios/solicitacao-relatorio/${codigoCar}`);
  }
  detalharCar() {
    return this.http.get(`${environment.url}/consulta/detalhe-car`);
  }
  baixarRelatorio(id) {
    return this.http.get(`${environment.url}/relatorios/detalhe-car/${id}`, {
      responseType: "blob"
    });
  }
  static \u0275fac = function RelatorioService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _RelatorioService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _RelatorioService, factory: _RelatorioService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RelatorioService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: HttpClient }], null);
})();

// src/app/pages/relatorios/produtor/detalhe-car/relatorio-detalhe-car.component.ts
function RelatorioDetalheCarComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275element(1, "mat-spinner");
    \u0275\u0275elementEnd();
  }
}
function RelatorioDetalheCarComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "mat-icon", 6);
    \u0275\u0275text(2, "error");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.erroMsg());
  }
}
function RelatorioDetalheCarComponent_Conditional_6_th_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 17);
    \u0275\u0275text(1, " C\xF3digo CAR ");
    \u0275\u0275elementEnd();
  }
}
function RelatorioDetalheCarComponent_Conditional_6_td_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 18);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r2 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r2.consultaCar == null ? null : element_r2.consultaCar.codigoCar, " ");
  }
}
function RelatorioDetalheCarComponent_Conditional_6_th_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 17);
    \u0275\u0275text(1, " Status Im\xF3vel ");
    \u0275\u0275elementEnd();
  }
}
function RelatorioDetalheCarComponent_Conditional_6_td_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 18);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r3.consultaCar == null ? null : element_r3.consultaCar.statusImovel, " ");
  }
}
function RelatorioDetalheCarComponent_Conditional_6_th_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 17);
    \u0275\u0275text(1, " Munic\xEDpio ");
    \u0275\u0275elementEnd();
  }
}
function RelatorioDetalheCarComponent_Conditional_6_td_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 18);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r4 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r4.consultaCar == null ? null : element_r4.consultaCar.municipio, " ");
  }
}
function RelatorioDetalheCarComponent_Conditional_6_th_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 17);
    \u0275\u0275text(1, " Estado ");
    \u0275\u0275elementEnd();
  }
}
function RelatorioDetalheCarComponent_Conditional_6_td_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 18);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r5.consultaCar == null ? null : element_r5.consultaCar.estado, " ");
  }
}
function RelatorioDetalheCarComponent_Conditional_6_th_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 17);
    \u0275\u0275text(1, " Relat\xF3rio ");
    \u0275\u0275elementEnd();
  }
}
function RelatorioDetalheCarComponent_Conditional_6_td_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 18);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r6 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r6.relatorio, " ");
  }
}
function RelatorioDetalheCarComponent_Conditional_6_th_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 17);
    \u0275\u0275text(1, " A\xE7\xF5es ");
    \u0275\u0275elementEnd();
  }
}
function RelatorioDetalheCarComponent_Conditional_6_td_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 18)(1, "button", 19);
    \u0275\u0275listener("click", function RelatorioDetalheCarComponent_Conditional_6_td_18_Template_button_click_1_listener() {
      const element_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.gerarRelatorio(element_r8));
    });
    \u0275\u0275elementStart(2, "mat-icon");
    \u0275\u0275text(3, "description");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " Gerar Relat\xF3rio ");
    \u0275\u0275elementEnd()();
  }
}
function RelatorioDetalheCarComponent_Conditional_6_tr_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 20);
  }
}
function RelatorioDetalheCarComponent_Conditional_6_tr_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 21);
  }
}
function RelatorioDetalheCarComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "table", 4);
    \u0275\u0275elementContainerStart(1, 7);
    \u0275\u0275template(2, RelatorioDetalheCarComponent_Conditional_6_th_2_Template, 2, 0, "th", 8)(3, RelatorioDetalheCarComponent_Conditional_6_td_3_Template, 2, 1, "td", 9);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(4, 10);
    \u0275\u0275template(5, RelatorioDetalheCarComponent_Conditional_6_th_5_Template, 2, 0, "th", 8)(6, RelatorioDetalheCarComponent_Conditional_6_td_6_Template, 2, 1, "td", 9);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(7, 11);
    \u0275\u0275template(8, RelatorioDetalheCarComponent_Conditional_6_th_8_Template, 2, 0, "th", 8)(9, RelatorioDetalheCarComponent_Conditional_6_td_9_Template, 2, 1, "td", 9);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(10, 12);
    \u0275\u0275template(11, RelatorioDetalheCarComponent_Conditional_6_th_11_Template, 2, 0, "th", 8)(12, RelatorioDetalheCarComponent_Conditional_6_td_12_Template, 2, 1, "td", 9);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(13, 13);
    \u0275\u0275template(14, RelatorioDetalheCarComponent_Conditional_6_th_14_Template, 2, 0, "th", 8)(15, RelatorioDetalheCarComponent_Conditional_6_td_15_Template, 2, 1, "td", 9);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(16, 14);
    \u0275\u0275template(17, RelatorioDetalheCarComponent_Conditional_6_th_17_Template, 2, 0, "th", 8)(18, RelatorioDetalheCarComponent_Conditional_6_td_18_Template, 5, 0, "td", 9);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275template(19, RelatorioDetalheCarComponent_Conditional_6_tr_19_Template, 1, 0, "tr", 15)(20, RelatorioDetalheCarComponent_Conditional_6_tr_20_Template, 1, 0, "tr", 16);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("dataSource", ctx_r0.dataSource);
    \u0275\u0275advance(19);
    \u0275\u0275property("matHeaderRowDef", ctx_r0.displayedColumns);
    \u0275\u0275advance();
    \u0275\u0275property("matRowDefColumns", ctx_r0.displayedColumns);
  }
}
function RelatorioDetalheCarComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5)(1, "mat-icon");
    \u0275\u0275text(2, "assignment_late");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "Nenhum registro encontrado.");
    \u0275\u0275elementEnd()();
  }
}
var RelatorioDetalheCarComponent = class _RelatorioDetalheCarComponent {
  // Injeção de dependência moderna do Angular (sem necessidade de constructor)
  relatorioService = inject(RelatorioService);
  // Colunas da tabela
  displayedColumns = ["codigoCar", "statusImovel", "municipio", "estado", "relatorio", "acoes"];
  // Utilização de Signals para controle de estado reativo e nativo
  dataSource = new MatTableDataSource();
  carregando = signal(false, ...ngDevMode ? [{ debugName: "carregando" }] : []);
  erroMsg = signal("", ...ngDevMode ? [{ debugName: "erroMsg" }] : []);
  ngOnInit() {
    this.carregarDados();
  }
  carregarDados() {
    this.carregando.set(true);
    this.erroMsg.set("");
    this.relatorioService.detalharCar().subscribe({
      next: (dados) => {
        this.dataSource.data = Array.isArray(dados) ? dados : [dados];
        this.carregando.set(false);
      },
      error: (err) => {
        this.erroMsg.set("Erro ao carregar os dados do CAR.");
        this.carregando.set(false);
        console.error(err);
      }
    });
  }
  gerarRelatorio(item) {
    this.carregando.set(true);
    this.relatorioService.baixarRelatorio(item.id).subscribe({
      next: (blob) => {
        const urlBlob = window.URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = urlBlob;
        link.download = `Relatorio_CAR_${item.consultaCar?.codigoCar || item.id}.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(urlBlob);
        this.carregando.set(false);
      },
      error: (err) => {
        this.erroMsg.set("Erro ao baixar o relat\xF3rio em formato PDF.");
        this.carregando.set(false);
        console.error(err);
      }
    });
  }
  static \u0275fac = function RelatorioDetalheCarComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _RelatorioDetalheCarComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RelatorioDetalheCarComponent, selectors: [["app-relatorio-produtor"]], decls: 8, vars: 3, consts: [[1, "container", "mat-elevation-z8"], [1, "header-container"], [1, "loading-shade"], [1, "error-message"], ["mat-table", "", 3, "dataSource"], [1, "empty-message"], ["color", "warn"], ["matColumnDef", "codigoCar"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "statusImovel"], ["matColumnDef", "municipio"], ["matColumnDef", "estado"], ["matColumnDef", "relatorio"], ["matColumnDef", "acoes"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", 4, "matRowDef", "matRowDefColumns"], ["mat-header-cell", ""], ["mat-cell", ""], ["mat-raised-button", "", "color", "primary", 3, "click"], ["mat-header-row", ""], ["mat-row", ""]], template: function RelatorioDetalheCarComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h2");
      \u0275\u0275text(3, "Relat\xF3rios do Pessoa");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(4, RelatorioDetalheCarComponent_Conditional_4_Template, 2, 0, "div", 2);
      \u0275\u0275conditionalCreate(5, RelatorioDetalheCarComponent_Conditional_5_Template, 5, 1, "div", 3);
      \u0275\u0275conditionalCreate(6, RelatorioDetalheCarComponent_Conditional_6_Template, 21, 3, "table", 4)(7, RelatorioDetalheCarComponent_Conditional_7_Template, 5, 0, "div", 5);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275conditional(ctx.carregando() ? 4 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.erroMsg() ? 5 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(!ctx.carregando() && ctx.dataSource.data.length > 0 ? 6 : !ctx.carregando() && ctx.dataSource.data.length === 0 ? 7 : -1);
    }
  }, dependencies: [
    CommonModule,
    MatTableModule,
    MatTable,
    MatHeaderCellDef,
    MatHeaderRowDef,
    MatColumnDef,
    MatCellDef,
    MatRowDef,
    MatHeaderCell,
    MatCell,
    MatHeaderRow,
    MatRow,
    MatButtonModule,
    MatButton,
    MatIconModule,
    MatIcon,
    MatProgressSpinnerModule,
    MatProgressSpinner
  ], styles: ["\n\n.container[_ngcontent-%COMP%] {\n  margin: 20px;\n  padding: 20px;\n  position: relative;\n  background: white;\n  border-radius: 4px;\n}\ntable[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.header-container[_ngcontent-%COMP%] {\n  margin-bottom: 20px;\n}\n.loading-shade[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  padding: 40px;\n}\n.error-message[_ngcontent-%COMP%], \n.empty-message[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  padding: 40px;\n  color: rgba(0, 0, 0, 0.54);\n}\n.error-message[_ngcontent-%COMP%] {\n  color: #f44336;\n}\n.mat-column-acoes[_ngcontent-%COMP%] {\n  text-align: center;\n  width: 180px;\n}\n/*# sourceMappingURL=relatorio-detalhe-car.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RelatorioDetalheCarComponent, [{
    type: Component,
    args: [{ selector: "app-relatorio-produtor", standalone: true, imports: [
      CommonModule,
      MatTableModule,
      MatButtonModule,
      MatIconModule,
      MatProgressSpinnerModule
    ], template: '<div class="container mat-elevation-z8">\r\n  <div class="header-container">\r\n    <h2>Relat\xF3rios do Pessoa</h2>\r\n  </div>\r\n\r\n  <!-- Controle de Fluxo Nativo para Estado de Carregamento -->\r\n  @if (carregando()) {\r\n    <div class="loading-shade">\r\n      <mat-spinner></mat-spinner>\r\n    </div>\r\n  }\r\n\r\n  <!-- Controle de Fluxo Nativo para Mensagem de Erro -->\r\n  @if (erroMsg()) {\r\n    <div class="error-message">\r\n      <mat-icon color="warn">error</mat-icon>\r\n      <span>{{ erroMsg() }}</span>\r\n    </div>\r\n  }\r\n\r\n  <!-- Renderiza\xE7\xE3o condicional da Tabela Angular Material -->\r\n  @if (!carregando() && dataSource.data.length > 0) {\r\n    <table mat-table [dataSource]="dataSource">\r\n\r\n      <!-- Coluna C\xF3digo CAR -->\r\n      <ng-container matColumnDef="codigoCar">\r\n        <th mat-header-cell *matHeaderCellDef> C\xF3digo CAR </th>\r\n        <td mat-cell *matCellDef="let element"> {{ element.consultaCar?.codigoCar }} </td>\r\n      </ng-container>\r\n\r\n\r\n      <!-- Coluna Status Im\xF3vel -->\r\n      <ng-container matColumnDef="statusImovel">\r\n        <th mat-header-cell *matHeaderCellDef> Status Im\xF3vel </th>\r\n        <td mat-cell *matCellDef="let element"> {{ element.consultaCar?.statusImovel }} </td>\r\n      </ng-container>\r\n\r\n      <!-- Coluna Munic\xEDpio -->\r\n      <ng-container matColumnDef="municipio">\r\n        <th mat-header-cell *matHeaderCellDef> Munic\xEDpio </th>\r\n        <td mat-cell *matCellDef="let element"> {{ element.consultaCar?.municipio }} </td>\r\n      </ng-container>\r\n\r\n      <!-- Coluna Estado -->\r\n      <ng-container matColumnDef="estado">\r\n        <th mat-header-cell *matHeaderCellDef> Estado </th>\r\n        <td mat-cell *matCellDef="let element"> {{ element.consultaCar?.estado }} </td>\r\n      </ng-container>\r\n\r\n      <!-- Coluna Relat\xF3rio -->\r\n      <ng-container matColumnDef="relatorio">\r\n        <th mat-header-cell *matHeaderCellDef> Relat\xF3rio </th>\r\n        <td mat-cell *matCellDef="let element"> {{ element.relatorio }} </td>\r\n      </ng-container>\r\n\r\n      <!-- Coluna A\xE7\xF5es (Bot\xE3o Gerar) -->\r\n      <ng-container matColumnDef="acoes">\r\n        <th mat-header-cell *matHeaderCellDef> A\xE7\xF5es </th>\r\n        <td mat-cell *matCellDef="let element">\r\n          <button mat-raised-button color="primary" (click)="gerarRelatorio(element)">\r\n            <mat-icon>description</mat-icon>\r\n            Gerar Relat\xF3rio\r\n          </button>\r\n        </td>\r\n      </ng-container>\r\n\r\n      <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>\r\n      <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>\r\n    </table>\r\n  } @else if (!carregando() && dataSource.data.length === 0) {\r\n    <!-- Mensagem de Lista Vazia usando Bloco Embutido -->\r\n    <div class="empty-message">\r\n      <mat-icon>assignment_late</mat-icon>\r\n      <p>Nenhum registro encontrado.</p>\r\n    </div>\r\n  }\r\n</div>\r\n', styles: ["/* src/app/pages/relatorios/produtor/detalhe-car/relatorio-detalhe-car.component.scss */\n.container {\n  margin: 20px;\n  padding: 20px;\n  position: relative;\n  background: white;\n  border-radius: 4px;\n}\ntable {\n  width: 100%;\n}\n.header-container {\n  margin-bottom: 20px;\n}\n.loading-shade {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  padding: 40px;\n}\n.error-message,\n.empty-message {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  padding: 40px;\n  color: rgba(0, 0, 0, 0.54);\n}\n.error-message {\n  color: #f44336;\n}\n.mat-column-acoes {\n  text-align: center;\n  width: 180px;\n}\n/*# sourceMappingURL=relatorio-detalhe-car.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RelatorioDetalheCarComponent, { className: "RelatorioDetalheCarComponent", filePath: "src/app/pages/relatorios/produtor/detalhe-car/relatorio-detalhe-car.component.ts", lineNumber: 23 });
})();
export {
  RelatorioDetalheCarComponent
};
//# sourceMappingURL=chunk-OHPWCK2A.mjs.map
