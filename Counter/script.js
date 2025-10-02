import React from "react";
import ReactDOM from "react-dom/client";
import Counter from "./Component/Counter";

const Element = (
    <>
       <Counter />
    </>
);

ReactDOM.createRoot(document.getElementById('root')).render(Element);