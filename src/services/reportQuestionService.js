import axios from "axios";
import { studentService } from "../environment/Environment";

export const reportIndividualQuestions = async (token,values) => {
    return await axios.post(`${studentService}/v1/my-report-question`,values, 
    {
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
        }
    })
}