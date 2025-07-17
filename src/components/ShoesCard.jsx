const _shoe = {
    price: 0,
    title: "",
    description: "",
    photo_url: "",
};

const ShoesCard = ({ shoe = _shoe, setBasket = () => {} }) => {
    // let {price, title, description, photo_url} = shoe;

    function addToBasket(shoe = _shoe) {
        function basketCallback(basket) {
            return [...basket, shoe];
        }

        setBasket(basketCallback);
    }
    return (
        <div className="mx-auto bg-neutral-100 shadow-lg p-3">
            <div className="h-[250px] overflow-hidden flex items-center rounded-lg">
                <img src={shoe.photo_url} className="card-img-top" alt="no surati" />
            </div>
            <div className="p-2">
                <h5 className="font-bold text-lg py-2">{shoe.title}</h5>
                <p className="mt-3 h-32 overflow-y-auto">{shoe.description}</p>
                <div className="flex items-center gap-x-3 py-3">
                    <button className="bg-amber-500 w-full py-2 px-3 rounded-md cursor-pointer text-lg" onClick={() => addToBasket(shoe)}>
                        Basket +
                    </button>
                    <button className="bg-emerald-500 w-full py-2 px-3 rounded-md cursor-pointer text-lg">buy ${shoe.price}</button>
                </div>
            </div>
        </div>
    );
};

export default ShoesCard;
