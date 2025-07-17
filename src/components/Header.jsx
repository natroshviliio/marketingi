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
                            <a href="#">Home</a>
                        </li>
                        <li>
                            <a href="#">Features</a>
                        </li>
                        <li>
                            <a href="#">Pricing</a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Header;
