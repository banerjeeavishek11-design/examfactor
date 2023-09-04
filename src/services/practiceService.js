import axios from "axios";
import { chooseYourGoalServive } from "../environment/Environment";

export const chaptersList = async (token, subjectId) => {
  return await axios.get(
    `${chooseYourGoalServive}/v1/subjects/${subjectId}/chapters`,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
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
      },
    }
  );
};
