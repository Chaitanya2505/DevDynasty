import { Routes, Route, useLocation } from "react-router-dom";

// Import Pages
import Home from "../pages/Home/Home"; 
import Products from "../pages/Products/Products";
import Workshops from "../pages/Workshops/Workshops";
import Studio from "../pages/Studio/Studio";
import About from "../pages/About/About";
import CustomOrders from "../pages/CustomOrders/CustomOrders";

// Import the Transition Wrapper
import PageTransition from "../components/common/PageTransition"; 

export default function AppRoutes() {
  const location = useLocation();

  return (
    <Routes location={location} key={location.pathname}>
      
      <Route path="/" element={
        <PageTransition>
          <Home />
        </PageTransition>
      } />
      
      <Route path="/shop" element={
        <PageTransition>
          <Products />
        </PageTransition>
      } />
      
      <Route path="/workshops" element={
        <PageTransition>
          <Workshops />
        </PageTransition>
      } />
      
      <Route path="/studio" element={
        <PageTransition>
          <Studio />
        </PageTransition>
      } />
      
      <Route path="/about" element={
        <PageTransition>
          <About />
        </PageTransition>
      } />

      <Route path="/custom-orders" element={
        <PageTransition>
          <CustomOrders />
        </PageTransition>
      } />

    </Routes>
  );
}