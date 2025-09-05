import { useContext } from "react";
import { counterContext } from "../context/context";
const Component1 = () => {
  const counter = useContext(counterContext);
  if (!counter) {
    throw new Error("Error");
  }
  const { count } = counter;
  return (
    <>
      <div>{count}</div>
    </>
  );
};

export default Component1;
