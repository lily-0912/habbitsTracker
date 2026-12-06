import { Flex } from "@chakra-ui/react"
import { HabbitCard } from "../organisms/habbit/HabbitCard"
import { HeaderLayout } from "../organisms/layout/HeaderLayout"
import { Width100Button } from "../atoms/button/Width100Button"

export const Home = () => {
  return (
    <>
      <HeaderLayout />
      <Flex m={10} gap={16} direction={"column"} >
        <Width100Button buttonColor="green">目標を追加</Width100Button>
        <Flex gap={8} flexWrap={"wrap"}>
          <HabbitCard title="水を飲む" goalTimes={7} />
        </Flex>
      </Flex>
    </>
  )

}