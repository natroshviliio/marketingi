import React, { useState } from "react";

const Basket = ({ basket = [] }) => {
    const [expanded, setExpanded] = useState(true);

    return expanded ? (
        <ExpandedBasket basket={basket} setExpanded={setExpanded} />
    ) : (
        <button
            className="bg-neutral-100 flex items-center justify-center text-black rounded-md text-4xl right-[30px] top-[70px] px-2 py-1 fixed cursor-pointer"
            onClick={() => setExpanded(!expanded)}>
            +
        </button>
    );
};

const ExpandedBasket = ({ basket = [], setExpanded = () => {} }) => {
    return (
        <div className="fixed w-[500px] right-[30px] top-[30px] bg-white z-[999] max-h-[550px] overflow-y-scroll p-3 flex flex-col rounded-lg shadow-md">
            <button
                className="bg-neutral-900 text-white px-3 py-1 rounded-md text-lg ml-auto"
                style={{ cursor: "pointer", userSelect: "none" }}
                onClick={() => setExpanded((expand) => !expand)}>
                ―
            </button>
            <div className="fs-4 px-3 py-3 flex items-center justify-between text-lg border-0 border-b border-neutral-200">
                <b>Basket</b>
                <b>${basket.map((shoe) => shoe.price).reduce((a, b) => a + b, 0)}</b>
            </div>
            <b>{basket.length} ცალი</b>
            <div className="p-3">
                {basket.map((shoe, i) => {
                    return (
                        <div key={i} className="flex gap-3 bg-neutral-900 text-white p-2 rounded-md mt-3">
                            <div className="flex flex-col justify-center gap-y-3">
                                <div className="w-[150px] h-[100px] overflow-hidden">
                                    <img src={shoe.photo_url} alt={shoe.title} className="w-full" />
                                </div>
                                <div className="text-white">
                                    <b>Price:</b> <span className="text-emerald-500">${shoe.price}</span>
                                    <b></b> <span className="text-emerald-500">${shoe.price}</span>
                                </div>
                            </div>
                            <div className="flex flex-col gap-y-3">
                                <div className="text-lg">
                                    <b>Title:</b> {shoe.title}
                                </div>
                                <div className="h-[100px] max-h-[100px] overflow-y-auto">
                                    <b>Description:</b> {shoe.description}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Basket;
