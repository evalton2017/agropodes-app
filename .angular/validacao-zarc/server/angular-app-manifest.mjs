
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
      "chunk-KKHQYXBO.js",
      "chunk-N2DTJHHC.js",
      "chunk-KG7NZW5C.js",
      "chunk-R4AHVEMB.js",
      "chunk-AZ5I467C.js",
      "chunk-5AYX7UDH.js",
      "chunk-S2OQDO6A.js",
      "chunk-TEP2EHRR.js",
      "chunk-CGZSHH4Y.js",
      "chunk-LKMTCXJX.js"
    ],
    "route": "/app/consulta-gleba"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-KKHQYXBO.js",
      "chunk-N2DTJHHC.js",
      "chunk-KG7NZW5C.js",
      "chunk-R4AHVEMB.js",
      "chunk-AZ5I467C.js",
      "chunk-5AYX7UDH.js",
      "chunk-S2OQDO6A.js",
      "chunk-GDS4HIFW.js",
      "chunk-RC6QWNRP.js",
      "chunk-LKMTCXJX.js"
    ],
    "route": "/app/cadastro-gleba"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-KKHQYXBO.js",
      "chunk-N2DTJHHC.js",
      "chunk-KG7NZW5C.js",
      "chunk-R4AHVEMB.js",
      "chunk-AZ5I467C.js",
      "chunk-5AYX7UDH.js",
      "chunk-S2OQDO6A.js",
      "chunk-VM57GELK.js",
      "chunk-V2QGQ24S.js",
      "chunk-EHTRKA6I.js"
    ],
    "route": "/app/cadastrar-contestacao/*"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-KKHQYXBO.js",
      "chunk-N2DTJHHC.js",
      "chunk-KG7NZW5C.js",
      "chunk-R4AHVEMB.js",
      "chunk-AZ5I467C.js",
      "chunk-5AYX7UDH.js",
      "chunk-S2OQDO6A.js",
      "chunk-CRWO5N3A.js",
      "chunk-V2QGQ24S.js",
      "chunk-EHTRKA6I.js"
    ],
    "route": "/app/cadastro-contestacao-propriedade/*"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-KKHQYXBO.js",
      "chunk-N2DTJHHC.js",
      "chunk-KG7NZW5C.js",
      "chunk-R4AHVEMB.js",
      "chunk-AZ5I467C.js",
      "chunk-5AYX7UDH.js",
      "chunk-S2OQDO6A.js",
      "chunk-55PVP64P.js",
      "chunk-FG7JAP3V.js",
      "chunk-JFIL4NCW.js"
    ],
    "route": "/app/acompanhamento-contestacao"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-KKHQYXBO.js",
      "chunk-N2DTJHHC.js",
      "chunk-KG7NZW5C.js",
      "chunk-R4AHVEMB.js",
      "chunk-AZ5I467C.js",
      "chunk-5AYX7UDH.js",
      "chunk-S2OQDO6A.js",
      "chunk-DEWPP3DI.js"
    ],
    "route": "/app/consulta-analise-produtor"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-KKHQYXBO.js",
      "chunk-N2DTJHHC.js",
      "chunk-KG7NZW5C.js",
      "chunk-R4AHVEMB.js",
      "chunk-AZ5I467C.js",
      "chunk-5AYX7UDH.js",
      "chunk-S2OQDO6A.js",
      "chunk-6JY5TQKP.js",
      "chunk-O5VF6FU6.js"
    ],
    "route": "/app/atestados-produtor"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-KKHQYXBO.js",
      "chunk-N2DTJHHC.js",
      "chunk-KG7NZW5C.js",
      "chunk-R4AHVEMB.js",
      "chunk-AZ5I467C.js",
      "chunk-5AYX7UDH.js",
      "chunk-S2OQDO6A.js",
      "chunk-SWXKW746.js",
      "chunk-JFIL4NCW.js"
    ],
    "route": "/app/relatorio-detalhe-car"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-KKHQYXBO.js",
      "chunk-N2DTJHHC.js",
      "chunk-KG7NZW5C.js",
      "chunk-R4AHVEMB.js",
      "chunk-AZ5I467C.js",
      "chunk-5AYX7UDH.js",
      "chunk-S2OQDO6A.js",
      "chunk-SZR2Q77R.js",
      "chunk-S6PJUJMH.js"
    ],
    "route": "/app/glebas"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-7HEP7PIO.js",
      "chunk-N2DTJHHC.js",
      "chunk-GDTH357I.js"
    ],
    "route": "/app/glebas/detalhe/*"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-KKHQYXBO.js",
      "chunk-N2DTJHHC.js",
      "chunk-KG7NZW5C.js",
      "chunk-R4AHVEMB.js",
      "chunk-AZ5I467C.js",
      "chunk-5AYX7UDH.js",
      "chunk-S2OQDO6A.js",
      "chunk-UO5FA5TY.js",
      "chunk-M5BMFT4D.js",
      "chunk-FHFHFPOE.js"
    ],
    "route": "/app/caderno-campo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-KKHQYXBO.js",
      "chunk-N2DTJHHC.js",
      "chunk-KG7NZW5C.js",
      "chunk-R4AHVEMB.js",
      "chunk-AZ5I467C.js",
      "chunk-5AYX7UDH.js",
      "chunk-S2OQDO6A.js",
      "chunk-FWI2RPJL.js",
      "chunk-KGBXO2IO.js"
    ],
    "route": "/app/verificacao-agricola"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-KKHQYXBO.js",
      "chunk-N2DTJHHC.js",
      "chunk-KG7NZW5C.js",
      "chunk-R4AHVEMB.js",
      "chunk-AZ5I467C.js",
      "chunk-5AYX7UDH.js",
      "chunk-S2OQDO6A.js",
      "chunk-DNTDE5GL.js",
      "chunk-CGZSHH4Y.js",
      "chunk-LKMTCXJX.js"
    ],
    "route": "/app/contestacao-produtor"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-KKHQYXBO.js",
      "chunk-N2DTJHHC.js",
      "chunk-KG7NZW5C.js",
      "chunk-R4AHVEMB.js",
      "chunk-AZ5I467C.js",
      "chunk-5AYX7UDH.js",
      "chunk-S2OQDO6A.js",
      "chunk-LXWU4OEA.js",
      "chunk-RC6QWNRP.js",
      "chunk-PC7ZHN22.js"
    ],
    "route": "/app/contestacao-propriedade"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-KKHQYXBO.js",
      "chunk-N2DTJHHC.js",
      "chunk-KG7NZW5C.js",
      "chunk-R4AHVEMB.js",
      "chunk-AZ5I467C.js",
      "chunk-5AYX7UDH.js",
      "chunk-S2OQDO6A.js",
      "chunk-RHFRIWGO.js"
    ],
    "route": "/app/multas-produtor"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-KKHQYXBO.js",
      "chunk-N2DTJHHC.js",
      "chunk-KG7NZW5C.js",
      "chunk-R4AHVEMB.js",
      "chunk-AZ5I467C.js",
      "chunk-5AYX7UDH.js",
      "chunk-S2OQDO6A.js",
      "chunk-76ZSJMYS.js"
    ],
    "route": "/app/pagamento-podutor"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-KKHQYXBO.js",
      "chunk-N2DTJHHC.js",
      "chunk-KG7NZW5C.js",
      "chunk-R4AHVEMB.js",
      "chunk-AZ5I467C.js",
      "chunk-5AYX7UDH.js",
      "chunk-S2OQDO6A.js"
    ],
    "route": "/app/propriedades"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-VTDQPZTE.js",
      "chunk-N2DTJHHC.js",
      "chunk-B5EC7JXX.js",
      "chunk-FHFHFPOE.js",
      "chunk-AZ5I467C.js",
      "chunk-RC6QWNRP.js",
      "chunk-S2OQDO6A.js",
      "chunk-JFIL4NCW.js"
    ],
    "route": "/app/operacoes"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-VTDQPZTE.js",
      "chunk-N2DTJHHC.js",
      "chunk-GRDXXIFB.js"
    ],
    "route": "/app/relatorios-analista"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-VTDQPZTE.js",
      "chunk-N2DTJHHC.js",
      "chunk-TXP4XLSF.js",
      "chunk-FG7JAP3V.js",
      "chunk-EHTRKA6I.js"
    ],
    "route": "/app/contestacao-analista"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-VTDQPZTE.js",
      "chunk-N2DTJHHC.js",
      "chunk-N626S3JZ.js",
      "chunk-FG7JAP3V.js",
      "chunk-EHTRKA6I.js"
    ],
    "route": "/app/aprovacoes"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-VTDQPZTE.js",
      "chunk-N2DTJHHC.js",
      "chunk-Q3D2REVQ.js",
      "chunk-S6PJUJMH.js",
      "chunk-M5BMFT4D.js",
      "chunk-FHFHFPOE.js",
      "chunk-KGBXO2IO.js"
    ],
    "route": "/app/monitoramento-clima"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-VTDQPZTE.js",
      "chunk-N2DTJHHC.js",
      "chunk-26SSU3C2.js",
      "chunk-O5VF6FU6.js"
    ],
    "route": "/app/relatorio-contestaca"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-7HEP7PIO.js",
      "chunk-N2DTJHHC.js",
      "chunk-NR5UUAPL.js"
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
    'index.csr.html': {size: 1324, hash: 'f2b993ecef561b80c93aed7e41cb2716fb4d67ed3437e587c0fb91a146f6b5a2', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1864, hash: 'b3b3cc7bf6756d8cb48ad6874633d6f4989df851a6c029e7baebe2fbf769c0a2', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'home/index.html': {size: 176186, hash: 'c0736365ee6b8fdb72a9464c95bc81da4c82b4c8c903440bc1ef81168b6f4b4b', text: () => import('./assets-chunks/home_index_html.mjs').then(m => m.default)}
  },
};
