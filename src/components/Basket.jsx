import React, { useState } from "react";

const Basket = ({ basket = [] }) => {
    const [expanded, setExpanded] = useState(true);

    return expanded ? (
        <ExpandedBasket basket={basket} setExpanded={setExpanded} />
    ) : (
        <button
            className="btn btn-dark position-absolute d-flex justify-content-center align-items-center roudned-4"
            style={{ width: 50, height: 60, top: 30, right: 30, zIndex: 999, fontSize: "3rem" }}
            onClick={() => setExpanded(!expanded)}>
            +
        </button>
    );
};

const ExpandedBasket = ({ basket = [], setExpanded = () => {} }) => {
    return (
        <div
            className="position-absolute shadow-lg bg-light rounded-3 p-3 col-3 overflow-hidden overflow-y-scroll"
            style={{ maxHeight: 550, top: 30, right: 30, zIndex: 999 }}>
            <button
                className="btn btn-dark fs-5 p-0 col-1 d-flex justify-content-center align-items-center rounded-4 ms-auto"
                style={{ cursor: "pointer", userSelect: "none" }}
                onClick={() => setExpanded((expand) => !expand)}>
                ―
            </button>
            <div className="fs-4 p-3 d-flex">
                <b>Basket</b>
                <b className="ms-auto">${basket.map((shoe) => shoe.price).reduce((a, b) => a + b, 0)}</b>
            </div>
            <div className="p-3">
                {basket.map((shoe, i) => {
                    return (
                        <div key={i} className="d-flex gap-3 bg-dark text-white p-2 rounded-3 mt-3">
                            <img src={shoe.photo_url} alt={shoe.title} className="col-4" />
                            <div className="d-flex flex-column">
                                <div>
                                    <b>Title:</b> {shoe.title}
                                </div>
                                <div>
                                    <b>Description:</b> {shoe.description}
                                </div>
                                <div>
                                    <b>Price:</b> {shoe.price}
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
