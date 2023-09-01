import axios from "axios";
import { assessmentService } from "../environment/Environment";


export const getAssessmentsData = async (token) => {
    return await axios.get(`${assessmentService}/v1/assessments`, {
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
        }
    })
}

export const getAssessmentsByAssessmentId = async (token,queryParams,assessmentId) => {
    return await axios.get(`${assessmentService}/v1/assessments/${assessmentId}`, 
    {
        params: queryParams,
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
        }
    })
}

