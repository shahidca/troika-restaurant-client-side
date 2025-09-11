
import SectionTitle from "../Components/shared/SectionTitle";
import UseCart from "../Hooks/UseCart";

const Cart = () => {
    const [cart] = UseCart();
    return (
        <div className="bg-gray-50 pt-6">
            <SectionTitle headin={'WANNA ADD MORE?'} subHeading={'My Cart'}></SectionTitle>
            <div className="bg-white w-10/12 mx-auto">
                <div className="flex justify-evenly items-center bg-white pt-6 pb-6">
                    <h4 className="text-3xl font-bold capitalize">Total orders:{cart.length}</h4>
                </div>
                <div className="bg-white ">
                    <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
                        <table className="table">
                            {/* head */}
                            <thead>
                                <tr>
                                    <th></th>
                                    <th>image</th>
                                    <th>Name</th>
                                </tr>
                            </thead>
                            <tbody>
                                {/* row 1 */}
                                {
                                    cart.map((tableRow, index) => 
                                    <tr>
                                        <th>{index + 1}</th>
                                        <td> <div className="avatar">
                                            <div className="w-12 rounded-2xl">
                                                <img src={tableRow.image} />
                                            </div>
                                        </div>
                                        </td>
                                        <td>
                                            {tableRow.name}
                                        </td>
                                        <td>{tableRow.price}</td>
                                        
                                    </tr>
                                    )
                                }

                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;