import ProductsService from "../services/products.service.js";

const productsService = new ProductsService();

export const getProducts = async (req, res) => {
  try {
    const products = await productsService.getProducts();
    res.send({ status: "success", payload: products });
  } catch (error) {
    res.status(500).send({ status: "error", error: error.message });
  }
};
