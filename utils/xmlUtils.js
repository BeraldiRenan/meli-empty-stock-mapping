const xml2js = require("xml2js");


const cleanXML = (xmlString) => {
  if (typeof xmlString !== 'string') return '';
  return xmlString.replace(/&(?!(amp|lt|gt|quot|apos);)/g, "&amp;");
};

const convertXMLtoJSON = async (xmlString) => {
  const cleanXmlString = cleanXML(xmlString);
  
  const parser = new xml2js.Parser({ explicitArray: false, trim: true });

  return new Promise((resolve, reject) => {
    parser.parseString(cleanXmlString, (err, jsonResult) => {
      if (err) return reject(new Error("Error on converting the XML to JSON."));
      resolve(jsonResult);
    });
  });
};

module.exports = { convertXMLtoJSON };