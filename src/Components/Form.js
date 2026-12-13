import React from "react";
import "./Form.css";
import { Link } from "react-router-dom";

const Form = () => {
  return (
    <div className="from-container">
      <h1>Send a message to us!</h1>
      <form>
      
        <input placeholder="Name" type="text" name ="name" />
        <input placeholder="Email" type="email" name="email" />
        <input placeholder="Subject" type="text" name="subject" />
        <textarea placeholder="message" rows="4" name="textarea"></textarea>
    
        <button>Send Message</button> 
      
      </form>
    </div>
  );
};

export default Form;
