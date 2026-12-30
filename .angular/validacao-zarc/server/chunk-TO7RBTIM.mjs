import './polyfills.server.mjs';
import {
  Router
} from "./chunk-PIX6DVSG.mjs";
import {
  Keycloak
} from "./chunk-AF4QVAWH.mjs";
import {
  environment,
  isPlatformBrowser
} from "./chunk-TNGPTFJL.mjs";
import {
  PLATFORM_ID,
  inject
} from "./chunk-TNOAQXMK.mjs";

// src/app/auth/auth.guard.ts
var authGuard = async (route, state) => {
  const platformId = inject(PLATFORM_ID);
  const router = inject(Router);
  if (!isPlatformBrowser(platformId)) {
    return true;
  }
  const keycloak = inject(Keycloak);
  if (keycloak.authenticated === void 0 || !keycloak.authenticated && (window.location.href.includes("code=") || window.location.href.includes("state="))) {
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
  if (!keycloak.authenticated) {
    await keycloak.login({
      redirectUri: environment.redirectUri
    });
    return false;
  }
  const requiredRoles = route.data["roles"];
  if (!requiredRoles || requiredRoles.length === 0) {
    return true;
  }
  const realmRoles = keycloak.realmAccess?.roles || [];
  const resourceRoles = keycloak.resourceAccess ? Object.values(keycloak.resourceAccess).flatMap((access) => access.roles || []) : [];
  const hasRequiredRole = requiredRoles.some((role) => realmRoles.includes(role) || resourceRoles.includes(role));
  if (!hasRequiredRole) {
    console.log("acesso negado ");
    return router.parseUrl("/acesso-negado");
  }
  return true;
};

export {
  authGuard
};
//# sourceMappingURL=chunk-TO7RBTIM.mjs.map
