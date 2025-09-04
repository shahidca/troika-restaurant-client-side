import { Helmet } from "react-helmet-async";
import MenuCover from "../Components/Covers/MenuCover";
import shopBg from '../../src/assets/shop/banner2.jpg'
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import UseMenu from "../Hooks/UseMenu";
import CardBox from "../Components/CardBox";

const OurShop = () => {
    const [menu] = UseMenu()
    const salad = menu.filter(item => item.category === 'salad')
    const pizza = menu.filter(item => item.category === 'pizza')
    const soup = menu.filter(item => item.category === 'soup')
    const dessert = menu.filter(item => item.category === 'dessert')
    const drinks = menu.filter(item => item.category === 'drinks')
    const popular = menu.filter(item => item.category === 'popular')
    const offered = menu.filter(item => item.category === 'offered')
    return (
        <div>
            <Helmet>
                <title>Troika | Shop</title>
            </Helmet>
            <MenuCover img={shopBg} title={'Our Shop'} subTitle={'Would you like to tray a dish'}></MenuCover>
            <div className="w-11/12 mx-auto">
                <Tabs>
                    <TabList>
                        <Tab>Salad</Tab>
                        <Tab>Pizza</Tab>
                        <Tab>Soups</Tab>
                        <Tab>Desserts</Tab>
                        <Tab>Drinks</Tab>
                        <Tab>Popular</Tab>
                        <Tab>Offered</Tab>
                    </TabList>

                    <TabPanel>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
                            {
                                salad.map(item => <CardBox key={item._id} item={item}></CardBox>)
                            }
                        </div>
                    </TabPanel>
                    <TabPanel>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
                            {
                                pizza.map(item => <CardBox key={item._id} item={item}></CardBox>)
                            }
                        </div>
                    </TabPanel>
                    <TabPanel>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
                            {
                                soup.map(item => <CardBox key={item._id} item={item}></CardBox>)
                            }
                        </div>
                    </TabPanel>
                    <TabPanel>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
                            {
                                dessert.map(item => <CardBox key={item._id} item={item}></CardBox>)
                            }
                        </div>
                    </TabPanel>
                    <TabPanel>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
                            {
                                drinks.map(item => <CardBox key={item._id} item={item}></CardBox>)
                            }
                        </div>
                    </TabPanel>
                    <TabPanel>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
                            {
                                popular.map(item => <CardBox key={item._id} item={item}></CardBox>)
                            }
                        </div>
                    </TabPanel>
                    <TabPanel>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
                            {
                                offered.map(item => <CardBox key={item._id} item={item}></CardBox>)
                            }
                        </div>
                    </TabPanel>
                </Tabs>
            </div>
        </div>
    );
};

export default OurShop;