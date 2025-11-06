/**
 * COPYRIGHT 2024 - CompreSuaPeça
 * All rights reserved
 */

/**
 * This function calculates the total number of packages, dividing the total number of products by
 * the quantity of products per package.
 *
 * @param {number} totalProductsQuantity Total number of product's packages that will be separated
 * @param {number} productQuantityPerPackage Quantity of products that will be inside of each package
 *
 * @returns {number} The total number of packages divided equally
 */
const divideProductsByPackages = (
  totalProductsQuantity,
  productQuantityPerPackage
) => {
  let totalPackagesQuantity = totalProductsQuantity / productQuantityPerPackage;

  // If there is decimals in the total groups quantity, remove the decimals and add one more
  totalPackagesQuantity =
    totalPackagesQuantity % 1 != 0
      ? Math.floor(totalPackagesQuantity + 1)
      : totalPackagesQuantity;

  return totalPackagesQuantity;
};

module.exports = { divideProductsByPackages };
