import ProductData from "./ProductData.mjs";

import { getParam } from "./utils.mjs";

const dataSource = new ProductData();

const productId =
  getParam("product");

async function renderProduct() {

  const product =
    await dataSource.findProductById(
      productId
    );

  document.querySelector(
    ".product-brand"
  ).innerHTML =
    product.Brand.Name;

  document.querySelector(
    ".product-title"
  ).innerHTML =
    product.Name;

  document.querySelector(
    ".product-image"
  ).src =
    product.Images.PrimaryLarge;

  document.querySelector(
    ".product-card__price"
  ).innerHTML =
    `$${product.FinalPrice}`;

  document.querySelector(
    ".product__color"
  ).innerHTML =
    product.Colors[0].ColorName;

  document.querySelector(
    ".product__description"
  ).innerHTML =
    product.DescriptionHtmlSimple;

  document
    .getElementById("addToCart")
    .dataset.id = product.Id;
}

renderProduct();