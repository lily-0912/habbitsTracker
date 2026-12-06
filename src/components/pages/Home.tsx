import { Flex } from "@chakra-ui/react"
import { HabbitCard } from "../organisms/habbit/HabbitCard"
import { HeaderLayout } from "../organisms/layout/HeaderLayout"
import { AddGoalDialog } from "../organisms/habbit/AddGoalDialog"

export const Home = () => {

  return (
    <>
      <HeaderLayout />
      <Flex m={10} gap={16} direction={"column"} >
        <AddGoalDialog/>
        <Flex gap={8} flexWrap={"wrap"}>
          <HabbitCard title="水を飲む" goalTimes={7} />
        </Flex>
      </Flex>
    </>
  )

}