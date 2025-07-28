import { useEffect, useState } from "react";
import { ponyApi } from "../lib/pony-api";

const Media = () => {
    const [pony, setPony] = useState([]);
    const [errorMessage, setErrorMessage] = useState("");

    async function getProducts() {
        ponyApi
            .get("/character/all")
            .then((resp) => {
                if (resp.status >= 200 && resp.status <= 226) {
                    setPony(resp.data.data);
                }
            })
            .catch((err) => {
                setErrorMessage(err.toString());
            });

        // await axios
        //     .get("/caracter/all")
        //     .then((resp) => {
        //         if (resp.status >= 200 && resp.status <= 226) {
        //             setPony(resp.data.data);
        //             console.log(resp.data);
        //         }
        //     })
        //     .catch((err) => {
        //         setErrorMessage(err.toString());
        //     });

        // const response = await fetch("https://ponyapi.net/v1/character/all", {
        //     method: "GET",
        // });

        // const data = await response.json();
        // setPony(data.data);
    }

    function register(formData) {
        console.log(formData);
    }

    useEffect(() => {
        getProducts();
    }, []);

    if (errorMessage) {
        return (
            <div className="flex justify-center items-center flex-col">
                <div>Oops, something went wron :/</div>
                <div>{errorMessage}</div>
            </div>
        );
    }

    return (
        <div>
            <div className="w-1/4 p-3 bg-neutral-200 mx-auto my-5">
                <form action={register} className="flex flex-col gap-y-3">
                    <input
                        type="text"
                        name="firstname"
                        placeholder="სახელი"
                        className="py-1 px-2 text-lg rounded-md border border-neutral-500 bg-white"
                    />
                    <input
                        type="text"
                        name="lastname"
                        placeholder="გვარი"
                        className="py-1 px-2 text-lg rounded-md border border-neutral-500 bg-white"
                    />
                    <input
                        type="email"
                        name="email"
                        placeholder="ელ-ფოსტა"
                        className="py-1 px-2 text-lg rounded-md border border-neutral-500 bg-white"
                    />
                    <input
                        type="text"
                        name="phonenumber"
                        placeholder="ტელ. ნომერი"
                        className="py-1 px-2 text-lg rounded-md border border-neutral-500 bg-white"
                    />
                    <button className="bg-emerald-500 hover:bg-emerald-500/90 py-2 rounded-lg">Register</button>
                </form>
            </div>
            <div className="p-3 grid grid-cols-4 gap-3">
                {pony.map((p) => {
                    return (
                        <div key={p.id} className="p-3 rounded-lg shadow-md flex flex-col gap-y-3 items-center">
                            <div className="h-[300px] flex items-center overflow-hidden justify-center">
                                <img src={p.image[0]} alt={p.alias} className="w-full" />
                            </div>
                            <h2 className="text-2xl font-bold">{p.name}</h2>
                            <article>{p.residence}</article>
                            <p className={`${p.sex === "Female" ? "text-emerald-500" : "text-amber-500"}`}>{p.sex}</p>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Media;
