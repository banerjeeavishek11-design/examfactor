import axios from "axios";
import { host, studentService } from "../environment/Environment";

export const getDayStreak = async (token) => {
  return await axios.get(`${studentService}/v1/streak`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};
