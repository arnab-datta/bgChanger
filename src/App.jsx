import { useState } from "react";
import "./App.css";

function App() {
  const colorsList = [
    "olive",
    "red",
    "green",
    "blue",
    "grey",
    "yellow",
    "pink",
    "purple",
    "lavender",
    "white",
    "black",
  ];
  const [color, setColor] = useState("olive");
  const [colors] = useState(colorsList);
  const getTextColor = (bgColor) => {
    const lightColors = ["white", "lavender", "yellow", "pink"];
    return lightColors.includes(bgColor) ? "text-black" : "text-white";
  };
  const handleBgColor = (col) => {
    setColor(col);
  };
  return (
    <div
      className="fixed inset-0 transition-all duration-200"
      style={{ backgroundColor: color }}
    >
      <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
        <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl">
          {colors.map((col) => {
            return (
              <button
                onClick={() => handleBgColor(col)}
                key={`btn-${col}`}
                className={`outline-none px-4 py-1 rounded-3xl shadow-lg ${getTextColor(col)}`}
                style={{
                  backgroundColor: col,
                  borderRadius: "1.5rem",
                  cursor: "pointer",
                }}
              >
                {col.charAt(0).toUpperCase() + col.slice(1)}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
export default App;
