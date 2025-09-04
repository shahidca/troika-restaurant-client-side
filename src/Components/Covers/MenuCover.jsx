
const MenuCover = ({ img, title, subTitle }) => {
    return (
        <div
            className="hero h-[700px] my-4"
            style={{
                backgroundImage:
                    `url('${img}')`,
            }}>
            <div className="w-8/12 mx-auto bg-black opacity-50 py-20 shadow-2xl hero-content text-neutral-content text-center ">
                <div className="max-w-md">
                    <h1 className="mb-5 text-5xl font-bold uppercase">{title}</h1>
                    <p className="mb-5 capitalize">
                        {subTitle}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default MenuCover;