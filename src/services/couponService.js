import api from "./axios.config";
import { couponService, host } from "../environment/Environment";

export const getCouponDetails = async (token, params) => {
  return await api.get(`${couponService}/v1/coupons`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      Host: host,
    },
    params: params,
  });
};

export const getCouponByCouponCode = async (token, couponCode) => {
  return await api.get(`${couponService}/v1/coupons/${couponCode}`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};
