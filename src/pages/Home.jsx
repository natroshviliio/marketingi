import { Outlet } from "react-router-dom";
import Footer from "../components/Footer";
import Header from "../components/Header";
import Basket from "../components/Basket";

const Home = ({ basket = [] }) => {
    return (
        <div>
            {basket.length > 0 && <Basket basket={basket} />}
            <Header />
            <Outlet />
            <Footer />
        </div>
    );
};

export default Home;
