import React from 'react'
import user from "../../assets/user.jpg";
const CardHeader = ({avatar,header,sunheader}) => {
  return (
    <div className="flex">
      <img onError={(e) => (e.target.src = user)} className=" rounded-full w-10 h-10 mr-3" src={avatar} alt />
      <div>
        <h3 className="text-md font-semibold ">{header}</h3>
        <p className="text-xs text-gray-500">{sunheader}</p>
      </div>
    </div>
  );
}

export default CardHeader
