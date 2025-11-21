import React from "react";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { GetSinglePostAPI } from "../Services/Posts";
import Post from "../Components/Post";
import LoadingScreen from "./LoadingScreen";

const PostDetailsPage = () => {
  const [post, setpost] = useState(null);
  const { id } = useParams();
  useEffect(() => {
    async function getSinglePost() {
      const response = await GetSinglePostAPI(id);
      if (response.message === "success") {
        setpost(response.post);
      }
    }

    getSinglePost();
  }, [id]);

  return (
    <div className="grid gap-3 max-w-2xl mx-auto">
      {post ? <Post post={post}></Post> : <LoadingScreen />}{" "}
    </div>
  );
};

export default PostDetailsPage;
