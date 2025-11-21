import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import AuthContext from "../Context/AuthContext";
import LoginPage from "../Pages/LoginPage";

const ProtectedRoutes = ({ children }) => {
  const { isloggedin } = useContext(AuthContext);
  return isloggedin ? children : <LoginPage/>
};

export default ProtectedRoutes;
