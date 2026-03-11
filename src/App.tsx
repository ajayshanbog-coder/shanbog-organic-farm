import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import WhyOrganic from "./components/WhyOrganic";
import Products from "./components/Products";
import FarmerStory from "./components/FarmerStory";
import OrderForm from "./components/OrderForm";
import AdminDashboard from "./components/AdminDashboard";
import Testimonials from "./components/Testimonials";
import MapSection from "./components/MapSection";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <WhyOrganic />
      <Products />
      <FarmerStory />
      <Testimonials />
      <OrderForm />
      <MapSection />
    </>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;