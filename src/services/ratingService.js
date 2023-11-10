import axios from "axios";
import { host, studentService } from "../environment/Environment";

export const ratingApp = async (token, ratings) => {
  return await axios.post(`${studentService}/v1/ratings`, ratings, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};
