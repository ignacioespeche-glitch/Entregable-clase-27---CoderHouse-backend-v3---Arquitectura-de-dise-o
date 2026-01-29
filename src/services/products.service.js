import ProductsDAO from "../dao/products.dao.js";

const productsDAO = new ProductsDAO();

export default class ProductsService {
  async getProducts() {
    return await productsDAO.getAll();
  }

  async createProduct(product) {
    return await productsDAO.create(product);
  }
}

