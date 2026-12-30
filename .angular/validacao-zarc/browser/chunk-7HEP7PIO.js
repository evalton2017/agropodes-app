import {
  authGuard
} from "./chunk-N2DTJHHC.js";
import "./chunk-KZS7LJPK.js";
import "./chunk-VZWSLEX4.js";
import "./chunk-2XOPDT3S.js";
import "./chunk-UNATDQQU.js";
import "./chunk-7E56OS5X.js";
import {
  __spreadValues
} from "./chunk-46DXP6YY.js";

// src/app/routes/compartilhado.routes.ts
var COMPARTILHADO_ROUTES = [
  {
    path: "",
    canActivate: [authGuard],
    children: [
      __spreadValues({
        path: "consulta-car",
        data: { roles: ["USER_ADMIN", "USER_ANALISTA", "USER_PRODUTOR"] },
        loadComponent: () => import("./chunk-NR5UUAPL.js").then((m) => m.ConsultaCarComponent)
      }, false ? { \u0275entryName: "src/app/components/consulta-car/consulta-car.component.ts" } : {}),
      __spreadValues({
        path: "glebas/detalhe/:id",
        data: { roles: ["USER_PRODUTOR", "USER_ANALISTA"] },
        loadComponent: () => import("./chunk-GDTH357I.js").then((m) => m.AppGlebaDetalheComponent)
      }, false ? { \u0275entryName: "src/app/pages/monitoramento/analista/components/glebas-list/gleba-detalhe/gleba-detalhe.ts" } : {})
    ]
  }
];
export {
  COMPARTILHADO_ROUTES
};
//# sourceMappingURL=chunk-7HEP7PIO.js.map
