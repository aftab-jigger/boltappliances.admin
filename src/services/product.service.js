import { mockProducts } from "@/mock/products";

// Simulated in-memory data store (mock only, no Firebase yet).
let products = [...mockProducts];

const simulateDelay = (data, delay = 300) =>
  new Promise((resolve) => {
    setTimeout(() => resolve(data), delay);
  });

async function getProducts() {
  return simulateDelay([...products]);
}

async function getProductById(id) {
  const product = products.find((item) => item.id === id);

  return simulateDelay(product ?? null);
}

async function createProduct(product) {
  const newProduct = {
    id: String(Date.now()),
    ...product,
  };

  products = [...products, newProduct];

  return simulateDelay(newProduct);
}

async function updateProduct(id, product) {
  let updatedProduct = null;

  products = products.map((item) => {
    if (item.id === id) {
      updatedProduct = { ...item, ...product, id };
      return updatedProduct;
    }

    return item;
  });

  return simulateDelay(updatedProduct);
}

async function deleteProduct(id) {
  products = products.filter((item) => item.id !== id);

  return simulateDelay({ id });
}

const productService = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};

export default productService;
