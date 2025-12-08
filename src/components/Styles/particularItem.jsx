import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../store/cartsSlice";
import { ShoppingCart } from "@mui/icons-material";

const ParticularItem = ({ name, id, price, desc, photo }) => {
  const dispatch = useDispatch();
  const addCart = () => {
    dispatch(addToCart({ name, id, price, desc, photo, totalPrice: price }));
  };

  return (
    <div className="items">
      <div className="card-element">
        <img src={photo} alt="" />
        <h2>{name}</h2>
        <span>{price}</span>
        <br />
        <button onClick={addCart} className="adder">
          <ShoppingCart />
        </button>
      </div>    
    </div>
  );
};

export default ParticularItem;
