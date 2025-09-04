import { Helmet } from "react-helmet-async";
import MenuCover from "../Components/Covers/MenuCover";
import contactBg from '../assets/contact/banner.jpg'
import SectionTitle from "../Components/shared/SectionTitle";
import { FaPhoneVolume } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { BsStopwatchFill } from "react-icons/bs";
import ContactForm from "../Components/Contact/ContactForm";

const Contact = () => {
    return (
        <div>
            <Helmet>
                <title>Troika | Contact Us</title>
            </Helmet>
            <MenuCover img={contactBg} title={'Contact Us'} subTitle={'Would you like to tray a dish?'}></MenuCover>
            <SectionTitle headin={'Our Location'} subHeading={'Visit us'}></SectionTitle>
            <div className="w-11/12 mx-auto flex gap-4 justify-center my-6 ">
             {/* Phone */}
                <div className="border-gray-200 border shadow flex flex-col justify-center items-center pt-4">
                   <div className="bg-[#D1A054] ">
                     <p className="px-20 py-5  text-white"><FaPhoneVolume /></p>
                   </div>
                <div className="p-4">
                    <div className="bg-[#F3F3F3] p-10 flex flex-col items-center">
                    <h4 className="uppercase font-bold">Phone</h4>
                    <p>+38 (012) 34 56 789</p>
                </div>
                </div> 
            </div>
             {/* Location */}
                <div className="border-gray-200 border shadow flex flex-col justify-center items-center pt-4">
                   <div className="bg-[#D1A054]">
                     <p className="px-20 py-5  text-white"><FaLocationDot /></p>
                   </div>
                <div className="p-4">
                    <div className="bg-[#F3F3F3] p-10 flex flex-col items-center">
                    <h4 className="uppercase font-bold">Address</h4>
                    <p>+38 (012) 34 56 789</p>
                </div>
                </div> 
            </div>
             {/* warkin hour*/}
                <div className="border-gray-200 border shadow flex flex-col justify-center items-center pt-4 ">
                   <div className="bg-[#D1A054]">
                     <p className="px-20 py-5  text-white"><BsStopwatchFill /></p>
                   </div>
                <div className="p-4">
                    <div className="bg-[#F3F3F3] p-10 flex flex-col items-center">
                    <h4 className="uppercase font-bold">Working Hours</h4>
                    <p>7:00Am to 6:00Pm</p>
                </div>
                </div> 
            </div>
            </div>
            <SectionTitle headin={'Contact Form'} subHeading={'Send Us a Message'}></SectionTitle>
            <ContactForm></ContactForm>
        </div>
    );
};

export default Contact;