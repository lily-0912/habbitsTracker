import { Box, Flex, Heading, Text } from "@chakra-ui/react"
import { PrimaryButton } from "../../atoms/button/PrimaryButton"

type Props = {
  title: string;
  goalTimes: number;
}

export const HabbitCard = (props: Props) => {

  const{title, goalTimes}=props;

  const onClickAchivement = () => {

  }

  const onClickEdit = () => {

  }

  const onClickDelete = () => {

  }

  return (
    <>
      <Box w={"calc(50% - 16px)"} p={6} bg={"pink.200"} borderRadius={6} textAlign={"center"}>
        <Heading fontSize={30} mb={4}>{title}</Heading>
        <Text fontSize={40} mb={4}>1/{goalTimes}</Text>
        <Flex w={"100%"}  justifyContent={"center"} gap={6}>
          <PrimaryButton buttonColor="orange" onClick={onClickAchivement}>達成</PrimaryButton>
          <PrimaryButton buttonColor="teal" onClick={onClickEdit}>編集</PrimaryButton>
          <PrimaryButton buttonColor="blue" onClick={onClickDelete}>削除</PrimaryButton>
        </Flex>
      </Box>
    </>
  )
}