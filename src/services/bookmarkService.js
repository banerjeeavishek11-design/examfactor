import axios from "axios";
import { studentService } from "../environment/Environment";

export const bookMarkedQuestionsList = async (token,subjectCode) => {
  return await axios.get(`${studentService}/v1/my-bookmark`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    params:{
        subjectCode,
        active: true,
        size: 5,
        page: 0,
    }
  });
};
