import axios from "axios";
import { myGoalsService } from "../environment/Environment";


export const getStudentSelectedGoalByToken = async (token) => {
    return await axios.get(`${myGoalsService}/v1/my-goals`,
        {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            }
        }
    )
}

export const saveGoalsByStudent = async (token, selectedGoals) => {
    return await axios.post(`${myGoalsService}/v1/my-goals`, selectedGoals,
        {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            }
        }
    )
}