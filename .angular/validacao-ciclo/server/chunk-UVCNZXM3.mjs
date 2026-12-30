import './polyfills.server.mjs';
import {
  DashboardProdutorService
} from "./chunk-IUV4JQGK.mjs";
import {
  PessoaService
} from "./chunk-JHUNV5Z3.mjs";
import {
  CommonModule
} from "./chunk-OF4M3TVI.mjs";
import {
  Component,
  EventEmitter,
  Output,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵgetCurrentView,
  ɵɵnextContext,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-D6EDYFVF.mjs";

// src/app/components/dashboard-produtor-gleba-card.component/dashboard-produtor-gleba-card.component.ts
var _forTrack0 = ($index, $item) => $item.idGleba;
function DashboardProdutorGlebaCardComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 2);
    \u0275\u0275text(1, "Carregando glebas...");
    \u0275\u0275domElementEnd();
  }
}
function DashboardProdutorGlebaCardComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 3);
    \u0275\u0275text(1, "Nenhuma gleba encontrada para este produtor.");
    \u0275\u0275domElementEnd();
  }
}
function DashboardProdutorGlebaCardComponent_Conditional_5_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "div", 6);
    \u0275\u0275domListener("click", function DashboardProdutorGlebaCardComponent_Conditional_5_For_2_Template_div_click_0_listener() {
      const gleba_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.selecionarGleba(gleba_r2));
    });
    \u0275\u0275domElementStart(1, "div", 7)(2, "span", 8);
    \u0275\u0275text(3);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(4, "span", 9);
    \u0275\u0275text(5);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(6, "div", 10)(7, "h4", 11);
    \u0275\u0275text(8);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(9, "p", 12)(10, "span");
    \u0275\u0275text(11);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(12, "span");
    \u0275\u0275text(13);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(14, "p", 13);
    \u0275\u0275text(15);
    \u0275\u0275domElementEnd()()();
  }
  if (rf & 2) {
    const gleba_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("active", gleba_r2.idGleba === ctx_r2.glebaSelecionadaId());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(gleba_r2.idGleba || "GLB-" + gleba_r2.idGleba);
    \u0275\u0275advance();
    \u0275\u0275classMap(gleba_r2.statusVmg.toLowerCase());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", gleba_r2.statusVmg || "EM ANALISE", " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(gleba_r2.nomeGleba || "Gleba #" + gleba_r2.idGleba);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("\u{1F33E} ", gleba_r2.culturaDeclarada || "N\xE3o Informada");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\u{1F4CF} ", gleba_r2.areaHectares, " ha");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\u{1F4CD} ", gleba_r2.nomeMunicipio || "N/A");
  }
}
function DashboardProdutorGlebaCardComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 4);
    \u0275\u0275repeaterCreate(1, DashboardProdutorGlebaCardComponent_Conditional_5_For_2_Template, 16, 10, "div", 5, _forTrack0);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.glebas());
  }
}
var DashboardProdutorGlebaCardComponent = class _DashboardProdutorGlebaCardComponent {
  glebaSelecionadaChange = new EventEmitter();
  glebaObjetoChange = new EventEmitter();
  produtorService = inject(DashboardProdutorService);
  pessoaService = inject(PessoaService);
  glebas = signal([], ...ngDevMode ? [{ debugName: "glebas" }] : []);
  carregando = signal(false, ...ngDevMode ? [{ debugName: "carregando" }] : []);
  glebaSelecionadaId = signal(null, ...ngDevMode ? [{ debugName: "glebaSelecionadaId" }] : []);
  ngOnInit() {
    this.carregarGlebasProdutor();
  }
  carregarGlebasProdutor() {
    const user = this.pessoaService.produtorAtual();
    if (!user || !user.id)
      return;
    this.carregando.set(true);
    this.produtorService.obterGlebasGeometria(user.id, { estado: "Todos" }).subscribe({
      next: (res) => {
        const lista = res || [];
        this.glebas.set(lista);
        this.carregando.set(false);
        if (lista.length > 0) {
          this.selecionarGleba(lista[0]);
        }
      },
      error: (err) => {
        console.error("Erro ao buscar glebas do produtor:", err);
        this.carregando.set(false);
      }
    });
  }
  selecionarGleba(gleba) {
    this.glebaSelecionadaId.set(gleba.idGleba);
    this.glebaSelecionadaChange.emit(gleba.idGleba);
    this.glebaObjetoChange.emit(gleba);
  }
  static \u0275fac = function DashboardProdutorGlebaCardComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DashboardProdutorGlebaCardComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DashboardProdutorGlebaCardComponent, selectors: [["app-dashboard-produtor-gleba-card"]], outputs: { glebaSelecionadaChange: "glebaSelecionadaChange", glebaObjetoChange: "glebaObjetoChange" }, decls: 6, vars: 1, consts: [[1, "gleba-cards-container"], [1, "title"], [1, "loading-state"], [1, "empty-state"], [1, "cards-grid"], [1, "gleba-card", 3, "active"], [1, "gleba-card", 3, "click"], [1, "card-header"], [1, "codigo"], [1, "status-badge"], [1, "card-body"], [1, "nome"], [1, "detalhes"], [1, "municipio"]], template: function DashboardProdutorGlebaCardComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "div", 0)(1, "h3", 1);
      \u0275\u0275text(2, "Glebas do Produtor");
      \u0275\u0275domElementEnd();
      \u0275\u0275conditionalCreate(3, DashboardProdutorGlebaCardComponent_Conditional_3_Template, 2, 0, "div", 2)(4, DashboardProdutorGlebaCardComponent_Conditional_4_Template, 2, 0, "div", 3)(5, DashboardProdutorGlebaCardComponent_Conditional_5_Template, 3, 0, "div", 4);
      \u0275\u0275domElementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.carregando() ? 3 : ctx.glebas().length === 0 ? 4 : 5);
    }
  }, dependencies: [CommonModule], styles: ["\n\n.gleba-cards-container[_ngcontent-%COMP%] {\n  margin-bottom: 20px;\n}\n.title[_ngcontent-%COMP%] {\n  color: #a3e635;\n  font-size: 14px;\n  text-transform: uppercase;\n  margin-bottom: 12px;\n  letter-spacing: 0.5px;\n}\n.cards-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));\n  gap: 12px;\n}\n.gleba-card[_ngcontent-%COMP%] {\n  background: #0d1f14;\n  border: 1px solid #1e3a29;\n  border-radius: 8px;\n  padding: 12px;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.gleba-card[_ngcontent-%COMP%]:hover {\n  border-color: #00ff66;\n  transform: translateY(-2px);\n}\n.gleba-card.active[_ngcontent-%COMP%] {\n  border-color: #00ff66;\n  background: #132e1d;\n  box-shadow: 0 0 10px rgba(0, 255, 102, 0.2);\n}\n.card-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 8px;\n}\n.codigo[_ngcontent-%COMP%] {\n  font-weight: bold;\n  font-size: 13px;\n  color: #ffffff;\n}\n.status-badge[_ngcontent-%COMP%] {\n  font-size: 10px;\n  padding: 2px 6px;\n  border-radius: 4px;\n  font-weight: bold;\n  text-transform: uppercase;\n  background: rgba(255, 255, 255, 0.1);\n  color: #ccc;\n}\n.status-badge.conforme[_ngcontent-%COMP%] {\n  background: rgba(0, 255, 102, 0.15);\n  color: #00ff66;\n}\n.status-badge.alerta[_ngcontent-%COMP%] {\n  background: rgba(255, 170, 0, 0.15);\n  color: #ffaa00;\n}\n.nome[_ngcontent-%COMP%] {\n  margin: 0 0 6px 0;\n  font-size: 14px;\n  color: #e2e8f0;\n}\n.detalhes[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  font-size: 12px;\n  color: #94a3b8;\n  margin: 0 0 4px 0;\n}\n.municipio[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: #64748b;\n  margin: 0;\n}\n.loading-state[_ngcontent-%COMP%], \n.empty-state[_ngcontent-%COMP%] {\n  color: #64748b;\n  font-size: 13px;\n  padding: 16px;\n  text-align: center;\n  background: #0d1f14;\n  border-radius: 8px;\n}\n/*# sourceMappingURL=dashboard-produtor-gleba-card.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DashboardProdutorGlebaCardComponent, [{
    type: Component,
    args: [{ selector: "app-dashboard-produtor-gleba-card", standalone: true, imports: [CommonModule], template: `
    <div class="gleba-cards-container">
      <h3 class="title">Glebas do Produtor</h3>

      @if (carregando()) {
        <div class="loading-state">Carregando glebas...</div>
      } @else if (glebas().length === 0) {
        <div class="empty-state">Nenhuma gleba encontrada para este produtor.</div>
      } @else {
        <div class="cards-grid">
          @for (gleba of glebas(); track gleba.idGleba) {
            <div
              class="gleba-card"
              [class.active]="gleba.idGleba === glebaSelecionadaId()"
              (click)="selecionarGleba(gleba)">
              <div class="card-header">
                <span class="codigo">{{ gleba.idGleba || ('GLB-' + gleba.idGleba) }}</span>
                <span class="status-badge" [class]="gleba.statusVmg.toLowerCase()">
                  {{ gleba.statusVmg || 'EM ANALISE' }}
                </span>
              </div>
              <div class="card-body">
                <h4 class="nome">{{ gleba.nomeGleba || ('Gleba #' + gleba.idGleba) }}</h4>
                <p class="detalhes">
                  <span>\u{1F33E} {{ gleba.culturaDeclarada || 'N\xE3o Informada' }}</span>
                  <span>\u{1F4CF} {{ gleba.areaHectares }} ha</span>
                </p>
                <p class="municipio">\u{1F4CD} {{ gleba.nomeMunicipio || 'N/A' }}</p>
              </div>
            </div>
          }
        </div>
      }
    </div>
  `, styles: ["/* angular:styles/component:scss;4545b7dae38c691fd61bdae1e2c302e8a5b19b45f03f66d9ef26142341c48799;D:/PROJETOS_PESSOAIS/AGROPRODES/agroprodes/src/app/components/dashboard-produtor-gleba-card.component/dashboard-produtor-gleba-card.component.ts */\n.gleba-cards-container {\n  margin-bottom: 20px;\n}\n.title {\n  color: #a3e635;\n  font-size: 14px;\n  text-transform: uppercase;\n  margin-bottom: 12px;\n  letter-spacing: 0.5px;\n}\n.cards-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));\n  gap: 12px;\n}\n.gleba-card {\n  background: #0d1f14;\n  border: 1px solid #1e3a29;\n  border-radius: 8px;\n  padding: 12px;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.gleba-card:hover {\n  border-color: #00ff66;\n  transform: translateY(-2px);\n}\n.gleba-card.active {\n  border-color: #00ff66;\n  background: #132e1d;\n  box-shadow: 0 0 10px rgba(0, 255, 102, 0.2);\n}\n.card-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 8px;\n}\n.codigo {\n  font-weight: bold;\n  font-size: 13px;\n  color: #ffffff;\n}\n.status-badge {\n  font-size: 10px;\n  padding: 2px 6px;\n  border-radius: 4px;\n  font-weight: bold;\n  text-transform: uppercase;\n  background: rgba(255, 255, 255, 0.1);\n  color: #ccc;\n}\n.status-badge.conforme {\n  background: rgba(0, 255, 102, 0.15);\n  color: #00ff66;\n}\n.status-badge.alerta {\n  background: rgba(255, 170, 0, 0.15);\n  color: #ffaa00;\n}\n.nome {\n  margin: 0 0 6px 0;\n  font-size: 14px;\n  color: #e2e8f0;\n}\n.detalhes {\n  display: flex;\n  justify-content: space-between;\n  font-size: 12px;\n  color: #94a3b8;\n  margin: 0 0 4px 0;\n}\n.municipio {\n  font-size: 11px;\n  color: #64748b;\n  margin: 0;\n}\n.loading-state,\n.empty-state {\n  color: #64748b;\n  font-size: 13px;\n  padding: 16px;\n  text-align: center;\n  background: #0d1f14;\n  border-radius: 8px;\n}\n/*# sourceMappingURL=dashboard-produtor-gleba-card.component.css.map */\n"] }]
  }], null, { glebaSelecionadaChange: [{
    type: Output
  }], glebaObjetoChange: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DashboardProdutorGlebaCardComponent, { className: "DashboardProdutorGlebaCardComponent", filePath: "src/app/components/dashboard-produtor-gleba-card.component/dashboard-produtor-gleba-card.component.ts", lineNumber: 70 });
})();

export {
  DashboardProdutorGlebaCardComponent
};
//# sourceMappingURL=chunk-UVCNZXM3.mjs.map
