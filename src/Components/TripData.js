import React from "react";
import "./Trip.css";

const TripData = (props) => {
  return (
    <div className="t-card">
      <div className="t-img">
        <img alt="image" src={props.imge} />
      </div>
      <h3>{props.heading}</h3>
      <p>{props.text}</p>
    </div>
  );
};

export default TripData;
