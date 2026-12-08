import { Flex } from "@chakra-ui/react"
import { HabbitCard } from "../organisms/habbit/HabbitCard"
import { HeaderLayout } from "../organisms/layout/HeaderLayout"
import { AddGoalDialog } from "../organisms/habbit/AddGoalDialog"
import { useCard } from "../../hooks/useCard"

export const Home = () => {
   const { addGoal, cards, deleteCard, achiveGoal } = useCard();

  return (
    <>
      <HeaderLayout />
      <Flex m={10} gap={16} direction={"column"} >
        <AddGoalDialog onAddGoal={addGoal}/>
        <Flex gap={8} flexWrap={"wrap"}>
          {cards.map((card) => (
            <HabbitCard key={card.id} id={card.id} title={card.title} goalTime={card.goalTime} achiveTime={card.achiveTime} onDeleteCard={deleteCard} onAchiveGoal={achiveGoal}/>
          ))}
        </Flex>
      </Flex>
    </>
  )

}