import React from 'react'
import { Outlet } from "react-router-dom";
import Navbar from '../Components/Navbar';


const MainLayout = () => {
  return (
    <div>
      <Navbar></Navbar>
      <div className="container">
        <Outlet></Outlet>
      </div>
    </div>
  );
}

export default MainLayout
