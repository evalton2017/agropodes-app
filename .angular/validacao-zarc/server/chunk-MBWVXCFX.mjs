import './polyfills.server.mjs';
import {
  authGuard
} from "./chunk-TO7RBTIM.mjs";
import "./chunk-PIX6DVSG.mjs";
import "./chunk-X37ZZTG6.mjs";
import "./chunk-AF4QVAWH.mjs";
import "./chunk-TNGPTFJL.mjs";
import "./chunk-TNOAQXMK.mjs";
import {
  __spreadValues
} from "./chunk-ML5XS5HX.mjs";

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
        loadComponent: () => import("./chunk-6UM3SG7U.mjs").then((m) => m.OperacoesComponent)
      }, true ? { \u0275entryName: "src/app/pages/operacoes/operacoes.component/operacoes.component.ts" } : {}),
      __spreadValues({
        path: "relatorios-analista",
        data: { roles: ["USER_ADMIN", "USER_ANALISTA"] },
        loadComponent: () => import("./chunk-T3GMQEQD.mjs").then((m) => m.RelatorioAnalistaComponent)
      }, true ? { \u0275entryName: "src/app/pages/relatorios/analista/relatorio-analista.component.ts" } : {}),
      __spreadValues({
        path: "contestacao-analista",
        data: { roles: ["USER_ADMIN", "USER_ANALISTA"] },
        loadComponent: () => import("./chunk-LFHVCOLT.mjs").then((m) => m.ContestacaoAnalistaComponent)
      }, true ? { \u0275entryName: "src/app/pages/contestacoes/analista/contestacao-analista.component/contestacao-analista.component.ts" } : {}),
      __spreadValues({
        path: "aprovacoes",
        data: { roles: ["USER_ADMIN", "USER_ANALISTA"] },
        loadComponent: () => import("./chunk-HKWRU2YY.mjs").then((m) => m.AprovacoesAnalistaComponent)
      }, true ? { \u0275entryName: "src/app/pages/contestacoes/analista/aprovacoes-analista.component/aprovacoes-analista.component.ts" } : {}),
      __spreadValues({
        path: "monitoramento-clima",
        data: { roles: ["USER_ANALISTA"] },
        loadComponent: () => import("./chunk-O6GKMTL5.mjs").then((m) => m.ClimaPageComponent)
      }, true ? { \u0275entryName: "src/app/pages/monitoramento/analista/clima/clima-page.component.ts" } : {}),
      __spreadValues({
        path: "relatorio-contestaca",
        data: { roles: ["USER_ANALISTA"] },
        loadComponent: () => import("./chunk-PGPIBAKH.mjs").then((m) => m.ContestacaoRelatorioComponent)
      }, true ? { \u0275entryName: "src/app/pages/contestacoes/analista/contestacao.relatorio.component/contestacao.relatorio.component.ts" } : {})
    ]
  }
];
export {
  ANALISTA_ROUTES
};
//# sourceMappingURL=chunk-MBWVXCFX.mjs.map
