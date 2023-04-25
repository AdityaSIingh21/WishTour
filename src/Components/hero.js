import React from "react";
import "./hero.css";

const Hero = (props) => {
  return (
    <>
      <div className={props.cName}>
        <img alt="Hero Image" src={props.imge} />
        <div className="hero-text">
          <h1>{props.title}</h1>
          <p>{props.text}</p>
          <a href={props.url} className={props.btnclass}>
            {props.buttonText}
          </a>
        </div>
      </div>
    </>
  );
};

export default Hero;
