import { Navigate } from "react-router-dom";
import React, { useContext } from "react";
import AuthContext from "../Context/AuthContext";

const ProtectedAuthRoutes = ({ children }) => {
  const { isloggedin } = useContext(AuthContext);
  return !isloggedin ? children : <Navigate to={"/"}></Navigate>;
};

export default ProtectedAuthRoutes;
