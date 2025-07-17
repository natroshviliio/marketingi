import ShoesCard from "./ShoesCard";
import { shoes } from "../data/shoes";

const ShoesSection = ({ setBasket = () => {} }) => {
    return (
        <div className="bg-neutral-50 container mx-auto p-3">
            <div className="grid grid-cols-3 gap-5">
                {shoes.map((shoe, i) => {
                    return <ShoesCard key={i} shoe={shoe} setBasket={setBasket} />;
                })}
            </div>
        </div>
    );
};

export default ShoesSection;
