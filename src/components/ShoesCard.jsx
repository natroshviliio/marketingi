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
            // console.log(basket, "FROM ShoesCard.JSX");
            // console.log([...basket, shoe], "FROM ShoesCard.JSX 2");

            return [...basket, shoe];
        }

        setBasket(basketCallback);
    }

    return (
        <div className="card mx-auto" style={{ width: "18rem" }}>
            <img src={shoe.photo_url} className="card-img-top" alt="no surati" />
            <div className="card-body">
                <h5 className="card-title">{shoe.title}</h5>
                <p className="card-text">{shoe.description}</p>
                <div className="d-flex gap-3 align-items-center col-12">
                    <button className="btn btn-warning col" onClick={() => addToBasket(shoe)}>
                        Basket +
                    </button>
                    <button className="btn btn-success col">buy ${shoe.price}</button>
                </div>
            </div>
        </div>
    );
};

export default ShoesCard;
