
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: false,
  baseHref: '/app/',
  locale: undefined,
  routes: [
  {
    "renderMode": 0,
    "redirectTo": "/app/home",
    "route": "/app"
  },
  {
    "renderMode": 2,
    "route": "/app/home"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-34HIXLK6.js",
      "chunk-IR2FFDNO.js",
      "chunk-CDDZB7ZC.js",
      "chunk-OOW6ZNYI.js",
      "chunk-AG5CRLX7.js",
      "chunk-266NV3JA.js",
      "chunk-4BIQPDL5.js",
      "chunk-OVBO3N73.js",
      "chunk-VW67OKWR.js",
      "chunk-BTIW2H77.js"
    ],
    "route": "/app/consulta-gleba"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-34HIXLK6.js",
      "chunk-IR2FFDNO.js",
      "chunk-CDDZB7ZC.js",
      "chunk-OOW6ZNYI.js",
      "chunk-AG5CRLX7.js",
      "chunk-266NV3JA.js",
      "chunk-4BIQPDL5.js",
      "chunk-JCCSTP7H.js",
      "chunk-NIORWC2K.js",
      "chunk-BTIW2H77.js"
    ],
    "route": "/app/cadastro-gleba"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-34HIXLK6.js",
      "chunk-IR2FFDNO.js",
      "chunk-CDDZB7ZC.js",
      "chunk-OOW6ZNYI.js",
      "chunk-AG5CRLX7.js",
      "chunk-266NV3JA.js",
      "chunk-4BIQPDL5.js",
      "chunk-WZH2ZYW2.js",
      "chunk-XSJWS62W.js",
      "chunk-P4UL2B2I.js"
    ],
    "route": "/app/cadastrar-contestacao/*"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-34HIXLK6.js",
      "chunk-IR2FFDNO.js",
      "chunk-CDDZB7ZC.js",
      "chunk-OOW6ZNYI.js",
      "chunk-AG5CRLX7.js",
      "chunk-266NV3JA.js",
      "chunk-4BIQPDL5.js",
      "chunk-7EJ2PSBD.js",
      "chunk-XSJWS62W.js",
      "chunk-P4UL2B2I.js"
    ],
    "route": "/app/cadastro-contestacao-propriedade/*"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-34HIXLK6.js",
      "chunk-IR2FFDNO.js",
      "chunk-CDDZB7ZC.js",
      "chunk-OOW6ZNYI.js",
      "chunk-AG5CRLX7.js",
      "chunk-266NV3JA.js",
      "chunk-4BIQPDL5.js",
      "chunk-ER6PNSLF.js",
      "chunk-U7SWQOPS.js",
      "chunk-NCWW2E6N.js"
    ],
    "route": "/app/acompanhamento-contestacao"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-34HIXLK6.js",
      "chunk-IR2FFDNO.js",
      "chunk-CDDZB7ZC.js",
      "chunk-OOW6ZNYI.js",
      "chunk-AG5CRLX7.js",
      "chunk-266NV3JA.js",
      "chunk-4BIQPDL5.js",
      "chunk-74GFYOMA.js"
    ],
    "route": "/app/consulta-analise-produtor"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-34HIXLK6.js",
      "chunk-IR2FFDNO.js",
      "chunk-CDDZB7ZC.js",
      "chunk-OOW6ZNYI.js",
      "chunk-AG5CRLX7.js",
      "chunk-266NV3JA.js",
      "chunk-4BIQPDL5.js",
      "chunk-6GQWPTUN.js",
      "chunk-X3LK7GJ6.js"
    ],
    "route": "/app/atestados-produtor"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-34HIXLK6.js",
      "chunk-IR2FFDNO.js",
      "chunk-CDDZB7ZC.js",
      "chunk-OOW6ZNYI.js",
      "chunk-AG5CRLX7.js",
      "chunk-266NV3JA.js",
      "chunk-4BIQPDL5.js",
      "chunk-LYZ4H2QF.js",
      "chunk-NCWW2E6N.js"
    ],
    "route": "/app/relatorio-detalhe-car"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-34HIXLK6.js",
      "chunk-IR2FFDNO.js",
      "chunk-CDDZB7ZC.js",
      "chunk-OOW6ZNYI.js",
      "chunk-AG5CRLX7.js",
      "chunk-266NV3JA.js",
      "chunk-4BIQPDL5.js",
      "chunk-Z3N45QQF.js",
      "chunk-DEB7K3VU.js"
    ],
    "route": "/app/glebas"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-52W3IQUB.js",
      "chunk-IR2FFDNO.js",
      "chunk-QXGUSJGK.js"
    ],
    "route": "/app/glebas/detalhe/*"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-34HIXLK6.js",
      "chunk-IR2FFDNO.js",
      "chunk-CDDZB7ZC.js",
      "chunk-OOW6ZNYI.js",
      "chunk-AG5CRLX7.js",
      "chunk-266NV3JA.js",
      "chunk-4BIQPDL5.js",
      "chunk-KSWGVX7T.js",
      "chunk-5W465FER.js",
      "chunk-MJYYWB5R.js"
    ],
    "route": "/app/caderno-campo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-34HIXLK6.js",
      "chunk-IR2FFDNO.js",
      "chunk-CDDZB7ZC.js",
      "chunk-OOW6ZNYI.js",
      "chunk-AG5CRLX7.js",
      "chunk-266NV3JA.js",
      "chunk-4BIQPDL5.js",
      "chunk-WDR3PNLB.js",
      "chunk-65YAP5NQ.js"
    ],
    "route": "/app/verificacao-agricola"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-34HIXLK6.js",
      "chunk-IR2FFDNO.js",
      "chunk-CDDZB7ZC.js",
      "chunk-OOW6ZNYI.js",
      "chunk-AG5CRLX7.js",
      "chunk-266NV3JA.js",
      "chunk-4BIQPDL5.js",
      "chunk-UNXCZQNS.js",
      "chunk-VW67OKWR.js",
      "chunk-BTIW2H77.js"
    ],
    "route": "/app/contestacao-produtor"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-34HIXLK6.js",
      "chunk-IR2FFDNO.js",
      "chunk-CDDZB7ZC.js",
      "chunk-OOW6ZNYI.js",
      "chunk-AG5CRLX7.js",
      "chunk-266NV3JA.js",
      "chunk-4BIQPDL5.js",
      "chunk-BHQQZCJA.js",
      "chunk-NIORWC2K.js",
      "chunk-PC7ZHN22.js"
    ],
    "route": "/app/contestacao-propriedade"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-34HIXLK6.js",
      "chunk-IR2FFDNO.js",
      "chunk-CDDZB7ZC.js",
      "chunk-OOW6ZNYI.js",
      "chunk-AG5CRLX7.js",
      "chunk-266NV3JA.js",
      "chunk-4BIQPDL5.js",
      "chunk-WYRXK272.js"
    ],
    "route": "/app/multas-produtor"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-34HIXLK6.js",
      "chunk-IR2FFDNO.js",
      "chunk-CDDZB7ZC.js",
      "chunk-OOW6ZNYI.js",
      "chunk-AG5CRLX7.js",
      "chunk-266NV3JA.js",
      "chunk-4BIQPDL5.js",
      "chunk-3V7TC4N5.js"
    ],
    "route": "/app/pagamento-podutor"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-34HIXLK6.js",
      "chunk-IR2FFDNO.js",
      "chunk-CDDZB7ZC.js",
      "chunk-OOW6ZNYI.js",
      "chunk-AG5CRLX7.js",
      "chunk-266NV3JA.js",
      "chunk-4BIQPDL5.js"
    ],
    "route": "/app/propriedades"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-IP23ZZIE.js",
      "chunk-IR2FFDNO.js",
      "chunk-3CVGSS6Y.js",
      "chunk-MJYYWB5R.js",
      "chunk-AG5CRLX7.js",
      "chunk-NIORWC2K.js",
      "chunk-4BIQPDL5.js",
      "chunk-NCWW2E6N.js"
    ],
    "route": "/app/operacoes"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-IP23ZZIE.js",
      "chunk-IR2FFDNO.js",
      "chunk-ORMDSY4E.js"
    ],
    "route": "/app/relatorios-analista"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-IP23ZZIE.js",
      "chunk-IR2FFDNO.js",
      "chunk-NXR5EQNY.js",
      "chunk-U7SWQOPS.js",
      "chunk-P4UL2B2I.js"
    ],
    "route": "/app/contestacao-analista"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-IP23ZZIE.js",
      "chunk-IR2FFDNO.js",
      "chunk-6ABEQZK2.js",
      "chunk-U7SWQOPS.js",
      "chunk-P4UL2B2I.js"
    ],
    "route": "/app/aprovacoes"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-IP23ZZIE.js",
      "chunk-IR2FFDNO.js",
      "chunk-RJZRY7KK.js",
      "chunk-DEB7K3VU.js",
      "chunk-5W465FER.js",
      "chunk-MJYYWB5R.js",
      "chunk-65YAP5NQ.js"
    ],
    "route": "/app/monitoramento-clima"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-IP23ZZIE.js",
      "chunk-IR2FFDNO.js",
      "chunk-Q65XZXZM.js",
      "chunk-X3LK7GJ6.js"
    ],
    "route": "/app/relatorio-contestaca"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-52W3IQUB.js",
      "chunk-IR2FFDNO.js",
      "chunk-JQNKZGVI.js"
    ],
    "route": "/app/consulta-car"
  },
  {
    "renderMode": 0,
    "route": "/app/cadastrar-usuario"
  },
  {
    "renderMode": 0,
    "route": "/app/acesso-negado"
  },
  {
    "renderMode": 0,
    "redirectTo": "/app/home",
    "route": "/app/**"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 1324, hash: 'c3080d3688f2cd2f68672780277269c3a407fc13853ea2045295562b35e6d59e', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1864, hash: '2b7cd57c76c559ffd3ec78cc68bfae2b3fb4f0bbc7b6b143a1c43b950c9330c1', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'home/index.html': {size: 176186, hash: '0c7c7ac90e17ce4939bf1752d240a891566fd73824eb9f7bc9ca965e23662940', text: () => import('./assets-chunks/home_index_html.mjs').then(m => m.default)}
  },
};
