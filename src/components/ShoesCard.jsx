import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const _shoe = {
    id: 0,
    price: 0,
    title: "",
    description: "",
    photo_url: "",
    quantity: 0,
};

const ShoesCard = ({ shoe = _shoe, setBasket = () => {}, basket = [] }) => {
    // let {price, title, description, photo_url} = shoe;

    // Understanding event types and component lifecycle;
    // const [state_1, setState_1] = useState(2);
    // const [state_2, setState_2] = useState(3);
    // const [onTrigger, setOnTrigger] = useState(0);

    // -----  UPDATE = როდესაც სთეითი ან ფროფსი ნახლდება
    // -----  MOUNT = როდესაც კომპონენტი იტვირთება დომში
    // -----  UMOUNT = როდესაც კომპონენტი იშლება

    // useEffect(() => {
    //     setOnTrigger(onTrigger + 1);
    // }, [state_1, state_2]);
    // Understanding event types and component lifecycle;

    const [hasBasket, setHasBasket] = useState(false);

    function addToBasket() {
        function basketCallback(basket = []) {
            if (basket.find((b) => b.id === shoe.id)) {
                const newBasket = basket.filter((b) => b.id !== shoe.id);
                return newBasket;
            } else {
                return [
                    ...basket,
                    {
                        ...shoe,
                        quantity: 1,
                    },
                ];
            }
        }

        setBasket(basketCallback);
    }

    useEffect(() => {
        if (basket.find((b) => b.id === shoe.id)) setHasBasket(true);
        else setHasBasket(false);
    }, [basket]);

    // useEffect(() => {
    //     const div_1 = document.getElementById("div-1");
    //     div_1.innerHTML = "ioane natroshvili";
    // }, []);

    return (
        <div className="mx-auto bg-neutral-100 shadow-lg p-3 w-full">
            <div className="h-[250px] overflow-hidden flex items-center rounded-lg w-full">
                <img src={shoe.photo_url} className="w-full" alt="no surati" />
            </div>
            <div className="p-2">
                <Link to={`/products/${shoe.id}`} className="font-bold text-lg py-2">
                    {shoe.title}
                </Link>
                <p className="mt-3 h-32 overflow-y-auto">{shoe.description}</p>
                <div className="flex items-center gap-x-3 py-3">
                    <button
                        className={`w-full py-2 px-3 rounded-md cursor-pointer text-lg ${!hasBasket ? "bg-amber-500" : "bg-red-500 text-white"}`}
                        onClick={addToBasket}>
                        Basket {!hasBasket ? "+" : "-"}
                    </button>
                    <button className="bg-emerald-500 w-full py-2 px-3 rounded-md cursor-pointer text-lg">buy ${shoe.price}</button>
                </div>

                {/* Understanding event types and component lifecycle */}
                {/* <div className="flex flex-col justify-center gap-y-3 py-3">
                    <button className="bg-amber-500 w-full py-2 px-3 rounded-md cursor-pointer text-lg" onClick={() => setState_1(state_1 + 1)}>
                        დათრიგერებული
                    </button>
                    <button className="bg-emerald-500 w-full py-2 px-3 rounded-md cursor-pointer text-lg" onClick={() => setState_2(state_2 + 1)}>
                        არა დათრიგერებული
                    </button>
                    <div className="flex gap-x-3">
                        <span className="w-full">STATE_1: {state_1}</span>
                        <span className="w-full">STATE_2: {state_2}</span>
                    </div>
                    <span>ON_TRIGGER: {onTrigger}</span>
                </div> */}
            </div>
        </div>
    );
};

export default ShoesCard;
