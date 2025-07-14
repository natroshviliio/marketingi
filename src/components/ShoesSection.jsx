import ShoesCard from "./ShoesCard";
import { shoes } from "../data/shoes";

const ShoesSection = ({ setBasket = () => {} }) => {
    return (
        <div className="bg-light p-3">
            <div className="row gap-3">
                {shoes.map((shoe, i) => {
                    return <ShoesCard key={i} shoe={shoe} setBasket={setBasket} />;
                })}
            </div>
        </div>
    );
};

export default ShoesSection;
