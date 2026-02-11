'use client'
import React, { useState } from "react";

const NumberUpdate = () => {
  const [value, setValue] = useState(0);

  const increase = () => {
    setValue(value + 1);
  };

  const decrease = () => {
    setValue(value - 1);
  };

const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  setValue(Number(e.target.value));
};
  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>Number Update</h2>

      <h1>{value}</h1>

      <button onClick={decrease}>-</button>
      <button onClick={increase} style={{ marginLeft: "10px" }}>
        +
      </button>

      <div style={{ marginTop: "20px" }}>
        <input
          type="number"
          value={value}
          onChange={handleChange}
        />
      </div>
    </div>
  );
};

export default NumberUpdate;
