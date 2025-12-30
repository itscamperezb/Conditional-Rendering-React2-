import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Form from "./Form";

var userIsRegistered = false;
function App() {
  return (
    <div className="container">
      <Form />
    </div>
  );
}

export default App;
