import { useState } from "react";
import type { Habbit } from "../types/habbit";

export const useAddGoal = () => {
  const [addCards, setAddCards] = useState<Habbit[]>([]);

  const addGoal = (id: string, title: string, goalTime: number) => {
    setAddCards((prevCards) => [
      ...prevCards,
      { id, title, goalTime }
    ])
  }
  return { addGoal, addCards }
}