import api from "./axios.config";
import { host, productService } from "../environment/Environment";

export const getProductsData = async (token, params) => {
  return await api.get(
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
  return await api.get(`${productService}/v1/products/${productId}`);
};

export const getSylabusByProductId = async (token, productId) => {
  return await api.get(
    `${productService}/v1/products/${productId}/syllabus`,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        Host: host,
      },
    }
  );
};