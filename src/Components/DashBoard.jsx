import { Helmet } from "react-helmet-async";
import { NavLink, Outlet } from "react-router";
import { IoHomeSharp } from "react-icons/io5";
import { FaCalendarAlt } from "react-icons/fa";
import { TbCreditCardPay } from "react-icons/tb";
import { FaShoppingCart } from "react-icons/fa";
import { MdReviews } from "react-icons/md";
import { SiBookmyshow } from "react-icons/si";
import { ImMenu } from "react-icons/im";
import { HiMiniShoppingBag } from "react-icons/hi2";
import { MdContactEmergency } from "react-icons/md";
const DashBoard = () => {
    return (
        <div>
            <Helmet>
                <title>Troika | Dashboard</title>
            </Helmet>
            <div className="flex">
                <div className="w-3/12 bg-[#D1A054] py-6 pl-5 min-h-screen">
                    <h4 className="text-2xl font-bold">Troika Restaurant</h4>
                    <ul className="py-6">
                        <NavLink> <li className="font-semibold text-xl flex items-center gap-x-1 uppercase"><IoHomeSharp /> User Home</li></NavLink>
                        <NavLink> <li className="font-semibold text-xl flex items-center gap-x-1 uppercase"><FaCalendarAlt /> reservation</li></NavLink>
                        <NavLink> <li className="font-semibold text-xl flex items-center gap-x-1 uppercase"><TbCreditCardPay /> payment history</li></NavLink>
                        <NavLink> <li className="font-semibold text-xl flex items-center gap-x-1 uppercase"><FaShoppingCart /> my cart</li></NavLink>
                        <NavLink> <li className="font-semibold text-xl flex items-center gap-x-1 uppercase"><MdReviews /> add review</li></NavLink>
                        <NavLink> <li className="font-semibold text-xl flex items-center gap-x-1 uppercase"><SiBookmyshow /> my booking</li></NavLink>
                        <div className="divider"></div>
                        <NavLink to={'/'}> <li className="font-semibold text-xl flex items-center gap-x-1 uppercase"><IoHomeSharp /> Home</li></NavLink>
                        <NavLink to={'/menu'}> <li className="font-semibold text-xl flex items-center gap-x-1 uppercase"><ImMenu /> Menu</li></NavLink>
                        <NavLink to={'/shop'}> <li className="font-semibold text-xl flex items-center gap-x-1 uppercase"><HiMiniShoppingBag />Shop</li></NavLink>
                        <NavLink to={'/contact'}> <li className="font-semibold text-xl flex items-center gap-x-1 uppercase"><MdContactEmergency />Contact</li></NavLink>
                    </ul>
                </div>
                <div className="flex-1">
                    <Outlet></Outlet>
                </div>
            </div>
        </div>
    );
};

export default DashBoard;