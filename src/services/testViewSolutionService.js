import axios from "axios";
import { host, studentService } from "../environment/Environment";

export const testAllQuestionSolution = async (token, assessmentId) => {
  return await axios.get(
    `${studentService}/v1/my-assessments/${assessmentId}`,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        Host: host,
      },
    }
  );
};
