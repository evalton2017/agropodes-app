import './polyfills.server.mjs';
import {
  authGuard
} from "./chunk-IRG4NOGU.mjs";
import "./chunk-XAMIG3WM.mjs";
import "./chunk-2DLQOQ5H.mjs";
import "./chunk-AF4QVAWH.mjs";
import "./chunk-OF4M3TVI.mjs";
import "./chunk-D6EDYFVF.mjs";
import {
  __spreadValues
} from "./chunk-ML5XS5HX.mjs";

// src/app/routes/compartilhado.routes.ts
var COMPARTILHADO_ROUTES = [
  {
    path: "",
    canActivate: [authGuard],
    children: [
      __spreadValues({
        path: "consulta-car",
        data: { roles: ["USER_ADMIN", "USER_ANALISTA", "USER_PRODUTOR"] },
        loadComponent: () => import("./chunk-3JEDF6NW.mjs").then((m) => m.ConsultaCarComponent)
      }, true ? { \u0275entryName: "src/app/components/consulta-car/consulta-car.component.ts" } : {}),
      __spreadValues({
        path: "glebas/detalhe/:id",
        data: { roles: ["USER_PRODUTOR", "USER_ANALISTA"] },
        loadComponent: () => import("./chunk-QL3UU26T.mjs").then((m) => m.AppGlebaDetalheComponent)
      }, true ? { \u0275entryName: "src/app/pages/monitoramento/analista/components/glebas-list/gleba-detalhe/gleba-detalhe.ts" } : {})
    ]
  }
];
export {
  COMPARTILHADO_ROUTES
};
//# sourceMappingURL=chunk-YSP4JVGI.mjs.map
