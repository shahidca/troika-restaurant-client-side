
import SectionTitle from "../shared/SectionTitle";
import Card from "./Card";
import { Link } from "react-router";
import UseMenu from "../../Hooks/UseMenu";

const MenuCard = () => {
    const [menu] = UseMenu()
    const popular = menu.filter(item => item.category === 'popular')

    return (
        <section className="w-11/12 mx-auto text-center mb-6">
            <SectionTitle
                subHeading={'Check it out'}
                headin={'From our Popular Menue'}
            >
            </SectionTitle>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                {
                    popular.map(item => <Card key={item._id} item={item}></Card>)
                }
            </div>
            <Link to='/all-menu'><button className="uppercase btn btn-outline border-0 border-b-4 ">view full menu</button></Link>
        </section>
    );
};

export default MenuCard;