import axios from "axios";
const baseURL = "https://linked-posts.routemisr.com/";
export async function loginAPI(formData) {
  try {
    const { data } = await axios.post(baseURL + "users/signin", formData);
    return data;
  } catch (error) {
    return error.response? error.response.data.error :error.message;
  }
}
