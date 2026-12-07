import { useState } from "react";
import type { Habbit } from "../types/habbit";

export const useAddGoal = () => {
  const [addCards, setAddCards] = useState<Habbit[]>([]);

  const addGoal = (title: string, goalTime: number) => {
    setAddCards((prevCards) => [
      ...prevCards,
      { title, goalTime }
    ])
  }
  return { addGoal, addCards }
}