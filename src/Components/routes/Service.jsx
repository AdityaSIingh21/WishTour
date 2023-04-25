import React from "react";
import Nav from "../Nav/Nav";
import Hero from "../hero";
import ser from "../Assets/1 (1).jpg";
import Foot from "../Footer";
import Trip from "../Trip";


const Service = () => {
  return (
    <>
      <Nav />
      <Hero cName="hero-mid" imge={ser} title="Service" btnclass="hide" />
      <Trip/>
      <Foot/>
    </>
  );
};

export default Service;
