import { Flex } from "@chakra-ui/react"
import { HabbitCard } from "../organisms/habbit/HabbitCard"
import { HeaderLayout } from "../organisms/layout/HeaderLayout"

export const Home = () => {
  return(
    <>
    <HeaderLayout/>
    <Flex>
    <HabbitCard/>
    </Flex>
    </>
  )

}