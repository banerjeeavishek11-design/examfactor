import api from "./axios.config";
import { chooseYourGoalServive, host } from "../environment/Environment";

export const getChaptersWithTopics = async (token, subjectId) => {
  return await api.get(
    `${chooseYourGoalServive}/v1/subjects/${subjectId}/chapters`,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        Host: host,
      },
    }
  );
};
