import { Flex, Heading } from "@chakra-ui/react"

export const HeaderLayout = () => {

  return (
    <Flex>
      <Heading as="h1" w={"100%"} p={4} bg={"green.200"}>習慣管理アプリ</Heading>
    </Flex>

  )
}