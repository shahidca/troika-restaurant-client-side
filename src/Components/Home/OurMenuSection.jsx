import SectionTitle from "../shared/SectionTitle";
import featureImg from '../../../src/assets/home/featured.jpg'
const OurMenuSection = () => {
    return (
        <div>
            <div
                style={{
                    backgroundImage:
                        "url(https://img.daisyui.com/images/stock/photo-1507358522600-9f71e620c44e.webp)",
                }}>
                   
                
                <div className="pt-6">
                    <SectionTitle
                    subHeading={'Check it out'}
                    headin={'From our menu'}
                    >
                </SectionTitle>
                </div>
                <div className="hero-overlay"></div>
                <div className="w-10/12  mx-auto flex justify-center items-center gap-x-8 ">
                    <div><img src={featureImg} alt="" /></div>
                    <div>
                        <p className="text-white">March 20, 2023</p>
                        <h3 className="uppercase text-3xl text-white">where can i get some ?</h3>
                        <p className="text-white">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quidem ab asperiores nulla error tempora, veritatis praesentium quibusdam sit, alias consequatur, suscipit obcaecati atque repellendus impedit voluptas voluptatibus dolorem corporis similique. Consequatur nam necessitatibus error ullam repellat quam, quo cumque iusto enim doloribus facere commodi. Nesciunt quae ratione quis officia quasi!</p>
                        <button className=" text-white border-b-3 shadow-2xl">Read More</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OurMenuSection;