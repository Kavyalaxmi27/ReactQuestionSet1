import { useState } from "react";
function Circle() {
  const [count, setCount] = useState(0);
  const [circle, setCircle] = useState([]);
  const [color, setColor] = useState("pink");
  const addCircle = () => {
    setCircle([...circle, null]);
    setCount(count + 1);
  };
  const circlePress = () => {
    setColor(color === "pink" ? "grey" : "pink");
    if (color !== "pink") {
      setCount(count - 1);
    } else {
      setCount(count + 1);
    }
  };
  return (
    <div style={{ padding: "20px" }}>
      <button onClick={addCircle}>Add Circle</button>
      <div>
        {circle.map((_, index) => (
          <div
            key={index}
            onClick={circlePress}
            style={{
              backgroundColor: color,
              height: "100px",
              weight: "100px",
              borderRadius: "50%",
              cursor: "pointer",
            }}
          ></div>
        ))}
      </div>
      <div>{count}</div>
    </div>
  );
}
export default Circle;
