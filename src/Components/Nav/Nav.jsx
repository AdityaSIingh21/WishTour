import React, { useState } from "react";
import "./Nav.css";
import { Link } from "react-router-dom";
import { Items } from "../Items";
import Login from "../Login";

const Nav = () => {

  const [Mobile,setMobile]=useState(false)
  return (
    <nav className="navItem"> 
      <h1 className="logo">WishTour</h1>
      {/* <div className="menu-icons">
        <i className="fas fa-times"></i>
        <i className="fas fa-bars"></i>
      </div> */}
      <ul className="nav-menu">
        {Items.map((item, index) => {
          return (
            <li>
              <Link className={item.cname} to={item.url}>
                <i className={item.icon}></i>
                {item.title}
              </Link>
            </li>
          );
        })}
        <Link to={"/login"}>
        <button>Sign Up</button>
        </Link>
      </ul>
    </nav>
  );
};

export default Nav;
