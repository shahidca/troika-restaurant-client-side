
const SectionTitle = ({headin, subHeading}) => {
    return (
        <div className="text-center w-4/12 mx-auto ">
            <h5 className="text-[#D99904] ">---{subHeading}---</h5>
            <div className="divider"></div>
            <h3 className="text-3xl uppercase mt-4 py-1">{headin}</h3>
            <div className="divider"></div>
        </div>
    );
};

export default SectionTitle;