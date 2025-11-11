import React from "react";

function Child({ text }) {
  console.log("Child render boldi");
  return <h2>Text: {text}</h2>;
}

export default React.memo(Child);
