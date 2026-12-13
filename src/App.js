import React from "react";
import Nav from "./Components/Nav/Nav";
import { Route, Routes } from "react-router-dom";
import Home from "./Components/routes/Home";
import About from "./Components/routes/About";
import Contact from "./Components/routes/Contact";
import Service from "./Components/routes/Service";
import Login from "./Components/Login";

const App = () => {
  return (
    <>
    {/* <Login/> */}
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/service" element={<Service />} />
        <Route path="/login" element={<Login/>}/>
      </Routes>

    
    </>
  );
};

export default App;
