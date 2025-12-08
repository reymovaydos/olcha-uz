import "./reklama.scss";
import { useState, useRef } from "react";
import { images } from "../imgSlide";

export const Advertise = () => {
  const carouselRef = useRef( );

  const next = () => {
    carouselRef.current.scrollBy({ left: 320, behavior: "smooth" });
  };

  const prev = () => {
    carouselRef.current.scrollBy({ left: -320, behavior: "smooth" });
  };
  return (
    <div className="card-carousel-container">
      <button  className="nav-btn left" onClick={prev}>
        ❮
      </button>

      <div className="card-carousel" ref={carouselRef}> 
        {images.map((card) => (
          <div className="card" key={card.id}>
            <img src={card.img} alt="" />
            <a href="">{card.title}</a>
          </div>
        ))}
      </div>

      <button className="nav-btn right" onClick={next}>
        ❯
      </button>
    </div>
  );
};
