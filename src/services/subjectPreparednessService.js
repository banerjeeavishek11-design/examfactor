import axios from "axios";
import { studentService } from "../environment/Environment";

export const subjectPreparednessList = async (token) => {
  return await axios.get(`${studentService}/v1/my-summary-report`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    params: {
      active: true,
    },
  });
};
