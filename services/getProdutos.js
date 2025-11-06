const { WSDL_URL, getProdutosMethod } = require("../configs/config");
const callSoapMethod = require("./soapCall");
const { convertXMLtoJSON } = require("../utils/xmlUtils");

const getProductsGroup = async (getProdutosParams) => {
  try {
    const xmlProducts = await callSoapMethod(
      WSDL_URL,
      getProdutosMethod,
      getProdutosParams
    );

    const jsonData = await convertXMLtoJSON(xmlProducts);

    const productDataUnprocessed = jsonData.infProd?.Prod;

    if (!productDataUnprocessed) {
      throw new Error("There is no product data");
    }

    return productDataUnprocessed;
  } catch (error) {
    throw new Error(
      `Error on calling the method getProdutos: ${error.message}`
    );
  }
};

module.exports = { getProductsGroup };
