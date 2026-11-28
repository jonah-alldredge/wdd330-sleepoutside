import {alertMessage, getLocalStorage, setLocalStorage, getParam, loadHeaderFooter} from './utils.mjs';
import ExternalServices from './ExternalServices.mjs';
import ProductDetails from './ProductDetails.mjs';


const dataSource = new ExternalServices();

function addProductToCart(product) {
  const cart = getLocalStorage('so-cart');
  setLocalStorage('so-cart', [
    ...(Array.isArray(cart) ? cart : [cart]),
      product,
  ]);
  alertMessage(`${product.Name} was added to your cart.`, false);
}

async function addToCartHandler(e) {
  const product = await dataSource.findProductById(e.id);
  addProductToCart(product);
}


const productId = getParam('product');
const product = new ProductDetails(productId, dataSource);
document.getElementById('addToCart');
product.init();

loadHeaderFooter();