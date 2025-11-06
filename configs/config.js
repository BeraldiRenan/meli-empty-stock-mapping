/**
 * COPYRIGHT 2024 - CompreSuaPeça
 * All rights reserved
 */

module.exports = {
  WSDL_URL:
    "http://rodagdp.ddns.com.br:8484/wsVillatore/wsServicesVendasCompreSuaPeca.exe/wsdl/IwsServicesVendas",

  // WSDL_URL:
  //   "http://179.234.1.53:8484/wsVillatore/wsServicesVendas_LiderAuto.exe/wsdl/IwsServicesVendas",

  getProdutosMethod: "getProdutos",

  getTotProdutosMethod: "getTotProdutos",

  totalProductsParams: {
    iCodEmp: 0,
  },

  productsGetterParams: {
    iCodEmp: 1,
    iNrPac: 1,
    iQtdePac: 1,
    sProdAtivo: "A",
  },
};
