import React from 'react'
import Comment from './Comment';
import CardHeader from './Post/CardHeader';
import PostBody from './Post/PostBody';
import PostFooter from './Post/PostFooter';
import PostActions from './Post/PostActions';

import { useState } from 'react';
import { Button } from '@heroui/react';
import { Input } from '@heroui/react';
const Post = ({post,limit}) => {
  const [Visable, setVisable] = useState(2);
  const [isloading, setisloading] = useState();
function LoadMore() {
setisloading(true);
setTimeout(() => {
  setVisable(Visable + 2);
  setisloading(false);
}, 1000);
  
}
  return (
    <>
      <div className="bg-white w-full rounded-md shadow-md h-auto py-3 px-3 my-5">
        <div className="w-full h-16 flex items-center  justify-between ">
          <CardHeader
            avatar={post.user.photo}
            header={post.user.name}
            sunheader={post.createdAt}
          ></CardHeader>
          <svg
            className="w-16"
            xmlns="http://www.w3.org/2000/svg"
            width={27}
            height={27}
            viewBox="0 0 24 24"
            fill="none"
            stroke="#b0b0b0"
            strokeWidth={2}
            strokeLinecap="square"
            strokeLinejoin="round"
          >
            <circle cx={12} cy={12} r={1} />
            <circle cx={19} cy={12} r={1} />
            <circle cx={5} cy={12} r={1} />
          </svg>
        </div>
        <PostBody caption={post.body} image={post.image}></PostBody>
        <PostFooter numOfComments={post.comments.length}></PostFooter>
        <PostActions postId={post.id}></PostActions>
        <div className="flex my-4 gap-1">
          <Input
            validate="border"
            type="text"
            name="comment"
            id="comment"
            className="w-full"
            color="default"
            placeholder="Add a comment"
          ></Input>
          <Button>Post</Button>
        </div>
        {post.comments.slice(0, limit ?? Visable).map((comment) => (
          <Comment key={comment.id} comment={comment} />
        ))}
        {post.comments.length > Visable && !limit && (
          <Button
            isLoading={isloading}
            variant="faded"
            color="default"
            className=" block mx-auto"
            onPress={() => LoadMore()}
          >
            load more
          </Button>
        )}
      </div>
    </>
  );
}

export default Post
