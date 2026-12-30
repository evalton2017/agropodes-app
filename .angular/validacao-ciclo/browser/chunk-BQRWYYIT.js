import {
  authGuard
} from "./chunk-ZBJ2DLLG.js";
import "./chunk-BKLMTUCX.js";
import "./chunk-KTW3X2WO.js";
import "./chunk-2XOPDT3S.js";
import "./chunk-ZMNBNL74.js";
import "./chunk-BQADMKFZ.js";
import {
  __spreadValues
} from "./chunk-46DXP6YY.js";

// src/app/routes/analista.routes.ts
var ANALISTA_ROUTES = [
  {
    path: "",
    canActivate: [authGuard],
    children: [
      __spreadValues({
        path: "operacoes",
        canActivate: [authGuard],
        data: { roles: ["USER_ADMIN"] },
        loadComponent: () => import("./chunk-NZZHZDD3.js").then((m) => m.OperacoesComponent)
      }, false ? { \u0275entryName: "src/app/pages/operacoes/operacoes.component/operacoes.component.ts" } : {}),
      __spreadValues({
        path: "relatorios-analista",
        data: { roles: ["USER_ADMIN", "USER_ANALISTA"] },
        loadComponent: () => import("./chunk-GDS2VT2V.js").then((m) => m.RelatorioAnalistaComponent)
      }, false ? { \u0275entryName: "src/app/pages/relatorios/analista/relatorio-analista.component.ts" } : {}),
      __spreadValues({
        path: "contestacao-analista",
        data: { roles: ["USER_ADMIN", "USER_ANALISTA"] },
        loadComponent: () => import("./chunk-7EDL3EUD.js").then((m) => m.ContestacaoAnalistaComponent)
      }, false ? { \u0275entryName: "src/app/pages/contestacoes/analista/contestacao-analista.component/contestacao-analista.component.ts" } : {}),
      __spreadValues({
        path: "aprovacoes",
        data: { roles: ["USER_ADMIN", "USER_ANALISTA"] },
        loadComponent: () => import("./chunk-7Y3TUP6A.js").then((m) => m.AprovacoesAnalistaComponent)
      }, false ? { \u0275entryName: "src/app/pages/contestacoes/analista/aprovacoes-analista.component/aprovacoes-analista.component.ts" } : {}),
      __spreadValues({
        path: "monitoramento-clima",
        data: { roles: ["USER_ANALISTA"] },
        loadComponent: () => import("./chunk-JOQH2IRW.js").then((m) => m.ClimaPageComponent)
      }, false ? { \u0275entryName: "src/app/pages/monitoramento/analista/clima/clima-page.component.ts" } : {}),
      __spreadValues({
        path: "relatorio-contestaca",
        data: { roles: ["USER_ANALISTA"] },
        loadComponent: () => import("./chunk-FFZNW74U.js").then((m) => m.ContestacaoRelatorioComponent)
      }, false ? { \u0275entryName: "src/app/pages/contestacoes/analista/contestacao.relatorio.component/contestacao.relatorio.component.ts" } : {})
    ]
  }
];
export {
  ANALISTA_ROUTES
};
//# sourceMappingURL=chunk-BQRWYYIT.js.map
