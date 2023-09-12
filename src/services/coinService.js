import axios from "axios";
import { studentService } from "../environment/Environment";


export const getCoin = async (token) => {
    return await axios.get(`${studentService}/v1/coin`, {
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
        }
    })
}