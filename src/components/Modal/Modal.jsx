const Modal = ({ footerRef = { current: document.createElement("div") }, message = "", setMessageStatus = () => {} }) => {
    const closeModal = () => {
        footerRef.current.classList.replace("flex", "hidden");
        setMessageStatus("");
    };

    return (
        <div className="bg-neutral-800/25 w-full h-screen fixed top-0 left-0 justify-center items-center text-black hidden" ref={footerRef}>
            <div className="w-1/3 p-3 bg-white rounded-lg flex flex-col gap-y-4">
                <div className="text-xl font-bold">შეტყობინება</div>
                <div className="p-3 text-lg">{message}</div>
                <div className="flex items-center gap-x-3 p-3">
                    <button className="ml-auto bg-amber-500 px-3 py-2 rounded-md cursor-pointer" onClick={closeModal}>
                        დახურვა
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Modal;
