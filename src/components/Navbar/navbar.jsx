import "./navbar.scss";
import { Button } from "@mui/material";
export const Navbar = () => {
  return (
    <>
      <div className="navbar">
        <div className="navbar-left">
          <ul>
            <a href="" className="karta">0% Рассрочка</a>
            <a href="" className="skidka">Скидки</a>
            <a href="" className="karta">Розыгрыши</a>
            <a href="" className="sayt">Карта сайта</a>
            
          </ul>
        </div>
        <div className="navbar-right">
          <a>+998 (71) 202 202 1</a>
          <a>Продавайте на olcha</a>
          <div className="languages">
                <a>Узб</a>
                <a>Oz</a>
                <a>Рус</a>
            </div>
        </div>
      </div>
    </>
  );
};
