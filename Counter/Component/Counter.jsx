import React, { useState } from "react";

export default function Counter()
{
    const [val,setVal] =  useState(0);


    return( 
            <>
                <h1>Counter is : {val}</h1>
                <button onClick={()=>{setVal(val+1)}}> Increament </button>
                <button onClick={()=>{setVal(val-1)}}> Decreament </button>
            </>
    );
}