import "./App.css";
import { useState } from "react";

function App() {
  const [bgColor, setBgColor] = useState("bg-white-500");

  return (
    <div className={` ${bgColor} h-screen flex items-center justify-center`}>
      <button
        className="bg-green-500 rounded-md m-2"
        onClick={() => setBgColor("bg-green-500")}
      >
        Green
      </button>
      <button
        className="bg-red-500 rounded-md m-2"
        onClick={() => setBgColor("bg-red-500")}
      >
        Red
      </button>
      <button
        className="bg-blue-500 rounded-md m-2"
        onClick={() => setBgColor("bg-blue-500")}
      >
        {" "}
        Blue
      </button>
      <button
        className="bg-yellow-500 rounded-md m-2"
        onClick={() => setBgColor("bg-yellow-500")}
      >
        {" "}
        Yellow
      </button>
      <button
        className="bg-purple-500 rounded-md m-2"
        onClick={() => setBgColor("bg-purple-500")}
      >
        {" "}
        Purple
      </button>
      <button
        className="bg-orange-500 rounded-md m-2"
        onClick={() => setBgColor("bg-orange-500")}
      >
        {" "}
        Orange
      </button>
    </div>
  );
}

export default App;
