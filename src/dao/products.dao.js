import ProductModel from "../models/product.model.js";

export default class ProductsDAO {
  async getAll() {
    return await ProductModel.find().lean();
  }

  async create(product) {
    return await ProductModel.create(product);
  }
}
