import { Flex } from "@chakra-ui/react"
import { HabbitCard } from "../organisms/habbit/HabbitCard"
import { HeaderLayout } from "../organisms/layout/HeaderLayout"
import { PrimaryButton } from "../atoms/button/PrimaryButton"

export const Home = () => {

  const onClickAddGoal=() => {

  }
  
  return (
    <>
      <HeaderLayout />
      <Flex m={10} gap={16} direction={"column"} >
        <PrimaryButton width={"100%"} buttonColor="green" onClick={onClickAddGoal}>目標を追加</PrimaryButton>
        <Flex gap={8} flexWrap={"wrap"}>
          <HabbitCard title="水を飲む" goalTimes={7} />
        </Flex>
      </Flex>
    </>
  )

}