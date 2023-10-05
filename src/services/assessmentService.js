import axios from "axios";
import { assessmentService, studentService } from "../environment/Environment";

export const getAssessmentsData = async (token, parameters) => {
  return await axios.get(`${assessmentService}/v1/assessments`, 
  {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    params: parameters,
  });
};

export const getAssessmentsByAssessmentId = async (
  token,
  queryParams,
  assessmentId
) => {
  return await axios.get(
    `${assessmentService}/v1/assessments/${assessmentId}`,
    {
      params: queryParams,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );
};

export const getAssessmentsByAssessmentIdAndProductId = async (
  token,
  assessmentIdAndProductId
) => {
  return await axios.post(
    `${studentService}/v1/my-assessments`,
    assessmentIdAndProductId,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );
};
