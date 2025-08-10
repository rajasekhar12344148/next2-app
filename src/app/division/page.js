"use client";
import React from "react";
import StyleS from "./division.module.css";

const Division = () => {
  const ref1 = React.useRef(0);
  const ref2 = React.useRef(0);
  const ref3 = React.useRef(0);
  const [res, setres] = React.useState(0);

  function handleclick() {
    const no1 = ref1.current.value;
    const no2 = ref2.current.value;
    const result = Number(no1) / Number(no2);
      if (Number(no2) === 0) {
            alert("Can't divide by zero");
            return;
        }
    ref3.current.value = result;
    setres(result);
  }

  return (
    <div className={StyleS.container}>
      <p>No1: <input ref={ref1} type="text" className={StyleS.inputField} /></p>
      <p>No2: <input ref={ref2} type="text" className={StyleS.inputField} /></p>
      <p>Result: <input ref={ref3} type="text" className={StyleS.inputField} /></p>
      <p><button onClick={handleclick} className={StyleS.button}>Submit</button></p>
    </div>
  );
};

export default Division;
