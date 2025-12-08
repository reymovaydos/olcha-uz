import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Items from "./components/Styles/Items";
import AddElements from "./components/Styles/AddedElements";
import { Navbar, Header, Slider, Advertise, PhotosP, } from "./components";
import { useSelector } from "react-redux";
function App() {
  const checkState = useSelector((state) => state.reducer.showCart);
  return (
    <>
      <div className="App">
        <Navbar />
        <Header />
        <Slider />
        <Advertise />
        <Items/>
        {checkState && <AddElements/>}
        <PhotosP/>
      </div>
    </>
  );
}

export default App;
