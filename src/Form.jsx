import React from "react";

function Form() {
  return (
    <form className="form">
      <input type="text" placeholder="Username"></input>
      <input type="password" placeholder="Password"></input>
      <input type="password" placeholder="Confirm Password"></input>
      <button type="submit">register</button>
    </form>
  );
}

export default Form;
