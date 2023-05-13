import React from "react";
import "./Form.css";

const Form = () => {
  return (
    <div className="from-container">
      <h1>Send a massage to us!</h1>
      <form>
        <input placeholder="Name" type="text" name="name" />
        <input placeholder="Email" type="email" name="emial" />
        <input placeholder="Subject" type="text" name="subject" />
        <textarea placeholder="massage" rows="4" name="textarea"></textarea>
        <button>Send Massage</button> 
      </form>
    </div>
  );
};

export default Form;
