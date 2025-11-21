import React from 'react'

const PostBody = ({caption,image}) => {
  return (
    <>
      {caption && <p>{caption}</p>}
      {image && (
        <img src={image} className="w-full h-100 object-cover mt-1" alt="" />
      )}
    </>
  );

}

export default PostBody;
