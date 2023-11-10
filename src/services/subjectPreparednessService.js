import axios from "axios";
import { host, studentService } from "../environment/Environment";

export const subjectPreparednessList = async (token) => {
  return await axios.get(`${studentService}/v1/my-summary-report`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      Host: host,
    },
    params: {
      active: true,
    },
  });
};

export const subjectInsightDetails = async (token, subjectCode) => {
  return await axios.get(
    `${studentService}/v1/my-subject-insight/${subjectCode}`,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        Host: host,
      },
      params: {
        active: true,
      },
    }
  );
};
