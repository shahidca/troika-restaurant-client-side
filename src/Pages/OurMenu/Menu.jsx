import { Helmet } from "react-helmet-async";
import MenuCover from "../../Components/Covers/MenuCover";
import cover1 from '../../../src/assets/menu/banner3.jpg'
import coverDessertBg from '../../../src/assets/menu/dessert-bg.jpeg'
import coverPizza from '../../../src/assets/menu/pizza-bg.jpg'
import coverSalad from '../../../src/assets/menu/salad-bg.jpg'
import coverSoup from '../../../src/assets/menu/soup-bg.jpg'
import MenuCard from "../../Components/Home/MenuCard";
import UseMenu from "../../Hooks/UseMenu";
import SectionTitle from "../../Components/shared/SectionTitle";
import MenuCategory from "../../Components/MenuCategory";

const Menu = () => {
    const [menu]=UseMenu()
    const offered=menu.filter(item => item.category==='offered')
    const dessert = menu.filter(item => item.category==='dessert')
    const pizza = menu.filter(item => item.category==='pizza')
    const salad = menu.filter(item => item.category==='salad')
    const soup = menu.filter(item => item.category==='soup')
    return (
        <div>
            <Helmet>
                <title>Troika | Menu</title>
            </Helmet>
            <MenuCover img={cover1} title={'our menu'} subTitle={'Would you like to try a dish ?'}></MenuCover>
            <SectionTitle subHeading={"Don't miss"} headin={"To day's offer"}></SectionTitle>
            <MenuCategory items={offered}></MenuCategory>
            <MenuCover img={coverDessertBg} title={'DESSERTS'} subTitle={'Lorem Ipsum has been the industry’s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.'}>
            </MenuCover>
            <MenuCategory items={dessert}></MenuCategory>
            <MenuCover img={coverPizza} title={'Pizza'} subTitle={'Lorem Ipsum has been the industry’s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.'}>
            </MenuCover>
            <MenuCategory items={pizza}></MenuCategory>
            <MenuCover img={coverSalad} title={'Salad'} subTitle={'Lorem Ipsum has been the industry’s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.'}>
            </MenuCover>
            <MenuCategory items={salad}></MenuCategory>
            <MenuCover img={coverSoup} title={'Soup'} subTitle={'Lorem Ipsum has been the industry’s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.'}>
            </MenuCover>
            <MenuCategory items={soup}></MenuCategory>
        </div>
    );
};

export default Menu;