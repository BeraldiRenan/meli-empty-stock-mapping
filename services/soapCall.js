/**
 * COPYRIGHT 2025 - CompreSuaPeça
 * All rights reserved
 */

const soap = require("soap");

/**
 * Call a SOAP method with the provided WSDL URL, method name, and parameters.
 *
 * @param {string} wsdlUrl The WSDL URL to create the SOAP client
 * @param {string} methodName The method name to call
 * @param {Object} params The parameters to pass to the method
 *
 * @returns {Promise<Object>} The result of the SOAP method
 */
async function callSoapMethod(wsdlUrl, methodName, params) {
  return new Promise((resolve, reject) => {
    // Create a SOAP client with the provided WSDL
    soap.createClient(wsdlUrl, (error, client) => {
      if (error) {
        return reject(new Error(`Error on creating the SOAP client: ${error}`));
      }

      // Call the method with the provided params
      client[methodName](params, (error, result) => {
        if (error) {
          return reject(
            new Error(`Error on calling the SOAP method: ${error}`)
          );
        }

        // Extract the fields from the SOAP response
        const returnedFields = result?.return?.["$value"];

        if (!returnedFields) {
          return reject(
            new Error(`Error on getting the fields from the SOAP response`)
          );
        }

        resolve(returnedFields);
      });
    });
  });
}

module.exports = callSoapMethod;
