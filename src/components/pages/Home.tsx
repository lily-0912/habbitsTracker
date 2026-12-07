import { Flex } from "@chakra-ui/react"
import { HabbitCard } from "../organisms/habbit/HabbitCard"
import { HeaderLayout } from "../organisms/layout/HeaderLayout"
import { AddGoalDialog } from "../organisms/habbit/AddGoalDialog"
import { useAddGoal } from "../../hooks/useAddGoal"

export const Home = () => {
   const { addGoal, addCards } = useAddGoal();

  return (
    <>
      <HeaderLayout />
      <Flex m={10} gap={16} direction={"column"} >
        <AddGoalDialog onAddGoal={addGoal}/>
        <Flex gap={8} flexWrap={"wrap"}>
          {addCards.map((addCard) => (
            <>
            <HabbitCard key={addCard.id} title={addCard.title} goalTime={addCard.goalTime} />
            {console.log(addCard.id)}
            </>
          ))}
        </Flex>
      </Flex>
    </>
  )

}