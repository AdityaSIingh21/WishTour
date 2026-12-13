import React from "react";
import Hero from "../hero";
import Nav from "../Nav/Nav";
import car from "../Assets/2.jpg";
import Destination from "../Destination";
import Trip from "../Trip";
import Foot from "../Footer";
// import Login from "../Login";

const Home = () => {
  return (
    <>
    {/* <Login/> */}
      <Nav />
      <Hero
        cName="Hero"
        imge={car}
        title="Your Journey Your Story"
        text="Choose Your Favourite Destination"
        buttonText="Travel plan"
        url="/"
        btnclass="show"
      />
      <Destination />
      <Trip />
      <Foot />
    </>
  );
};

export default Home;
