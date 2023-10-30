import axios from "axios";
import { studentService } from "../environment/Environment";

export const getMyPurchasedProducts = async (token) => {
  return await axios.get(`${studentService}/v1/my-products`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
};

// export const assessmentSubmit = async (
//   token,
//   productId,
//   assessmentId,
//   submitBody
// ) => {
//   return await axios.post(
//     `${studentService}/v1/my-products/${productId}/assessments/${assessmentId}`,
//     submitBody,
//     {
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${token}`,
//       },
//     }
//   );
// };
export const assessmentSubmit = async (token, submittedId,submitBody) => {
  return await axios.put(`${studentService}/v1/my-assessments/${submittedId}`,submitBody, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
};


export const getViewReportByAssessmentSubmitId = async (token, sumbmitId) => {
  console.log('submittedId',sumbmitId)
  return await axios.get(`${studentService}/v1/my-assessments/${sumbmitId}`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
};

export const getSocialProofText = async (token) => {
  return await axios.get(`${studentService}/v1/social-proof-text`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
};