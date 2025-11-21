
import React from "react";
import CardHeader from "./Post/CardHeader";
const Comment = ({ comment }) => {
  return (
    <>
      <div >
        <CardHeader
          avatar={comment.commentCreator.photo}
          header={comment.commentCreator.name}
          sunheader={comment.createdAt}
        ></CardHeader>
        <p className="pt-2  ps-12">{comment.content}</p>
      </div>
    </>
  );
};

export default Comment;
