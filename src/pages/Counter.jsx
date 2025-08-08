import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, changeFirstname, changeLastname, changePhone } from "../store/counterSlice";

const Counter = () => {
    const { value, first_name, last_name, phone } = useSelector((state) => state.counter);
    const dispatcher = useDispatch();

    return (
        <div className="p-3">
            <div className="text-2xl font-bold my-2">Counter</div>
            <div className="flex flex-col gap-y-3 w-fit">
                <ul>
                    <li>Firstname: {first_name}</li>
                    <li>Lastname: {last_name}</li>
                    <li>Phone: {phone}</li>
                    <li>Value: {value}</li>
                </ul>
                <div className="flex gap-x-2">
                    <button className="px-3 py-1 rounded-sm bg-orange-400 text-white cursor-pointer" onClick={() => dispatcher(increment())}>
                        Increment
                    </button>
                    <button className="px-3 py-1 rounded-sm bg-orange-400 text-white cursor-pointer" onClick={() => dispatcher(decrement())}>
                        Decrement
                    </button>
                </div>
                <div className="flex gap-x-2">
                    <input
                        className="border border-neutral-500 px-2 py-1"
                        type="text"
                        placeholder="სახელი"
                        onChange={(e) => dispatcher(changeFirstname(e.target.value))}
                    />
                    <input
                        className="border border-neutral-500 px-2 py-1"
                        type="text"
                        placeholder="გვარი"
                        onChange={(e) => dispatcher(changeLastname(e.target.value))}
                    />
                    <input
                        className="border border-neutral-500 px-2 py-1"
                        type="text"
                        placeholder="ტელეფონი"
                        onChange={(e) => dispatcher(changePhone(e.target.value))}
                    />
                </div>
            </div>
        </div>
    );
};

export default Counter;
