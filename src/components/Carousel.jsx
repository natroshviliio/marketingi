const Carousel = () => {
    return (
        <div id="carouselExample" className="carousel slide shadow-sm">
            <div className="carousel-inner">
                <div className="carousel-item active">
                    <img
                        src="https://onedegree.com.pk/cdn/shop/files/39_6fb6be73-ff30-4df7-868e-00bb9b0d7771.jpg?v=1706092698&width=1206"
                        className="d-block  mx-auto"
                        alt="..."
                        style={{ height: 450 }}
                    />
                </div>
                <div className="carousel-item">
                    <img
                        src="https://happygentleman.com/wp-content/uploads/2019/11/8058-11-mens-patent-black-crocodile-style-pu-leather-shoes-2.jpg"
                        className="d-block mx-auto"
                        alt="..."
                        style={{ height: 450 }}
                    />
                </div>
                <div className="carousel-item">
                    <img
                        src="https://www.cnes.co/cdn/shop/products/Z6A_8605.jpg?v=1651820856"
                        className="d-block mx-auto"
                        alt="..."
                        style={{ height: 450 }}
                    />
                </div>
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true" />
                <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true" />
                <span className="visually-hidden">Next</span>
            </button>
        </div>
    );
};

export default Carousel;
