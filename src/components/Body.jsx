import Carousel from "./Carousel";
import ShoesSection from "./ShoesSection";

const Body = ({ setBasket = () => {}, basket = [] }) => {
    return (
        <div>
            <Carousel />
            <ShoesSection setBasket={setBasket} basket={basket} />
        </div>
    );
};

export default Body;
