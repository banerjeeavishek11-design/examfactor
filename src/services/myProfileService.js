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

export const editMyProfile = async (token,values) => {
    console.log("token",token)
    return await axios.post(`${studentService}/v1/my-profile`,values, 
    {
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
        }
    })
}

// export const uploadProfilePic = async (token,values) => {
//     return await axios.patch(`${studentService}/v1/my-profile/pic`,values, 
//     {
//         headers: {
//             'Content-Type': 'application/json',
//             'Authorization': `Bearer ${token}`,
//         }
//     })
// }

export const uploadProfilePic = async (token, formData) => {
    return await axios.patch(`${studentService}/v1/my-profile/pic`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${token}`,
      },
    });
  };