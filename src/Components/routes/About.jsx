import React from "react";
import Nav from "../Nav/Nav";
import Hero from "../hero";
import night from "../Assets/night.jpg";
import Foot from "../Footer";
import AboutUs from "../AboutUs";

const About = () => {
  return (
    <>
      <Nav />
      <Hero cName="hero-mid" imge={night} title="About" btnclass="hide" />
      <AboutUs/>
      <Foot />
    </>
  );
};

export default About;
