import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home/Home"; // Adjust paths if your folders differ
import Products from "../pages/Products/Products";
import Workshops from "../pages/Workshops/Workshops";
import Studio from "../pages/Studio/Studio";
import About from "../pages/About/About";
import CustomOrders from "../pages/CustomOrders/CustomOrders"; // <--- Add this import

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/shop" element={<Products />} /> {/* Changed '/products' to '/shop' for better URL aesthetics */}
      <Route path="/workshops" element={<Workshops />} />
      <Route path="/studio" element={<Studio />} />
      <Route path="/about" element={<About />} />
      <Route path="/custom-orders" element={<CustomOrders />} /> {/* <--- Add this route */}
    </Routes>
  );
}