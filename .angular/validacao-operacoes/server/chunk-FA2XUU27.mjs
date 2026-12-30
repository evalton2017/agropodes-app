import './polyfills.server.mjs';
import {
  Keycloak
} from "./chunk-AF4QVAWH.mjs";
import {
  HttpClient,
  environment
} from "./chunk-UNMJMLMA.mjs";
import {
  Injectable,
  computed,
  firstValueFrom,
  inject,
  setClassMetadata,
  signal,
  ɵɵdefineInjectable
} from "./chunk-W6DPN5J2.mjs";

// src/app/service/pessoa.service.ts
var PessoaService = class _PessoaService {
  http = inject(HttpClient);
  // Signal que guardará os dados do usuário/produtor logado
  produtorAtual = signal(null, ...ngDevMode ? [{ debugName: "produtorAtual" }] : []);
  carregandoPerfil = signal(true, ...ngDevMode ? [{ debugName: "carregandoPerfil" }] : []);
  erroAoCarregar = signal(false, ...ngDevMode ? [{ debugName: "erroAoCarregar" }] : []);
  // Computed úteis para o Layout e Proteção de Rotas
  keycloak = inject(Keycloak);
  podeOperar = computed(() => {
    const pessoa = this.produtorAtual();
    return !!this.keycloak.authenticated && (this.keycloak.hasRealmRole("USER_ADMIN") || this.keycloak.hasResourceRole("USER_ADMIN", environment.keycloakConfig.clientId)) && pessoa?.ativo === true && pessoa.tipo === "ADMIN" && pessoa.perfil?.tipoBase === "ADMIN" && this.rotasPermitidas().includes("/operacoes");
  }, ...ngDevMode ? [{ debugName: "podeOperar" }] : []);
  perfilUsuario = computed(() => this.produtorAtual()?.perfil?.codigo || null, ...ngDevMode ? [{ debugName: "perfilUsuario" }] : []);
  tipoUsuario = computed(() => this.produtorAtual()?.tipo || null, ...ngDevMode ? [{ debugName: "tipoUsuario" }] : []);
  // 🟢 COMPUTED ADICIONADOS: Acesso direto ao ID do produtor em qualquer componente
  idProdutorLogado = computed(() => this.produtorAtual()?.id ?? null, ...ngDevMode ? [{ debugName: "idProdutorLogado" }] : []);
  possuiProdutorLogado = computed(() => this.idProdutorLogado() !== null, ...ngDevMode ? [{ debugName: "possuiProdutorLogado" }] : []);
  // Verifica se o usuário tem acesso a uma rota específica com base nos módulos da API
  rotasPermitidas = computed(() => {
    const pessoa = this.produtorAtual();
    const modulos = pessoa?.perfil?.modulos ?? pessoa?.modulosPermitidos ?? [];
    return modulos.map((m) => m.chaveRota);
  }, ...ngDevMode ? [{ debugName: "rotasPermitidas" }] : []);
  async carregarProdutorPorKeycloakId(idKeycloak) {
    this.carregandoPerfil.set(true);
    this.erroAoCarregar.set(false);
    try {
      const url = `${environment.url}/users/produtor/${idKeycloak}`;
      const dados = await firstValueFrom(this.http.get(url));
      this.produtorAtual.set(dados);
    } catch (error) {
      console.error("Erro ao buscar dados do usu\xE1rio:", error);
      this.produtorAtual.set(null);
      this.erroAoCarregar.set(true);
    } finally {
      this.carregandoPerfil.set(false);
    }
  }
  // Método auxiliar para validar no layout se o menu deve aparecer
  possuiAcessoRota(rota) {
    const rotas = this.rotasPermitidas();
    if (rota === "/operacoes")
      return this.podeOperar();
    return rotas.includes(rota);
  }
  limparSessao() {
    this.produtorAtual.set(null);
    this.carregandoPerfil.set(true);
    this.erroAoCarregar.set(false);
  }
  static \u0275fac = function PessoaService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PessoaService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PessoaService, factory: _PessoaService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PessoaService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  PessoaService
};
//# sourceMappingURL=chunk-FA2XUU27.mjs.map
