import React from "react";
import "./Footer.css";

const Foot = () => {
  return (
    <div className="footer">
      <div className="top">
      <h1>WishTour</h1>
        <p>Choose Your Favourite destination</p>
      </div>
      <div className="topu">
        <a href="/">
          <i className="fa-brands fa-facebook-square"></i>
        </a>
        <a href="/">
          <i className="fa-brands fa-instagram-square"></i>
        </a>
        <a href="/">
          <i className="fa-brands fa-behance-square"></i>
        </a>
        <a href="/">
          <i className="fa-brands fa-twitter-square"></i>
        </a>
      </div>
      <div className="bottom">
        <div>
          <h4>Project</h4>

          <a href="">Changelog</a>
          <a href="">Status</a>
          <a href="">License</a>
          <a href="">All Versions</a>
        </div>
        <div>
          <h4>Community</h4>

          <a href="">GitHub</a>
          <a href="/">Issues</a>
          <a href="/">Project</a>
          <a href="/">Twitter</a>
        </div>
        <div>
          <h4>Help</h4>

          <a href="/">Support</a>
          <a href="/">TroubleShooting</a>
          <a href="/">Contact Us</a>
        </div>
        <div>
          <h4>Other</h4>

          <a href="/">Terms of Service</a>
          <a href="/">Privacy Policy</a>
          <a href="/">License</a>
        </div>
      </div>
      <>
    <p className="pe">created with ❤ by Nilesh kumar jha ©All rights are reserved to WishTour</p>
    </>
    </div>
   
  );
};

export default Foot;
