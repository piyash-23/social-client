import React from "react";
import Navbar from "../components/Navbar/Navbar";
import { Outlet } from "react-router";
import Home from "../pages/Home";

const Paths = () => {
  return (
    <>
      <div className="max-w-[1600px] mx-auto">
        <Navbar />
        <Outlet>
          <Home />
        </Outlet>
      </div>
    </>
  );
};

export default Paths;
