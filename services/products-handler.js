require("dotenv").config();
const { readProductCodesFromExcel } = require("./productSyncService");
const { getProductsGroup } = require("./getProdutos");
const {
    authenticateMeliToken,
    authenticateConnectToken,
} = require("./authentications");
const axios = require("axios");

async function syncProductsInMarketplaces(spreadsheetFilePath) {
    productsCodes = await readProductCodesFromExcel(spreadsheetFilePath);

    for (let i = 0; i < productsCodes.length; i++) {
        const codes = productsCodes[i];

        const methodAttributes = {
            iEstReg: 0,
            iCodEmp: 1,
            iCodLinha: 0,
            iCodMon: 0,
            iCodGrupo: 0,
            iCodSubGrupo: 0,
            iNrPac: 1,
            iQtdePac: 1,
            sDataHora: "",
            sTrazerApenasDestaque: "N",
            sTrazerApenasOferta: "N",
            sAplicacao: "",
            sDescricao: "",
            iVmReg: 0,
            iCodMonAplWeb: 0,
            iAnoIni: 0,
            iAnoFim: 0,
            sDescAplWeb: "",
            sNumeroOriginal: "",
            iTipoOrdenar: 2,
            sProdAtivo: "",
            sDataUltimaVenda: "",
            sCodProd: codes.CD_INT,
        };

        const productData = await getProductsGroup(methodAttributes);

        const productSku = productData.cProd;
        const availableStockQuantity = parseInt(productData.SaProd);
        const priceToUpdate = parseFloat(
            (parseFloat(productData.vPreco) * 1.2 + 35).toFixed(2)
        );

        await syncProductStockInMarketplaces(
            codes.CD_MLB,
            productSku,
            availableStockQuantity,
            priceToUpdate
        );
        await sleep(1200);
    }
}

async function updateMeliProductStockAndPrice(mlbCode, quantidade, price) {
    const url = `https://api.mercadolibre.com/items/${mlbCode}`;

    try {
        const ACCESS_TOKEN = await authenticateMeliToken();

        const headers = {
            Authorization: `Bearer ${ACCESS_TOKEN}`,
            "Content-Type": "application/json",
        };

        const data = {
            price: price,
            available_quantity: quantidade,
        };

        console.log(`updating item: ${mlbCode}`);
        await axios.put(url, data, { headers });
        console.log(`Updated item ${mlbCode}`);
    } catch (error) {
        await sleep(1500);
        if (error.response.status == 401 || error.response.status == 429) {
            await updateMeliProductStockAndPrice(itemId, quantidade, price);
        }
    }
}

async function updateStockInConnect(productSku, quantity) {
    const url = process.env.CONNECT_STOCK_UPDATE_URL;

    const data = {
        productId: productSku,
        marketplace: "SHOPEE",
        sellerId: "RODAGDISTRIBUIDORA172",
        baseStock: quantity,
    };

    const accessToken = await authenticateConnectToken();

    const headers = {
        "Content-Type": "application/json",
        Authorization: accessToken,
    };

    try {
        const response = await axios.put(url, data, { headers });
        console.log(JSON.stringify(response));
        console.log("Updated stock in Connect for item:", itemId);
    } catch (error) {
        console.log(error);
    }
}

async function syncProductStockInMarketplaces(
    mlbCode,
    productSku,
    quantity,
    price
) {
    await Promise.all([
        updateMeliProductStockAndPrice(mlbCode, quantity, price),
        updateStockInConnect(productSku, quantity),
    ]);
}

function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

module.exports = syncProductsInMarketplaces;
