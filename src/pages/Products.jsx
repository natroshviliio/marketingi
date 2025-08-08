import ShoesSection from "../components/ShoesSection";
import { useReducer } from "react";

function myReducer(state, action) {
    switch (action.type) {
        case "like": {
            return {
                ...state,
                likes: state.likes + 1,
            };
        }
        case "dislike": {
            return {
                ...state,
                likes: state.likes - 1,
            };
        }
        case "firstname": {
            return {
                ...state,
                firstname: action.firstname,
            };
        }
        case "lastname": {
            return {
                ...state,
                lastname: action.lastname,
            };
        }
    }

    throw Error("Type you use does not exist", action.type);
}

const initialState = {
    firstname: "ioane",
    lastname: "natroshvili",
    age: 28,
    phone_number: "555999888",
    email: "i.natroshvili@ssu.edu.ge",
    likes: 0,
};

const Products = ({ setBasket = () => {}, basket = [] }) => {
    const [user, dispatch] = useReducer(myReducer, initialState);

    function like() {
        dispatch({ type: "like" });
    }

    function dislike() {
        dispatch({ type: "dislike" });
    }

    function handleChangeValue(e) {
        dispatch({ type: e.target.name, [e.target.name]: e.target.value });
    }

    return (
        <div>
            <div>
                <ul className="p-3">
                    <li>
                        Name: {user.firstname} {user.lastname}
                    </li>
                    <li>Age: {user.age}</li>
                    <li>Phone: {user.phone_number}</li>
                    <li>Email: {user.email}</li>
                    <li>User Likes: {user.likes}</li>
                </ul>
                <div className="flex gap-x-4 px-3">
                    <button className="px-3 py-1 cursor-pointer bg-emerald-500 rounded-md" onClick={like}>
                        Like
                    </button>
                    <button className="px-3 py-1 bg-red-500 text-white rounded-md cursor-pointer" onClick={dislike}>
                        Dislike
                    </button>
                </div>
                <div className="p-3 flex flex-col gap-y-3">
                    <input
                        type="text"
                        className="px-2 py-1 text-lg border border-neutral-400"
                        name="firstname"
                        placeholder="firstname"
                        onChange={handleChangeValue}
                    />
                    <input
                        type="text"
                        className="px-2 py-1 text-lg border border-neutral-400"
                        name="lastname"
                        placeholder="lastname"
                        onChange={handleChangeValue}
                    />
                </div>
            </div>
            <ShoesSection setBasket={setBasket} basket={basket} />
        </div>
    );
};

export default Products;
