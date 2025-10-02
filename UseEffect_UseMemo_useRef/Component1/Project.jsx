import React, { useEffect, useState, useMemo, useCallback } from "react";

// function fibonacci(n) {
//         n = Number(n);
//         if (n === 0) return 0;
//         if (n === 1) return 1;

//         let a = 0, b = 1, temp;
//         for (let i = 2; i <= n; i++) {
//             temp = a + b;  // sum previous two
//             a = b;         // shift
//             b = temp;
//         }
//         return b;
//     }

export default function Project(){
    let [count,setCount] = useState(0);
    let  [num,setNum] = useState(0);
    
    // Bad Practice br br fibonacci ko memory allocate hogi global banado ya useCallback ka use kro
    // function fibonacci(n) {
    //     n = Number(n);
    //     if (n === 0) return 0;
    //     if (n === 1) return 1;

    //     let a = 0, b = 1, temp;
    //     for (let i = 2; i <= n; i++) {
    //         temp = a + b;  // sum previous two
    //         a = b;         // shift
    //         b = temp;
    //     }
    //     return b;
    // }
    // using callBack
    const fibonacci = useCallback((n)=>{
           n = Number(n);
            if (n === 0) return 0;
            if (n === 1) return 1;

            let a = 0, b = 1, temp;
            for (let i = 2; i <= n; i++) {
                temp = a + b;  // sum previous two
                a = b;         // shift
                b = temp;
            }
            return b;
    },[]);

    const result = useMemo(() => fibonacci(num), [num]);

    
    // console.log(1);

     return (
        <>
          <div id="counter">
                <h1>Count is: {count}</h1>
                <button  onClick={()=>setCount(count+1)} >Increament</button>
                <button onClick={()=>setCount(count-1)}>Decreament</button>
          </div>
          <div id="forFib">
                <h1>Fibonacci is : {result}</h1>
                <input 
                type="number" 
                defaultValue={0} 
                onChange={(e) => setNum(e.target.value)} 
                />
          </div>
        </>
     );
}
