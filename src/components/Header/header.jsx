import SearchIcon from "@mui/icons-material/Search";
import SignalCellularAltIcon from "@mui/icons-material/SignalCellularAlt";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import HowToRegIcon from "@mui/icons-material/HowToReg";
import "./header.scss";
import { useState, useEffect } from "react";
import { setShowCart } from "../store/cartsSlice";
import { useSelector, useDispatch } from "react-redux";

export const Header = () => {
  const dispatch = useDispatch();
  const elements = useSelector((state) => state.reducer.itemList);
  const state = useSelector((state) => state.reducer.showCart);
  const showElements = () => {
    dispatch(setShowCart(state));
  };
  const [theme, setTheme] = useState("light");
  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };
  useEffect(() => {
    document.body.classList.toggle("dark", theme === "dark");
  }, [theme]);
  return (
    <>
      <div className="header">
        <div className="header-container">
          <h1 className="olcha-logo">Olcha</h1>
          <div className="menu">
            <span></span>
            <span></span>
            <span></span>
          </div>
          <input type="text" placeholder="Поиск по каталогу" />
          <div className="search">
            <SearchIcon />
          </div>
          <div className="signal-pro">
            <SignalCellularAltIcon />
            <p>Сравнение</p>
          </div>
          <div className="favorite">
            <FavoriteBorderIcon />
            <p>Избранные</p>
          </div>
          <div className="korzina">
            <button onClick={showElements}><ShoppingCartIcon/> {elements.length}</button>
            <p>Корзина</p>
          </div>
          <div className="reg">
            <HowToRegIcon />
            <p>Войти</p>
          </div>
          <button className="theme-btn" onClick={toggleTheme}>
            {theme === "light" ? "🌙" : "☀️"}
          </button>
        </div>
      </div>
    </>
  );
};
