import { useEffect, useState } from "react";
import Card from "../../Components/Home/Card";
import { Link } from "react-router";

const AllMenu = () => {
        const [menu, setMenu]=useState([])
        useEffect(()=>{
            fetch('menue.json')
            .then((res)=>res.json())
            .then(data=>{    
                setMenu(data)
            })
        },[])
    return (
        <div className="text-center my-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                {
                    menu.map(item =><Card key={item._id} item={item}></Card>)
                }
            </div>
            <Link to='/'><button className="border-b-4 shadow-xl pt-3">Back</button></Link>
        </div>
    );
};

export default AllMenu;