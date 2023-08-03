import axios from "axios";
import { chooseYourGoalServive } from "../environment/Environment";

export const getChooseYourGoalData = async (token) => {
    return await axios.get(`${chooseYourGoalServive}/v1/goals`,
        {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            }
        }
    )
}