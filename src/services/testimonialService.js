// import axios from "axios";
// import { testimonialService } from "../environment/Environment";
// import AsyncStorage from '@react-native-async-storage/async-storage';

// export const getTestimonialDataByToken = async (token) => {
//     return await axios.get(`${testimonialService}/v1/testimonial`,
//         {
//             headers: {
//                 'Content-Type': 'application/json',
//                 'Authorization': `Bearer ${token}`,
//             }
//         }
//     )
// }

import axios from "axios";
import { testimonialService } from "../environment/Environment";

export const testimonialList = async (token) => {
    return await axios.get(`${testimonialService}/v1/testimonial`, {
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
        }
    })
}