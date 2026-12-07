import { useState } from "react";
import type { Habbit } from "../types/habbit";
import { v4 as uuidv4 } from 'uuid';

export const useCard = () => {
  const [cards, setCards] = useState<Habbit[]>([]);


  const addGoal = (title: string, goalTime: number) => {
    const id = uuidv4();
    setCards((prevCards) => [
      ...prevCards,
      { id, title, goalTime }
    ])
  }

  const deleteCard = (id: string) => {
    setCards(prevCards => prevCards.filter((card) => card.id !== id));
  }
  return { cards, addGoal, deleteCard }
}