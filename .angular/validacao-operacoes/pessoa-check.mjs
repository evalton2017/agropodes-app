var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __decorateClass = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp(target, key, result);
  return result;
};

// src/app/service/pessoa.service.ts
import { inject, Injectable, signal, computed } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { firstValueFrom } from "rxjs";
import Keycloak from "keycloak-js";

// src/environments/environment.ts
var keycloakConfig = {
  url: "https://auth-dev.ekd-tec.com.br",
  realm: "EKD-TEC",
  clientId: "agroprodes_app"
};
var environment = {
  versao: "1.0.0",
  production: true,
  url: "https://dev.agroprodes.com.br/agroprodes/api/v1",
  urlProc: "https://dev.agroprodes.com.br/api/v1",
  keycloakConfig,
  postLogoutRedirectUri: "https://dev.agroprodes.com.br/app/",
  redirectUri: "https://dev.agroprodes.com.br/app/home",
  cleanUrl: "https://dev.agroprodes.com.br/app/silent-check-sso.html"
};

// src/app/service/pessoa.service.ts
var PessoaService = class {
  http = inject(HttpClient);
  // Signal que guardará os dados do usuário/produtor logado
  produtorAtual = signal(null);
  carregandoPerfil = signal(true);
  erroAoCarregar = signal(false);
  // Computed úteis para o Layout e Proteção de Rotas
  keycloak = inject(Keycloak);
  podeOperar = computed(() => {
    const pessoa = this.produtorAtual();
    return !!this.keycloak.authenticated && (this.keycloak.hasRealmRole("USER_ADMIN") || this.keycloak.hasResourceRole("USER_ADMIN", environment.keycloakConfig.clientId)) && pessoa?.ativo === true && pessoa.tipo === "ADMIN" && pessoa.perfil?.tipoBase === "ADMIN" && this.rotasPermitidas().includes("/operacoes");
  });
  perfilUsuario = computed(() => this.produtorAtual()?.perfil?.codigo || null);
  tipoUsuario = computed(() => this.produtorAtual()?.tipo || null);
  // 🟢 COMPUTED ADICIONADOS: Acesso direto ao ID do produtor em qualquer componente
  idProdutorLogado = computed(() => this.produtorAtual()?.id ?? null);
  possuiProdutorLogado = computed(() => this.idProdutorLogado() !== null);
  // Verifica se o usuário tem acesso a uma rota específica com base nos módulos da API
  rotasPermitidas = computed(() => {
    const pessoa = this.produtorAtual();
    const modulos = pessoa?.perfil?.modulos ?? pessoa?.modulosPermitidos ?? [];
    return modulos.map((m) => m.chaveRota);
  });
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
    if (rota === "/operacoes") return this.podeOperar();
    return rotas.includes(rota);
  }
  limparSessao() {
    this.produtorAtual.set(null);
    this.carregandoPerfil.set(true);
    this.erroAoCarregar.set(false);
  }
};
PessoaService = __decorateClass([
  Injectable({
    providedIn: "root"
  })
], PessoaService);
export {
  PessoaService
};
