import React from "react";
import Nav from "../Nav/Nav";
import Hero from "../hero";
import con from "../Assets/2.jpg";
import Foot from "../Footer";
import Form from "../Form";

const Contact = () => {
  return (
    <>
      <Nav />
      <Hero cName="hero-mid" imge={con} title="Contact" btnclass="hide" />
      <Form/>
      <Foot />
    </>
  );
};

export default Contact;
