import axios from "axios";
const baseURL = "https://linked-posts.routemisr.com/";
export async function registerAPI(formData) {
    try {
            const { data } = await axios.post( baseURL+"users/signup",formData)
        return data

    } catch (error) {
    return error.response ? error.response.data.error : error.message;
      
    }
    
}