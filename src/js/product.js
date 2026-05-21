import {
  getLocalStorage,
  setLocalStorage,
  loadHeaderFooter,
  getParam
} from "./utils.mjs";

import ProductData from "./ProductData.mjs";

loadHeaderFooter();

const dataSource = new ProductData();

function addProductToCart(product) {

  let cartItems =
    getLocalStorage("so-cart") || [];

  cartItems.push(product);

  setLocalStorage(
    "so-cart",
    cartItems
  );
}

async function addToCartHandler(e) {

  const product =
    await dataSource.findProductById(
      e.target.dataset.id
    );

  addProductToCart(product);
}

document
  .getElementById("addToCart")
  .addEventListener(
    "click",
    addToCartHandler
  );