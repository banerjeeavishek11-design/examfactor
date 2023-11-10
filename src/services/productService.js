import axios from "axios";
import { host, productService } from "../environment/Environment";

export const getProductsData = async (token, params) => {
  return await axios.get(
    `${productService}/v1/products`,
    { params },
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        Host: host,
      },
    }
  );
};

export const getProductsByProductId = async (productId) => {
  return await axios.get(`${productService}/v1/products/${productId}`);
};
