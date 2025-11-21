import React, { useEffect, useState } from "react";
import GetPostsAPI from '../Services/Posts'
import { Card, Skeleton } from "@heroui/react";
import LoadingScreen from "./LoadingScreen";
import Post from "../Components/Post.jsx";

const FeedPage = () => {
  const [posts, setPosts] = useState([]);
  const [isloading, setisloading] = useState(true);

  
  async function getAllPosts() {
    const data = await GetPostsAPI();
    if (data.message == "success") {
      setPosts(data.posts);
    }
  }
  useEffect(() => {
    
async function fetchData() {
  await getAllPosts();
  setisloading(false);
}
fetchData();  }, []);
  return (
    <div className="grid gap-3 max-w-2xl mx-auto">

      {
      isloading? <LoadingScreen/>:
      posts.map((post) =><Post key={post._id} post={post} limit={1}></Post> )}
    </div>
  );
}

export default FeedPage
