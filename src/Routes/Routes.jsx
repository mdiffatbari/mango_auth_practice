import { createBrowserRouter } from "react-router";
import Root from "../pages/Root/Root";
import ErrorPage from "../pages/ErrorPage/ErrorPage";
import Home from "../pages/Home/Home";
import Register from "../pages/Register/Register";
import Login from "../pages/Login/Login";
import Order from "../pages/Order/Order";
import PrivateRoutes from "./PrivateRoutes";
import Dashboard from "../pages/Dashboard/Dashboard";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPage></ErrorPage>,
    children:[
        {
            index: true,
            Component: Home
        },
        {
          path: "/register",
          Component: Register
        },
        {
          path: "/login",
          Component: Login
        },
        {
          path: "/order",
          element: <PrivateRoutes><Order></Order></PrivateRoutes>
        },
        {
          path: "/dashboard",
          element: <PrivateRoutes><Dashboard></Dashboard></PrivateRoutes>
        }
    ]
  },
]);