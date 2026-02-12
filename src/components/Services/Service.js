import React, { useEffect } from "react";
import "./Service.css"
import img1 from "../../assets/images/AC-service-carousel-main.avif";
import img2 from "../../assets/images/carpenter-carousel-main.avif";
import img3 from "../../assets/images/electrician-carousel-main.avif";
import img4 from "../../assets/images/fridge-repair-carousel-main.avif";
import img5 from "../../assets/images/plumber-carousel-main.avif";
import img6 from "../../assets/images/washing-machine-carousel-main.avif";
const Service = () => {
    useEffect(() => {
    if (window.$) {
      window.$(".owl-carousel").owlCarousel({
        items: 3,
        loop: true,
        margin: 10,
        autoplay: true,
        autoplayTimeout: 2000,
        autoplayHoverPause: true,
        responsive: {
          0: { items: 1 },
          768: { items: 2 },
          1024: { items: 3 }
        }
      });
    }
  }, []);
  return (
    <div className="container-fluid service">
      <div className="container text-center icon1">
        <span className="hammer-icon">
          <i className="bi bi-tools"></i>
        </span>
        <h3>lorem ipsum dolor </h3>
        <p>Provide a valid, navigable address as the href value. If you cannot provide a valid href, but still need the element to resemble a link, use a button and change</p>
      </div>
      <div className="owl-carousel owl-theme">

        <div className="item">
          <div className="service-card-overlay">
            <img src={img1} alt="AC Service" className="img-fluid" />
          </div>
          <div className="overlay-content">
            <h5>AC Service</h5>
            <p>Installation and all</p>
            <button className="btn btn-light btn-sm">Book now</button>
          </div>
        </div>

        <div className="item">
          <div className="service-card-overlay">
            <img src={img2} alt="Carpenter" className="img-fluid" />

            <div className="overlay-content">
              <h5>Carpenter</h5>
              <p>Furniture & Wood Repair</p>
              <button className="btn btn-light btn-sm">Book Now</button>
            </div>
          </div>
        </div>

        <div className="item">
          <div className="service-card-overlay">
            <img src={img3} alt="Electrician" className="img-fluid" />
          </div>
          <div className="overlay-content">
            <h5>Electrician</h5>
            <p>Repairs and service</p>
            <button className="btn btn-light btn-sm">Book now</button>
          </div>
        </div>

        <div className="item">
          <div className="service-card-overlay">
            <img src={img4} alt="Fridge Repair" className="img-fluid" />
          </div>
          <div className="overlay-content">
            <h5>Electrician</h5>
            <p>Repairs and service</p>
            <button className="btn btn-light btn-sm">Book now</button>
          </div>
        </div>

        <div className="item">
          <div className="service-card-overlay">
            <img src={img5} alt="Plumber" className="img-fluid" />
          </div>
          <div className="overlay-content">
            <h5>Plumber</h5>
            <p>Repairs and service</p>
            <button className="btn btn-light btn-sm">Book now</button>
          </div>
        </div>

        <div className="item">
          <div className="service-card-overlay">
            <img src={img6} alt="Washing Machine" className="img-fluid" />
          </div>
          <div className="overlay-content">
            <h5>Wasing Machine</h5>
            <p>Repairs and service</p>
            <button className="btn btn-light btn-sm">Book now</button>
          </div>
        </div>

      </div>
      <div className="container text-center icon1">
        <span className="hammer-icon">
          <i className="bi bi-tools"></i>
        </span>
        <h3>lorem ipsum dolor </h3>
        {/* <p>Provide a valid, navigable address as the href value. If you cannot provide a valid href, but still need the element to resemble a link, use a button and change</p> */}
      </div>
      <div className="container row">
        <div className="col">
          <div className="card">
            <div className="card-body">
              <img src="" alt=""/>
            </div>
          </div>
        </div>
        <div className="col"></div>
        <div className="col"></div>
        <div className="col"></div>
      </div>
    </div>
  )
}

export default Service
