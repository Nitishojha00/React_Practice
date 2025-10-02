import React from "react";
import ReactDOM from "react-dom/client";
import PasswordGenerator from "./Components/PasswordGenerator";

const element = (
    <>
      <PasswordGenerator /> ;
    </>
);

ReactDOM.createRoot(document.getElementById('root')).render(element);