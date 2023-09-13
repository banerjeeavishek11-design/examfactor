import axios from "axios";
import { couponService } from "../environment/Environment";


export const getCouponDetails = async (token,  categoryCode, examCode,) => {
    return await axios.get(`${couponService}/v1/coupons`,
        {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            categoryCode,
            examCode,
        })

}

export const getCouponByCouponCode = async (token, couponCode) => {
    return await axios.get(`${couponService}/v1/coupons/${couponCode}`,
        {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            }
        }
    )
}