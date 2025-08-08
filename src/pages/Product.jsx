import { useParams } from "react-router-dom";
import { shoes } from "../data/shoes";
import { /*useContext, */ useEffect, useState } from "react";
import { MyContext } from "../MyContext";

const Product = ({ setBasket = () => {} }) => {
    const { productId } = useParams();
    const [product, setProduct] = useState({
        id: 0,
        price: 0,
        title: "",
        description: "",
        photo_url: "",
        quantity: 0,
    });

    // const [someCtxValue, setSomeCtxValue] = useContext(MyContext);

    useEffect(() => {
        if (productId) {
            const _product = shoes.find((s) => s.id === Number(productId));
            if (_product) setProduct(_product);
            else setProduct(null);
        }
    }, [productId]);

    function addToBasket() {
        function basketCallback(basket = []) {
            if (basket.find((b) => b.id === product.id)) {
                const newBasket = basket.filter((b) => b.id !== product.id);
                return newBasket;
            } else {
                return [
                    ...basket,
                    {
                        ...product,
                        quantity: 1,
                    },
                ];
            }
        }

        setBasket(basketCallback);
    }

    // const changeValue = (e) => {
    //     setSomeCtxValue((ctx) => ({
    //         ...ctx,
    //         [e.target.name]: e.target.value,
    //     }));
    // };

    if (!product) {
        return <div className="w-full h-screen flex justify-center items-center text-2xl font-bold">Product Not Found!!! 🧐</div>;
    }

    return (
        <div className="p-3 flex w-full">
            <div className="w-1/3 mx-auto flex flex-col gap-y-3 p-3 bg-neutral-100 rounded-lg">
                <div className="w-full h-[350px] overflow-hidden flex items-center justify-center rounded-lg">
                    <img src={product.photo_url} />
                </div>
                <h1 className="font-bold text-4xl">{product.title}</h1>
                <article>{product.description}</article>
                <div className="flex justify-between">
                    <h4 className="font-bold text-2xl">Price: ${product.price}</h4>
                    <h4 className="font-bold text-2xl">Quantity: {product.quantity}</h4>
                </div>
                <button className="bg-emerald-500 w-full py-2 px-3 rounded-md cursor-pointer text-lg">Buy</button>
                <button className="w-full py-2 px-3 rounded-md cursor-pointer text-lg bg-amber-500" onClick={addToBasket}>
                    Add to basket
                </button>
                {/* <div>
                    <div>Name: {someCtxValue.name}</div>
                    <div>Color: {someCtxValue.color}</div>
                    <div>Size: {someCtxValue.size}</div>
                </div> */}
                {/* <div>
                    <input
                        type="text"
                        className="border border-neutral-400 px-2 py-1 text-lg mb-2"
                        name="name"
                        placeholder="name"
                        onChange={changeValue}
                    />
                    <input
                        type="text"
                        className="border border-neutral-400 px-2 py-1 text-lg mb-2"
                        name="color"
                        placeholder="color"
                        onChange={changeValue}
                    />
                    <input
                        type="text"
                        className="border border-neutral-400 px-2 py-1 text-lg mb-2"
                        name="size"
                        placeholder="size"
                        onChange={changeValue}
                    />
                </div> */}
            </div>
        </div>
    );
};

export default Product;
