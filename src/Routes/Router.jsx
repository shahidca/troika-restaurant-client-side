import {
  createBrowserRouter,
} from "react-router";
import Root from "./Root";
import Home from "../Pages/Home";
import AllMenu from "../Pages/Home/AllMenu";
import Menu from "../Pages/OurMenu/Menu";
import ErrorPage from "../Pages/ErrorPage";
import OurShop from "../Pages/OurShop";
import Contact from "../Pages/Contact";
import Login from "../Pages/Login";
import SignUp from "../Pages/SignUp";
import PrivateRoutes from "./PrivateRoutes";
import Private from "../Components/Private/Private";
import DashBoard from "../Components/DashBoard";
import Cart from "../Pages/Cart";


export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    errorElement: <ErrorPage></ErrorPage>,
    children:[
        {
            path: "/",
            element: <Home></Home>,
        },
        {
          path: "/menu",
          element: <Menu></Menu>
        },
        {
            path: '/all-menu',
            element: <AllMenu></AllMenu>
        },
        {
          path: '/shop',
          element: <OurShop></OurShop>
        },
        {
          path: '/contact',
          element: <Contact></Contact>
        },
        {
          path: '/sign-up',
          element: <SignUp></SignUp>
        },
        {
          path: '/log-in',
          element: <Login></Login>
        },
    ]
  },
  {
    path: '/dashboard',
    element:<DashBoard></DashBoard>,
    children:[
      {
        path: 'cart',
        element: <Cart></Cart>
      }
    ]

  }
]);