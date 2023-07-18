import axios from "axios";
import { productService } from "../environment/Environment";

export const getProductsData = async (token, params) => {
    return await axios.get(`${productService}/v1/products`,
        { params },
        {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            }
        })
}

export const getProductsByProductId = async (productId) => {
    return await axios.get(`${productService}/v1/products/${productId}`)
}