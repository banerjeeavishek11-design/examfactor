import axios from "axios";
import { host, studentService } from "../environment/Environment";

export const mySubjectInsightDetails = async (token, subjectId) => {
  return await axios.get(
    `${studentService}/v1/my-subject-insight/${subjectId}/assessmentdetails`,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        Host: host,
      },
    }
  );
};
