import { Helmet } from "react-helmet-async";
import Banner from "../Components/Home/Banner";
import BistroBoss from "../Components/Home/BistroBoss";
import Categorey from "../Components/Home/Categorey";
import MenuCard from "../Components/Home/MenuCard";
import OurMenuSection from "../Components/Home/OurMenuSection";
import PopularItems from "../Components/Home/PopularItems";
import Testimonials from "../Components/Home/Testimonials";

const Home = () => {
    return (
        <div>
            <Helmet>
                <title>Troika | Home</title>
            </Helmet>
            <Banner></Banner>
            <Categorey></Categorey>
            <BistroBoss></BistroBoss>
            <MenuCard></MenuCard>
            <PopularItems></PopularItems>
            <OurMenuSection></OurMenuSection>
            <Testimonials></Testimonials>
        </div>
    );
};

export default Home;