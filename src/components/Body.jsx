import Carousel from "./Carousel";
import ShoesSection from "./ShoesSection";

const Body = ({ setBasket = () => {} }) => {
    return (
        <div>
            <Carousel />
            <ShoesSection setBasket={setBasket} />
        </div>
    );
};

export default Body;
