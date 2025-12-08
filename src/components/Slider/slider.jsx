import img1 from "../../../public/images/img1.jpg";
import img2 from "../../../public/images/img2.jpg";
import img3 from "../../../public/images/img3.jpg";
import img4 from "../../../public/images/img4.jpg";
import img5 from "../../../public/images/img5.jpg";
import img6 from "../../../public/images/img6.jpg";
import img7 from "../../../public/images/img7.jpg";
import img8 from "../../../public/images/img8.png";
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import { Carousel } from "react-responsive-carousel";
import "./slider.scss";
import { useState, useEffect } from "react";
export const Slider = () => {
  const initialTime = 5 * 60 * 60; // 5 soat sekundlarda
  const [time, setTime] = useState(initialTime);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (t) => String(t).padStart(2, "0");

  const hours = formatTime(Math.floor(time / 3600));
  const minutes = formatTime(Math.floor((time % 3600) / 60));
  const seconds = formatTime(time % 60);
  const box = {
    padding: "6px 10px",
    border: "1px solid #ddd",
    borderRadius: "6px",
    fontSize: "18px",
    fontWeight: "600",
  };
  return (
    <>
      <div className="wrap-up">
        <Carousel
          width={"1000px"}
          className="slider"
          showArrows={true}
          swipeable={true}
        >
          <div className="slide">
            <img src={img1} alt="" />
          </div>
          <div className="slide">
            <img src={img2} alt="" />
          </div>
          <div className="slide">
            <img src={img3} alt="" />
          </div>
          <div className="slide">
            <img src={img4} alt="" />
          </div>
          <div className="slide">
            <img src={img5} alt="" />
          </div>
          <div className="slide">
            <img src={img6} alt="" />
          </div>
          <div className="slide">
            <img src={img7} alt="" />
          </div>
          <div className="slide">
            <img src={img8} alt="" />
          </div>
        </Carousel>
        <div className="production">
          <span className="tovar-kuni" style={{ fontSize: "20px", fontWeight: "600",}}>Товар дня</span>
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <div style={box}>{hours}</div> :<div style={box}>{minutes}</div> :
            <div style={box}>{seconds}</div>
          </div>
        </div>
      </div>
    </>
  );
};
