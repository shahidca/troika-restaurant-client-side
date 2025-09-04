import Card from "./Home/Card";
const MenuCategory = ({items}) => {
    return (
        <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                {
                    items.map(item => <Card key={item._id} item={item}></Card>)
                }
            </div>
        </div>
    );
};

export default MenuCategory;