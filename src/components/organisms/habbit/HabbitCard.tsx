import { Box, Heading, Text } from "@chakra-ui/react"

export const HabbitCard = () => {
  return (
    <Box w={"50%"} p={6} bg={"pink.200"} borderRadius={6} textAlign={"center"}>
      <Heading fontSize={30} mb={2}>毎朝水を飲む</Heading>
      <Text fontSize={40}>1/7</Text>
    </Box>
  )
}