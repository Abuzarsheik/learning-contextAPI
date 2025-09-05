import { createContext } from "react";

interface CounterContextType {
  count: number;
  setCount: React.Dispatch<React.SetStateAction<number>>;
}

export const counterContext = createContext<CounterContextType | undefined>(
  undefined
);
