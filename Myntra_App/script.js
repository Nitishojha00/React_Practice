import React from "react";
import ReactDOM from "react-dom/client";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Main from "./Components/Main";

const Element = (
  <>
    <Header />
    <Main />
  </>
);

ReactDOM.createRoot(document.getElementById("root")).render(Element);
