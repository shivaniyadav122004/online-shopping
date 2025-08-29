import React from "react";
import "./App.css";
import Navbar from "./Components/Navbar/Navbar";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ShopCategory from "./Pages/ShopCategory";
import LoginSignup from "./Pages/LoginSignup";
import Cart from "./Pages/Cart";
import Product from "./Pages/Product";
import Shop from "./Pages/Shop";
import Footer from "./Components/Footer/Footer";
import men_banner from "./Components/Assets/men_banner.png";
import women_banner from "./Components/Assets/women_banner.png";
import kid_banner from "./Components/Assets/kid_banner.png";

function App() {
  return (
    <div>
      <Router>
        <Navbar></Navbar>
        <Routes>
          <Route path="/" element={<Shop></Shop>} />
          <Route
            path="/mens"
            element={
              <ShopCategory banner={men_banner} category="men"></ShopCategory>
            }
          />
          <Route
            path="/womens"
            element={
              <ShopCategory
                banner={women_banner}
                category="women"
              ></ShopCategory>
            }
          />
          <Route
            path="/kids"
            element={
              <ShopCategory banner={kid_banner} category="kid"></ShopCategory>
            }
          />
          <Route path="/product" element={<Product></Product>}>
            <Route path=":productId" element={<Product></Product>} />
          </Route>

          <Route path="/cart" element={<Cart></Cart>} />
          <Route path="/login" element={<LoginSignup></LoginSignup>} />
        </Routes>
        <Footer></Footer>
      </Router>
    </div>
  );
}

export default App;
