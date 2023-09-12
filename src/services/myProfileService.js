import axios from "axios";
import { studentService } from "../environment/Environment";


export const getMyProfile = async (token) => {
    return await axios.get(`${studentService}/v1/my-profile`, {
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
        }
    })
}