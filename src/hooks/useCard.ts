import { useState } from "react";
import type { Habbit } from "../types/habbit";
import { v4 as uuidv4 } from 'uuid';

export const useCard = () => {
  const [cards, setCards] = useState<Habbit[]>([]);
  const [countup ,setCountup] = useState(0);


  const addGoal = (title: string, goalTime: number, achiveTime: number = 0) => {
    const id = uuidv4();
    setCards((prevCards) => [
      ...prevCards,
      { id, title, goalTime, achiveTime }
    ])
  }

  const deleteCard = (id: string) => {
    setCards(prevCards => prevCards.filter((card) => card.id !== id));
  }

  const achiveGoal = (id: string) => {
    setCards(prevCards => prevCards.map((card) => {
      if (card.id === id) {
        setCountup((achiveTime)=> achiveTime +1);
        return {
          ...card,
          achiveTime: countup,
        }
      } else {
        return {
          ...card
        }
      };
    }))
  }

  return { cards, addGoal, deleteCard, achiveGoal }
}