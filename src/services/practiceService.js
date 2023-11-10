import axios from "axios";
import {
  chooseYourGoalServive,
  host,
  studentService,
} from "../environment/Environment";

export const chaptersList = async (token, subjectId) => {
  return await axios.get(
    `${chooseYourGoalServive}/v1/subjects/${subjectId}/chapters`,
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

export const topicsList = async (token, subjectId, unitId, chapterId) => {
  return await axios.get(
    `${chooseYourGoalServive}/v1/subjects/${subjectId}/units/${unitId}/chapters/${chapterId}`,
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

export const chapterProgress = async (
  token,
  categoryCode,
  examCode,
  subjectCode,
  unitCode,
  chapterCode
) => {
  return await axios.get(`${studentService}/v1/practices`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      Host: host,
    },
    params: {
      categoryCode,
      examCode,
      gradeCode: "CBSE_CLASS_12",
      subjectCode,
      unitCode,
      chapterCode,
      status: "",
      active: true,
      size: 1,
      page: 0,
      sort: "rowCreatedDate dsc",
    },
  });
};

export const questionList = async (
  token,
  categoryCode,
  examCode,
  subjectCode,
  unitCode,
  chapterCode,
  selectedTopicCodes
) => {
  return await axios.post(
    `${studentService}/v1/practices`,
    {
      // practiceType: "ADDAPTIVE",
      categoryCode,
      examCode,
      gradeCode: "CBSE_CLASS_12",
      subjectCode,
      unitCode,
      chapterCode,
      selectedTopicCodes,
    },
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

export const resumeQuestion = async (token, practiceId, ids, action) => {
  return await axios.patch(
    `${studentService}/v1/practices/${practiceId}`,
    ids,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        Host: host,
      },
      params: {
        action,
        active: true,
      },
    }
  );
};

export const verifyAnswer = async (token, practiceId, action, update) => {
  return await axios.patch(
    `${studentService}/v1/practices/${practiceId}`,
    { ...update },
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        Host: host,
      },
      params: {
        action,
        active: true,
      },
    }
  );
};

export const practiceById = async (token, practiceId) => {
  return await axios.get(`${studentService}/v1/practices/${practiceId}`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};

export const summaryReport = async (token) => {
  return await axios.get(`${studentService}/v1/my-summary-report`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};
