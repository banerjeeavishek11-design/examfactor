import api from "./axios.config";
import { host, studentService } from "../environment/Environment";

export const getCoin = async (token) => {
  return await api.get(`${studentService}/v1/coin`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};

export const coinGetLevelByUsername = async (token, userName) => {
  return await api.get(`${studentService}/v1/coin/get-level/${userName}`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};
