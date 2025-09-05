import { useContext } from "react";
import Component1 from "./Component1";
import { counterContext } from "../context/context";

const Button = () => {
  const counter = useContext(counterContext);
  if (!counter) {
    throw new Error("error");
  }
  const { setCount } = counter;
  return (
    <div>
      <button onClick={() => setCount((count) => count + 1)}>
        <span>
          <Component1 />
        </span>
        I am a button
      </button>
    </div>
  );
};

export default Button;
