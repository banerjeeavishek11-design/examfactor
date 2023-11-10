import axios from "axios";
import { couponService, host } from "../environment/Environment";

export const getCouponDetails = async (token, params) => {
  return await axios.get(`${couponService}/v1/coupons`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      Host: host,
    },
    params: params,
  });
};

export const getCouponByCouponCode = async (token, couponCode) => {
  return await axios.get(`${couponService}/v1/coupons/${couponCode}`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};
