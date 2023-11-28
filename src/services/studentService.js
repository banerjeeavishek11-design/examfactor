import axios from "axios";
import { host, studentService } from "../environment/Environment";

export const getMyPurchasedProducts = async (token) => {
  return await axios.get(`${studentService}/v1/my-products`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};

export const assessmentSubmit = async (
  token,
  idFromInstruction,
  submitBody
) => {
  return await axios.put(
    `${studentService}/v1/my-assessments/${idFromInstruction}`,
    submitBody,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        Host: host,
      },
    }
  );
};

export const getViewReportByAssessmentSubmitId = async (token, sumbmitId) => {
  console.log("submittedId", sumbmitId);
  return await axios.get(`${studentService}/v1/my-assessments/${sumbmitId}`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};

export const getSocialProofText = async (token) => {
  return await axios.get(`${studentService}/v1/social-proof-text`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};

export const getUserActivity = async (token,activityInfo) => {
  return await axios.post(`${studentService}/v1/activity`,activityInfo, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};

export const getReferralDetails = async (token) => {
  return await axios.get(`${studentService}/v1/referral/referral-details`,{
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};