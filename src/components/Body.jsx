import /* useCallback,  useEffect, useMemo, useState */ "react";
import Carousel from "./Carousel";
import ShoesSection from "./ShoesSection";

const Body = ({ setBasket = () => {}, basket = [] }) => {
    // const [count, setCount] = useState(0);

    // const [count2, setCount2] = useState(0);

    // const memoizedValue = useMemo(() => calculate(count), [count]);

    // useEffect(() => {
    //     calculate(count);
    // }, [count]);

    // function debounce(fun = () => {}) {
    //     let timeout;

    //     return function () {
    //         clearTimeout(timeout);

    //         timeout = setTimeout(() => {
    //             fun();

    //             setCount2((c2) => c2 + 10);
    //         }, 500);
    //     };
    // }

    // const myDebounce = useCallback(
    //     debounce(() => {
    //         setCount((c) => c + 1);
    //     }),
    //     [count2]
    // );

    return (
        <div>
            <Carousel />
            {/* <div className="flex flex-col gap-y-4">
                <div>{memoizedValue}</div>
                <div>{count2} ---- Count 2</div>
                <button className="px-4 py-2 text-lg bg-emerald-500 rounded-md cursor-pointer" onClick={() => setCount((c) => c + 1)}>
                    Click Me
                </button>
                <button className="px-4 py-2 text-lg bg-emerald-500 rounded-md cursor-pointer" onClick={() => setCount2((c2) => c2 + 1)}>
                    Click Me 2
                </button>
                <div>{count}</div>
                <button className="px-4 py-2 text-lg bg-emerald-500 rounded-md cursor-pointer" onClick={myDebounce}>
                    DEBOUNCE
                </button>
            </div> */}
            <ShoesSection setBasket={setBasket} basket={basket} />
        </div>
    );
};

export default Body;

// const calculate = (num = 0) => {
//     for (let i = 0; i < 5000000000; i++) {
//         num += 1;
//     }

//     return num;
// };
