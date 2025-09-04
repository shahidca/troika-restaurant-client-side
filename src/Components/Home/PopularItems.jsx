import { useEffect, useState } from "react";
import SectionTitle from "../shared/SectionTitle";
import CardBox from "../CardBox";

const PopularItems = () => {
        const [menu, setMenu]=useState([])
        useEffect(()=>{
            fetch('menue.json')
            .then((res)=>res.json())
            .then(data=>{
                const popularItem=data.filter(item=>item.category==='pizza')
                setMenu(popularItem)
            })
        },[])
    return (
        <div className="w-11/12 mx-auto my-6">
            <SectionTitle
            subHeading={'Should Try'}
            headin={'Our Popular Items'}
            >
            </SectionTitle>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {
                    menu.map(item=> <CardBox key={item._id} item={item}></CardBox>)
                }
            </div>
            
        </div>
    );
};

export default PopularItems;