import { useContext } from "react";
import { AuthContext } from "../Providers/AuthProvider";
import Swal from "sweetalert2";
import { useNavigate } from "react-router";
import axios from "axios";
import UseCart from "../Hooks/UseCart";

const CardBox = ({ item }) => {
    // console.log(item)
    const { name, image, recipe, _id } = item;
    const { user } = useContext(AuthContext)
    const navigate = useNavigate();
    const [, refetch] = UseCart()
    const handleAddToCart = (order) => {
        console.log(user.email, order)
        if (user && user.email) {
            const menuId = {
                carId: _id,
                email: user.email,
                name,
                image,              
            }
            axios.post('http://localhost:5000/carts', menuId)
            .then((res) =>{
                console.log(res.data)
                if(res.data.insertedId){
                const Toast = Swal.mixin({
                toast: true,
                position: "top",
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true,
                didOpen: (toast) => {
                    toast.onmouseenter = Swal.stopTimer;
                    toast.onmouseleave = Swal.resumeTimer;
                }
            });
            Toast.fire({
                icon: "success",
                title: (`${name} Successfully added`)
            }); 
            refetch();
        }
            })
        } else {
            Swal.fire({
                title: "Please log in then added",
                // text: "You won't be able to revert this!",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#3085d6",
                cancelButtonColor: "#d33",
                confirmButtonText: "ok!"
            }).then((result) => {
                if (result.isConfirmed) {
                    navigate('/log-in')
                }
            });

        } 

        console.log(user.email)

    }
    return (
        <div className="card bg-base-100  shadow-sm">
            <figure>
                <img
                    className="w-full"
                    src={image}
                    alt={name} />
            </figure>
            <div className="card-body ">
                <h2 className="card-title">{name}</h2>
                <p>{recipe}</p>
                <div className="card-actions">
                    <button onClick={() => handleAddToCart(item)} className="btn uppercase mt-4">Add to Cart</button>
                </div>
            </div>
        </div>
    );
};

export default CardBox;