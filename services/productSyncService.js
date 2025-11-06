const XLSX = require("xlsx");

/**
 * Lê uma planilha Excel (.xlsx) e retorna um array de objetos.
 * Cada objeto terá as chaves do cabeçalho da planilha.
 *
 * Ex.: { CD_MLB: 'MLB2694957216', CD_INT: '20877958-OP', CD_SKU: 69642 }
 *
 * @param {string} filePath - Caminho do arquivo Excel
 * @returns {Promise<Array<Object>>}
 */
async function readProductCodesFromExcel(filePath) {
  const workbook = XLSX.readFile(filePath);

  const sheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[sheetName];

  const rows = XLSX.utils.sheet_to_json(sheet);

  return rows;
}

module.exports = {
  readProductCodesFromExcel,
};
