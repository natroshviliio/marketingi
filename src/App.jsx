import "bootstrap/dist/css/bootstrap.css";
import "bootstrap/dist/js/bootstrap.js";
import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Body from "./components/Body";
import { useState } from "react";
import Basket from "./components/Basket";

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

    console.log(basket, "FROM APP.JS");

    return (
        <div className="container">
            {basket.length > 0 && <Basket basket={basket} />}
            <Header />
            <Body setBasket={setBasket} />
            <Footer />
        </div>
    );
}

export default App;
