import ShoesSection from "../components/ShoesSection";

const Products = ({ setBasket = () => {}, basket = [] }) => {
    return (
        <div>
            <ShoesSection setBasket={setBasket} basket={basket} />
        </div>
    );
};

export default Products;
