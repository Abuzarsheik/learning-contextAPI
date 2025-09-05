import { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import { counterContext } from "./context/context";

function App() {
  const [count, setCount] = useState<number>(0);
  return (
    <>
      <counterContext.Provider value={{ count, setCount }}>
        <Navbar />
        <div>{count}</div>
        <button onClick={() => setCount((count) => count + 1)}>
          Increase count
        </button>
      </counterContext.Provider>
    </>
  );
}

export default App;
