import React, { useEffect, useState, useCallback } from "react";

export default function PasswordGenerator() {
  const [pass, setPass] = useState("");
  const [length, setLength] = useState(10);
  const [digits, setDigits] = useState(false);
  const [symbols, setSymbols] = useState(false);

  const generatePassword = useCallback(() => {
    let chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (digits) chars += "0123456789";
    if (symbols) chars += "@#$%^&*()|><,.~";

    let result = "";
    for (let i = 0; i < length; i++) {
      const idx = Math.floor(Math.random() * chars.length);
      result += chars[idx];
    }
    setPass(result);
  }, [length, digits, symbols]);

  // Auto-generate password when options change
  useEffect(() => {
    generatePassword();
  }, [generatePassword]);

  return (
    <>
      <h1>Generated Password : {pass}</h1>

      <label htmlFor="l">Length: {length}</label>
      <input
        id="l"
        type="range"
        min={5}
        max={50}
        value={length}
        onChange={(e) => setLength(Number(e.target.value))}
      />

      <br />

      <label htmlFor="digits">Include Digits</label>
      <input
        id="digits"
        type="checkbox"
        checked={digits}
        onChange={(e) => setDigits(e.target.checked)}
      />

      <br />

      <label htmlFor="symbols">Include Symbols</label>
      <input
        id="symbols"
        type="checkbox"
        checked={symbols}
        onChange={(e) => setSymbols(e.target.checked)}
      />

      <br />

      {/* Optional: Manual button */}
      <button onClick={generatePassword}>Generate Again</button>
    </>
  );
}
