import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home/Home";
import Products from "../pages/Products/Products";
import Workshops from "../pages/Workshops/Workshops";
import Studio from "../pages/Studio/Studio";
import About from "../pages/About/About";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<Products />} />
      <Route path="/workshops" element={<Workshops />} />
      <Route path="/studio" element={<Studio />} />
      <Route path="/about" element={<About />} />
    </Routes>
  );
}
