import axios from "axios";
import { studentService } from "../environment/Environment";

export const bookMarkedQuestionsList = async (token, subjectCode) => {
  return await axios.get(`${studentService}/v1/my-bookmark`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    params: {
      subjectCode,
      active: true,
      // size: 5,
      page: 0,
    },
  });
};

export const bookmarkIndividualQuestions = async (token, quesId) => {
  return await axios.post(`${studentService}/v1/my-bookmark`, quesId, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
};

export const removeBookmarksQuestions = async (token, questionId) => {
  return await axios.patch(
    `${studentService}/v1/my-bookmark/${questionId}?action=undoBookmark`,
    null,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );
};
