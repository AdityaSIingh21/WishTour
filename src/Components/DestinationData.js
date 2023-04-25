import React, { Component } from "react";
import "./Destination.css";
import i from "../Components/Assets/1 (1).jpg";
import j from "../Components/Assets/2.jpg";
import k from "../Components/Assets/4.jpg";
import l from "../Components/Assets/6.jpg";

class DestinationData extends Component {
  render() {
    return (
      <div className={this.props.className}>
        <div className="des-text">
          <h2>{this.props.heading}</h2>
          <p>{this.props.text}</p>
        </div>

        <div className="image">
          <img alt="beauty" src={this.props.img1} />
          <img alt="beautysuit" src={this.props.img2} />
        </div>
      </div>
    );
  }
}
export default DestinationData;
