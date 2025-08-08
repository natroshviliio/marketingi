import "./App.css";
import Body from "./components/Body";
import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Pricing from "./pages/Pricing";
import About from "./pages/About";
import ErrorPage from "./pages/ErrorPage";
import Home from "./pages/Home";
import Features from "./pages/Features";
import Products from "./pages/Products";
import Product from "./pages/Product";
import Media from "./pages/Media";
// import { MyContext } from "./MyContext";

import { store } from "./store/store";
import { Provider } from "react-redux";
import Counter from "./pages/Counter";

// import { useJwt, decodeToken } from "react-jwt";

// import axios from "axios";
// const myToken =
//     "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1lIjoiaW9hbmUiLCJsYXN0bmFtZSI6Im5hdHJvc2h2aWxpIiwiaWF0IjoxNzU0MDY2NDI1fQ.ceY-esOZrhf9a-in9JkETwUNYNXdz3sr4a2SvZ2mMKE";

// function App() {
//     const [x, setX] = useState(100);
//     const [name, setName] = useState("Ioane Natroshvili");
//     const [isRegister, setIsRegister] = useState(true);

//     function changeRegistration() {
//         setIsRegister(!isRegister);
//     }

//     return (
//         <div className="">
//             <button onClick={() => setX(x + 10)}>Increase Number</button>
//             <button onClick={() => setName("Luka Gabatashvili")}>Rename</button>
//             <button onClick={changeRegistration}>Change Registration</button>
//             <div>{x}</div>
//             <div>{name}</div>

//             <div className="p-4">
//                 {isRegister ? (
//                     <div className="col-4 bg-primary p-4">
//                         <div className="row g-3">
//                             <div className="col-sm-7">
//                                 <input type="text" className="form-control" placeholder="City" aria-label="City" />
//                             </div>
//                             <div className="col-sm">
//                                 <input type="text" className="form-control" placeholder="State" aria-label="State" />
//                             </div>
//                             <div className="col-sm">
//                                 <input type="text" className="form-control" placeholder="Zip" aria-label="Zip" />
//                             </div>
//                         </div>
//                     </div>
//                 ) : (
//                     <div className="col-4 bg-primary p-4">
//                         <div className="col-auto">
//                             <label className="visually-hidden" htmlFor="autoSizingInput">
//                                 Name
//                             </label>
//                             <input type="text" className="form-control" id="autoSizingInput" placeholder="Jane Doe" />
//                         </div>
//                         <div className="col-auto">
//                             <label className="visually-hidden" htmlFor="autoSizingInputGroup">
//                                 Username
//                             </label>
//                             <div className="input-group">
//                                 <div className="input-group-text">@</div>
//                                 <input type="text" className="form-control" id="autoSizingInputGroup" placeholder="Username" />
//                             </div>
//                         </div>
//                         <div className="col-auto">
//                             <label className="visually-hidden" htmlFor="autoSizingSelect">
//                                 Preference
//                             </label>
//                             <select className="form-select" id="autoSizingSelect">
//                                 <option selected="">Choose...</option>
//                                 <option value={1}>One</option>
//                                 <option value={2}>Two</option>
//                                 <option value={3}>Three</option>
//                             </select>
//                         </div>
//                         <div className="col-auto">
//                             <div className="form-check">
//                                 <input className="form-check-input" type="checkbox" id="autoSizingCheck" />
//                                 <label className="form-check-label" htmlFor="autoSizingCheck">
//                                     Remember me
//                                 </label>
//                             </div>
//                         </div>
//                         <div className="col-auto">
//                             <button type="submit" className="btn btn-primary">
//                                 Submit
//                             </button>
//                         </div>
//                     </div>
//                 )}
//             </div>
//         </div>
//     );
// }

function App() {
    const [basket, setBasket] = useState([]);

    // const [someCtxValue, setSomeCtxValue] = useState({
    //     name: "Nike",
    //     color: "gray",
    //     size: 41,
    // });

    // const token = useJwt(myToken);
    // const dtoken = decodeToken(myToken);

    // axios.get("http://example.com", {
    //     headers: {
    //         Authorization:
    //             "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1lIjoiaW9hbmUiLCJsYXN0bmFtZSI6Im5hdHJvc2h2aWxpIiwiaWF0IjoxNzU0MDY2NDI1fQ.ceY-esOZrhf9a-in9JkETwUNYNXdz3sr4a2SvZ2mMKE",
    //     },
    // });

    // useEffect(() => {
    //     console.log(token, dtoken);
    // }, []);

    return (
        // <MyContext.Provider value={[someCtxValue, setSomeCtxValue]}>
        //     <Routes>
        //         <Route element={<Home basket={basket} />}>
        //             <Route index path="/" element={<Body setBasket={setBasket} basket={basket} />} />
        //             <Route path="/products/" element={<Products setBasket={setBasket} basket={basket} />} />
        //             <Route path="/products/:productId" element={<Product setBasket={setBasket} />} />
        //             <Route path="/media" element={<Media />} />
        //         </Route>
        //         <Route path="*" element={<ErrorPage />} />
        //     </Routes>
        // </MyContext.Provider>
        <Provider store={store}>
            <Routes>
                <Route element={<Home basket={basket} />}>
                    <Route index path="/" element={<Body setBasket={setBasket} basket={basket} />} />
                    <Route path="/products/" element={<Products setBasket={setBasket} basket={basket} />} />
                    <Route path="/products/:productId" element={<Product setBasket={setBasket} />} />
                    <Route path="/media" element={<Media />} />
                </Route>
                <Route path="/counter" element={<Counter />} />

                <Route path="*" element={<ErrorPage />} />
            </Routes>
        </Provider>
    );
}

export default App;
