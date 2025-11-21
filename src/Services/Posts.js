import axios from "axios";
const baseURL = "https://linked-posts.routemisr.com/";
export default async function GetPostsAPI() {
  try {
    const { data } = await axios.get(baseURL + "posts",
        {
headers: {
    token: localStorage.getItem("userToken"),

        }
    }
    );
    return data;
  } catch (error) {
    return error.response ? error.response.data.error : error.message;
  }
}

export async function GetSinglePostAPI(postId) {
  try {
    const { data } = await axios.get(baseURL + "posts/" + postId, {
      headers: {
        token: localStorage.getItem("userToken"),
      },
    });

    return data; // { message: "success", post: {...} }
  } catch (error) {
    return {
      message: "error",
      post: null,
      error: error.response ? error.response.data : error.message,
    };
  }
}
