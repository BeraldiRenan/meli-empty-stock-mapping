const syncProductsInMarketplaces = require("./services/products-handler");

(async function main() {
    console.log("======================================");
    console.log("INICIANDO BUSCA DE PRODUTOS A PARTIR DE PLANILHA");
    console.log("======================================");

    try {
        const INPUT_FILE = "./relacao-meli-villatore-rodag.xlsx";

        await syncProductsInMarketplaces(INPUT_FILE);
    } catch (error) {
        console.error(`\nERRO FATAL NO PROCESSO: ${error.message}`);
    }

    console.log("\n======================================");
    console.log("PROCESSO FINALIZADO");
    console.log("======================================");
})();
