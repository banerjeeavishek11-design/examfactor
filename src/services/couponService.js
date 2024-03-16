import api from './axios.config';
import { couponService, host } from '../environment/Environment';

export const getCouponDetails = async (token, params) => {
  return await api.get(`${couponService}/v1/coupons/lms/active/coupons`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
    params: params,
  });
};

export const getCouponByCouponCode = async (token, couponCode) => {
  return await api.get(`${couponService}/v1/coupons/${couponCode}`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};

export const getCouponByStudent = async (token, params) => {
  return await api.get(`${couponService}/v1/coupons/lms/student/coupons`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
    params,
  });
};

export const getActiveCoupon = async (token, params) => {
  return await api.get(`${couponService}/v1/coupons/lms/active/coupons`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
    params,
  });
};

export const validateCoupon = async (token, params) => {
  return await api.get(`${couponService}/v1/coupons/validate/coupon`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
    params: { ...params, query: 'validate' },
  });
};
