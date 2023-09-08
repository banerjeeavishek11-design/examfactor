import axios from "axios";
import { carouselService } from "../environment/Environment";

export const carouselList = async (token, params) => {
  return await axios.get(
    `${carouselService}/v1/carousel`,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    },
    { params }
  );
};
