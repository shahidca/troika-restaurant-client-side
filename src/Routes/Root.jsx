import { Outlet, useLocation } from "react-router";
import Navbar from "../Shared/Navbar";
import Footer from "../Shared/Footer";
const Root = () => {
    const location = useLocation();
    const noNavBarNoFooter = location.pathname.includes('log-in') || location.pathname.includes('sign-up');
    return (
        <div>
            {noNavBarNoFooter || <Navbar></Navbar>}
            <Outlet></Outlet>
            {noNavBarNoFooter || <Footer></Footer>}
        </div>
    );
};
export default Root;