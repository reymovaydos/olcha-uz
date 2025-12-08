import React from "react";
import ParticularItem from "./particularItem";
import "../store/cartshop.scss";
import img26 from "../../../public/images/img26.jpg";
import img27 from "../../../public/images/img27.jpg";
import img28 from "../../../public/images/img28.jpg";
import img29 from "../../../public/images/img29.jpg";
import img30 from "../../../public/images/img30.jpg";
import img31 from "../../../public/images/img31.jpg";
const Items = () => {
  const items = [
    {
      photo: img26,
      name: "Samsung Galaxy A17 Gray 8/256GB",
      price: 27600000,
      desc: "new laptop",
      id: 1,
    },
    {
      photo: img27,
      name: "Samsung Galaxy A17 Light Blue 8/256 GB",
      price: 27600000,
      desc: "new shoe",
      id: 2,
    },
    {
      photo: img28,
      name: "Samsung Galaxy A17 Gray 8/256GB",
      price: 27600000,
      desc: "new laptop",
      id: 3,
    },
    {
      photo: img29,
      name: "Samsung Galaxy A17 Light Blue 8/256 GB",
      price: 4119000,
      desc: "new shoe",
      id: 4,
    },
    {
      photo: img30,
      name: "Samsung Galaxy A17 Gray 8/256GB",
      price: 4119000,
      desc: "new laptop",
      id: 5,
    },
    {
      photo: img31,
      name: "Samsung Galaxy A17 Light Blue 8/256 GB",
      price: 2623900,
      desc: "new shoe",
      id: 6,
    },
  ];
  return (
    <>
      <div className="container">
        <ul>
          {items.map((item) => (
            <li key={item.price}>
              <ParticularItem
                photo={item.photo}
                name={item.name}
                price={item.price}
                desc={item.desc}
                id={item.id}
              />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};
export default Items;
