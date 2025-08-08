import { Link } from "react-router-dom";

const Header = () => {
    return (
        <nav className="bg-neutral-900 text-neutral-200">
            <div className="flex items-center px-8 py-5">
                <a className="text-2xl" href="#">
                    ფეხსაცმლები
                </a>
                <div className="flex ml-auto" id="navbarNav">
                    <ul className="flex gap-x-5">
                        <li>
                            <Link to="/">Home</Link>
                        </li>
                        <li>
                            <Link to="/counter">Counter</Link>
                        </li>
                        <li>
                            <Link to="/products/">Products</Link>
                        </li>
                        <li>
                            <Link to="/media">media</Link>
                        </li>
                        <li>
                            <Link to="/features">Features</Link>
                        </li>
                        <li>
                            <Link to="/about">About</Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Header;
