import { Box, Flex, Heading, Text } from "@chakra-ui/react"
import { PrimaryButton } from "../../atoms/button/PrimaryButton"

type Props = {
  onDeleteCard: (id: string) => void;
  onAchiveGoal: (id: string) => void;
  id: string;
  title: string;
  goalTime: number;
  achiveTime: number;
}

export const HabbitCard = (props: Props) => {

  const { id, title, goalTime, achiveTime, onDeleteCard, onAchiveGoal } = props;

  const onClickAchive = () => {
    onAchiveGoal(id)
  }

  const onClickDelete = () => {
    onDeleteCard(id)
  }

  return (
    <>
      <Box w={"calc(50% - 16px)"} p={6} bg={"pink.200"} borderRadius={6} textAlign={"center"}>
        <Heading fontSize={30} mb={4}>{title}</Heading>
        <Text fontSize={40} mb={4}>{achiveTime}/{goalTime}</Text>
        <Flex w={"100%"} justifyContent={"center"} gap={6}>
          <PrimaryButton buttonColor="orange" onClick={onClickAchive}>達成</PrimaryButton>
          <PrimaryButton buttonColor="teal">編集</PrimaryButton>
          <PrimaryButton buttonColor="blue" onClick={onClickDelete}>削除</PrimaryButton>
        </Flex>
      </Box>
    </>
  )
}