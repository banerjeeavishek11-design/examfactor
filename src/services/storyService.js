import axios from "axios";
import { storyService } from "../environment/Environment";


export const storyList = async (token) => {
    return await axios.get(`${storyService}/v1/stories`, {
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
        }
    })
}