import { Helmet } from "react-helmet-async";
import { NavLink, Outlet } from "react-router";

const DashBoard = () => {
    return (
        <div>
            <Helmet>
                <title>Troika | Dashboard</title>
            </Helmet>
           <div className="flex">
            <div className="w-3/12 bg-[#D1A054]">
            <h4 className="text-2xl font-bold">Troika Restaurant</h4>
            <ul>
                <NavLink> <li>User Home</li></NavLink>
            </ul>

            </div>
            <div>
                <Outlet></Outlet>

            </div>
           </div>
        </div>
    );
};

export default DashBoard;