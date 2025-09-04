
const Card = ({ item }) => {
    const {name,image,recipe, price}=item
    return (
        <div>
            <div className="chat chat-start">
                <div className="chat-image avatar">
                    <div className="w-10 rounded-full">
                        <img
                            alt={name}
                            src={image}
                        />
                    </div>
                    
                </div>
                <div className="chat-bubble">
                    <div className="flex  justify-between items-center">
                        <h3>{name}-----------</h3>
                        <p className="text-[#D99904]">${price}</p>
                    </div>
                    <p className="text-gray-500">{recipe}</p>
                </div>
            </div>
        </div>
    );
};

export default Card;