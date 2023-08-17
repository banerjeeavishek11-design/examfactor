import axios from "axios";
import { orderService } from "../environment/Environment";

export const saveOrdersAfterPay = async (token, orderDetails) => {
  return await axios.post(`${orderService}/v1/orders`, orderDetails, 
  {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
};

export const savePurchaseProduct = async (token, productId) => {
  return await axios.patch(
    `${orderService}/v1/orders/${productId}`,{transactionId:'985632147'},
    {
      params: { action: "confirmation" },
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );
};
