import React from "react";
import {HashRouter as Router,Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import './styles/global.css'
import PackageList from "./pages/PackageList";
import PackageDetail from "./pages/PackageDetail";

const App = () => {
  return (
    <div className="app">
      <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/package" element={<PackageList/>} />
        <Route path="/package/:id" element={<PackageDetail/>}/>
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
      </Router>
    </div>
  );
};

export default App;
