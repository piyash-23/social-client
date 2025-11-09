import React from "react";
import { createBrowserRouter } from "react-router";
import Paths from "../paths/Paths";
import Home from "../pages/Home";

const Router = createBrowserRouter([
  {
    path: "/",
    Component: Paths,
    errorElement: <div>No page found</div>,
    children: [
      {
        index: true,
        Component: Home,
      },
    ],
  },
]);

export default Router;
