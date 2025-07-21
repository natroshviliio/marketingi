import { useRef, useState } from "react";
import Modal from "./Modal/Modal";

const Footer = () => {
    // const [firstname, setFirstname] = useState("");

    const [clientInfo, setClientInfo] = useState({
        firstname: "",
        lastname: "",
        email: "",
        phone: "",
        message: "",
    });

    const [messageStatus, setMessageStatus] = useState("");

    const homeRef = useRef(document.createElement("div"));
    const footerRef = useRef(document.createElement("div"));

    // const handleChangeFirstname = (e) => setFirstname(e.target.value);

    const handleChangeClientInfo = (e) => {
        // console.log(e.target.name);
        // console.log(clientInfo[e.target.name]);

        const { name, value } = e.target;

        const _clientInfo = { ...clientInfo };
        _clientInfo[name] = value;
        setClientInfo(_clientInfo);

        // ცვლადების შექმნის გარეშე მოკლე გზა
        // setClientInfo({ ...clientInfo, [name]: value });
    };

    const sendMessage = () => {
        const isValid = clientInfo.firstname && clientInfo.lastname && clientInfo.email && clientInfo.phone && clientInfo.message;
        if (isValid) {
            setMessageStatus("შეტყობინება წარმატებით გაიგზავნა ✨🤘");
        } else {
            setMessageStatus("გთხოვთ შეავსოთ ყველა ველი რათა მოახერხოთ შეტყობინების გაგზავნა 🥹");
        }

        footerRef.current.classList.replace("hidden", "flex");
    };

    const changeHomeColor = () => {
        if (homeRef.current) {
            homeRef.current.style.color = "green";
        }
    };

    // useEffect(() => {

    // }, [])

    return (
        <div className="px-8 py-5 bg-neutral-900 text-white flex gap-x-4">
            <div className="flex flex-col gap-y-3 flex-[2]">
                <div ref={homeRef}>Home</div>
                <div>About</div>
                <div>Contact</div>
                <div onClick={changeHomeColor}>Something else</div>
            </div>
            {/* <div></div>  */}
            <div className="flex flex-col gap-y-4 mx-auto flex-[1]">
                <div className="text-2xl">კონტაქტი</div>
                <div className="flex flex-col gap-y-3 w-full">
                    <div className="flex gap-x-3 w-full">
                        <input
                            type="text"
                            className="px-3 py-2 w-full bg-white text-neutral-900 text-lg rounded-md"
                            placeholder="სახელი"
                            value={clientInfo.firstname}
                            name="firstname"
                            onChange={handleChangeClientInfo}
                        />
                        <input
                            type="text"
                            className="px-3 py-2 w-full bg-white text-neutral-900 text-lg rounded-md"
                            placeholder="გვარი"
                            value={clientInfo.lastname}
                            name="lastname"
                            onChange={handleChangeClientInfo}
                        />
                    </div>
                    <div className="flex gap-x-3">
                        <input
                            type="text"
                            className="px-3 py-2 w-full bg-white text-neutral-900 text-lg rounded-md"
                            placeholder="ელ-ფოსტა"
                            value={clientInfo.email}
                            name="email"
                            onChange={handleChangeClientInfo}
                        />
                        <input
                            type="text"
                            className="px-3 py-2 w-full bg-white text-neutral-900 text-lg rounded-md"
                            placeholder="ტელ. ნომერი"
                            value={clientInfo.phone}
                            name="phone"
                            onChange={handleChangeClientInfo}
                        />
                    </div>
                    <div className="flex flex-col gap-y-3">
                        <textarea
                            className="px-3 py-2 w-full bg-white text-neutral-900 text-lg rounded-md"
                            placeholder="დაწერეთ რამე..."
                            value={clientInfo.message}
                            name="message"
                            onChange={handleChangeClientInfo}></textarea>
                        <button className="py-2 px-3 bg-emerald-500 text-white rounded-md cursor-pointer" onClick={sendMessage}>
                            გაგზავნა
                        </button>
                    </div>
                </div>
            </div>
            <Modal footerRef={footerRef} message={messageStatus} setMessageStatus={setMessageStatus} />
        </div>
    );
};

export default Footer;
