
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
      "chunk-XDKZ2AEW.js",
      "chunk-G7VN2MUH.js",
      "chunk-YCM65GCM.js",
      "chunk-OVSP22M5.js",
      "chunk-OSNKW253.js",
      "chunk-VY7INZAZ.js",
      "chunk-CIHTE5HR.js",
      "chunk-GESZVZU4.js",
      "chunk-7FHZJRT7.js",
      "chunk-4EVEJ6RK.js"
    ],
    "route": "/app/consulta-gleba"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-XDKZ2AEW.js",
      "chunk-G7VN2MUH.js",
      "chunk-YCM65GCM.js",
      "chunk-OVSP22M5.js",
      "chunk-OSNKW253.js",
      "chunk-VY7INZAZ.js",
      "chunk-CIHTE5HR.js",
      "chunk-QQA6LVWB.js",
      "chunk-O3JYZ24E.js",
      "chunk-4EVEJ6RK.js"
    ],
    "route": "/app/cadastro-gleba"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-XDKZ2AEW.js",
      "chunk-G7VN2MUH.js",
      "chunk-YCM65GCM.js",
      "chunk-OVSP22M5.js",
      "chunk-OSNKW253.js",
      "chunk-VY7INZAZ.js",
      "chunk-CIHTE5HR.js",
      "chunk-EKGKA3DP.js",
      "chunk-UCE3A5Y6.js",
      "chunk-JO2HHLFW.js"
    ],
    "route": "/app/cadastrar-contestacao/*"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-XDKZ2AEW.js",
      "chunk-G7VN2MUH.js",
      "chunk-YCM65GCM.js",
      "chunk-OVSP22M5.js",
      "chunk-OSNKW253.js",
      "chunk-VY7INZAZ.js",
      "chunk-CIHTE5HR.js",
      "chunk-WDNSZTUD.js",
      "chunk-UCE3A5Y6.js",
      "chunk-JO2HHLFW.js"
    ],
    "route": "/app/cadastro-contestacao-propriedade/*"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-XDKZ2AEW.js",
      "chunk-G7VN2MUH.js",
      "chunk-YCM65GCM.js",
      "chunk-OVSP22M5.js",
      "chunk-OSNKW253.js",
      "chunk-VY7INZAZ.js",
      "chunk-CIHTE5HR.js",
      "chunk-FJFL5IQO.js",
      "chunk-WC2WZNL3.js",
      "chunk-7FUXCZXI.js"
    ],
    "route": "/app/acompanhamento-contestacao"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-XDKZ2AEW.js",
      "chunk-G7VN2MUH.js",
      "chunk-YCM65GCM.js",
      "chunk-OVSP22M5.js",
      "chunk-OSNKW253.js",
      "chunk-VY7INZAZ.js",
      "chunk-CIHTE5HR.js",
      "chunk-Q6HNKFDG.js"
    ],
    "route": "/app/consulta-analise-produtor"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-XDKZ2AEW.js",
      "chunk-G7VN2MUH.js",
      "chunk-YCM65GCM.js",
      "chunk-OVSP22M5.js",
      "chunk-OSNKW253.js",
      "chunk-VY7INZAZ.js",
      "chunk-CIHTE5HR.js",
      "chunk-5NUU2JFM.js",
      "chunk-CP3RFSKB.js"
    ],
    "route": "/app/atestados-produtor"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-XDKZ2AEW.js",
      "chunk-G7VN2MUH.js",
      "chunk-YCM65GCM.js",
      "chunk-OVSP22M5.js",
      "chunk-OSNKW253.js",
      "chunk-VY7INZAZ.js",
      "chunk-CIHTE5HR.js",
      "chunk-H7YVMFZW.js",
      "chunk-7FUXCZXI.js"
    ],
    "route": "/app/relatorio-detalhe-car"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-XDKZ2AEW.js",
      "chunk-G7VN2MUH.js",
      "chunk-YCM65GCM.js",
      "chunk-OVSP22M5.js",
      "chunk-OSNKW253.js",
      "chunk-VY7INZAZ.js",
      "chunk-CIHTE5HR.js",
      "chunk-V6ITNYXU.js",
      "chunk-2WFVI7LN.js"
    ],
    "route": "/app/glebas"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-4LLUOA5D.js",
      "chunk-G7VN2MUH.js",
      "chunk-I3CMF7Z2.js"
    ],
    "route": "/app/glebas/detalhe/*"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-XDKZ2AEW.js",
      "chunk-G7VN2MUH.js",
      "chunk-YCM65GCM.js",
      "chunk-OVSP22M5.js",
      "chunk-OSNKW253.js",
      "chunk-VY7INZAZ.js",
      "chunk-CIHTE5HR.js",
      "chunk-M2XOAE6C.js",
      "chunk-ST3IRLAF.js",
      "chunk-XEU5XOG2.js"
    ],
    "route": "/app/caderno-campo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-XDKZ2AEW.js",
      "chunk-G7VN2MUH.js",
      "chunk-YCM65GCM.js",
      "chunk-OVSP22M5.js",
      "chunk-OSNKW253.js",
      "chunk-VY7INZAZ.js",
      "chunk-CIHTE5HR.js",
      "chunk-V37ETG34.js",
      "chunk-ACBFTMOU.js"
    ],
    "route": "/app/verificacao-agricola"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-XDKZ2AEW.js",
      "chunk-G7VN2MUH.js",
      "chunk-YCM65GCM.js",
      "chunk-OVSP22M5.js",
      "chunk-OSNKW253.js",
      "chunk-VY7INZAZ.js",
      "chunk-CIHTE5HR.js",
      "chunk-NNVKFS6U.js",
      "chunk-7FHZJRT7.js",
      "chunk-4EVEJ6RK.js"
    ],
    "route": "/app/contestacao-produtor"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-XDKZ2AEW.js",
      "chunk-G7VN2MUH.js",
      "chunk-YCM65GCM.js",
      "chunk-OVSP22M5.js",
      "chunk-OSNKW253.js",
      "chunk-VY7INZAZ.js",
      "chunk-CIHTE5HR.js",
      "chunk-3DIFSSDV.js",
      "chunk-O3JYZ24E.js",
      "chunk-PC7ZHN22.js"
    ],
    "route": "/app/contestacao-propriedade"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-XDKZ2AEW.js",
      "chunk-G7VN2MUH.js",
      "chunk-YCM65GCM.js",
      "chunk-OVSP22M5.js",
      "chunk-OSNKW253.js",
      "chunk-VY7INZAZ.js",
      "chunk-CIHTE5HR.js",
      "chunk-TIACRNA3.js"
    ],
    "route": "/app/multas-produtor"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-XDKZ2AEW.js",
      "chunk-G7VN2MUH.js",
      "chunk-YCM65GCM.js",
      "chunk-OVSP22M5.js",
      "chunk-OSNKW253.js",
      "chunk-VY7INZAZ.js",
      "chunk-CIHTE5HR.js",
      "chunk-UXEBDTMS.js"
    ],
    "route": "/app/pagamento-podutor"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-XDKZ2AEW.js",
      "chunk-G7VN2MUH.js",
      "chunk-YCM65GCM.js",
      "chunk-OVSP22M5.js",
      "chunk-OSNKW253.js",
      "chunk-VY7INZAZ.js",
      "chunk-CIHTE5HR.js"
    ],
    "route": "/app/propriedades"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BTSIBYFI.js",
      "chunk-G7VN2MUH.js",
      "chunk-RCD25F6R.js",
      "chunk-XEU5XOG2.js",
      "chunk-OSNKW253.js",
      "chunk-O3JYZ24E.js",
      "chunk-CIHTE5HR.js",
      "chunk-7FUXCZXI.js"
    ],
    "route": "/app/operacoes"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BTSIBYFI.js",
      "chunk-G7VN2MUH.js",
      "chunk-ORMDSY4E.js"
    ],
    "route": "/app/relatorios-analista"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BTSIBYFI.js",
      "chunk-G7VN2MUH.js",
      "chunk-O7HTHDLV.js",
      "chunk-WC2WZNL3.js",
      "chunk-JO2HHLFW.js"
    ],
    "route": "/app/contestacao-analista"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BTSIBYFI.js",
      "chunk-G7VN2MUH.js",
      "chunk-XGWXZCJS.js",
      "chunk-WC2WZNL3.js",
      "chunk-JO2HHLFW.js"
    ],
    "route": "/app/aprovacoes"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BTSIBYFI.js",
      "chunk-G7VN2MUH.js",
      "chunk-645OGABT.js",
      "chunk-2WFVI7LN.js",
      "chunk-ST3IRLAF.js",
      "chunk-XEU5XOG2.js",
      "chunk-ACBFTMOU.js"
    ],
    "route": "/app/monitoramento-clima"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BTSIBYFI.js",
      "chunk-G7VN2MUH.js",
      "chunk-NG3COIHI.js",
      "chunk-CP3RFSKB.js"
    ],
    "route": "/app/relatorio-contestaca"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-4LLUOA5D.js",
      "chunk-G7VN2MUH.js",
      "chunk-Q2CR44BS.js"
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
    'index.csr.html': {size: 1324, hash: '147aa26a78346a6923803e6a002e0d4b8d6827b8fcce26d5bbadb77e9999e575', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1864, hash: 'dbff8d47f3f00b316c19ec5109fa00ca55dab3cd38ca3840506047498f691ac0', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'home/index.html': {size: 176186, hash: '9a636905e8d963ebdd9ce1dede5b6faea449ca7c71fe75f0cc78ccb808c4e82b', text: () => import('./assets-chunks/home_index_html.mjs').then(m => m.default)}
  },
};
