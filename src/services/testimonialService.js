import axios from "axios";
import { host, testimonialService } from "../environment/Environment";

export const testimonialList = async (token, params) => {
  return await axios.get(`${testimonialService}/v1/testimonial`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      Host: host,
    },
    params: params,
  });
};
