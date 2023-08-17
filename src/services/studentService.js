import axios from "axios";
import { studentService } from "../environment/Environment";

export const getMyPurchasedProducts = async (token) => {
  return await axios.get(`${studentService}/v1/my-products`, 
  {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
};
