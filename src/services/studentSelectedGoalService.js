import axios from "axios";
import {studentService } from "../environment/Environment";

export const getStudentSelectedGoalByToken = async (token) => {
  return await axios.get(`${studentService}/v1/my-goals`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
};

export const saveGoalsByStudent = async (token, selectedGoals) => {
  return await axios.post(`${studentService}/v1/my-goals`, selectedGoals, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
};
