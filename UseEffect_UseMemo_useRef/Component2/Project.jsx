import React, { useState, useEffect } from "react";

export default function Project() {
  const [count, setCount] = useState(0);
  const [fib, setFib] = useState(0);      // Input number
  const [result, setResult] = useState(0); // Fibonacci result

  // Iterative Fibonacci function
  function fibonacci(n) {
    n = Number(n);
    if (n === 0) return 0;
    if (n === 1) return 1;

    let a = 0, b = 1, temp;
    for (let i = 2; i <= n; i++) {
      temp = a + b;
      a = b;
      b = temp;
    }
    return b;
  }

  // Update Fibonacci result whenever `fib` changes
  useEffect(() => {
    setResult(fibonacci(fib));
  }, [fib]);

 console.log(1);

  return (
    <>
      <div id="counter">
        <h1>Count is: {count}</h1>
        <button onClick={() => setCount(count + 1)}>Increment</button>
        <button onClick={() => setCount(count - 1)}>Decrement</button>
      </div>

      <div id="forFib">
        <h1>Fibonacci of {fib} is: {result}</h1>
        <input
          type="number"
          defaultValue={0}
          onChange={(e) => setFib(Number(e.target.value))}
        />
      </div>
    </>
  );
}
