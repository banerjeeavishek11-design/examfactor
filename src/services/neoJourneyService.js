import api from './axios.config';
import { host, studentService } from '../environment/Environment';

export const neoQuestionList = async (token, requiredBody) => {
  return await api.post(
    `${studentService}/v1/my-diagnostics`,
    {
      ...requiredBody,
    },
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
        Host: host,
      },
      params: {
        active: true,
      },
    }
  );
};

export const resumeNeoJourney = async (token, id, action) => {
  return await api.patch(
    `${studentService}/v1/my-diagnostics/${id}?action=${action}`,
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
        Host: host,
      },
      params: {
        active: true,
      },
    }
  );
};
