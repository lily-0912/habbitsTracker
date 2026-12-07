import { Box, CloseButton, Dialog, Flex } from "@chakra-ui/react"
import { PrimaryButton } from "../../atoms/button/PrimaryButton"
import { InputArea } from "../../molecules/InputArea"
import { useState } from "react"
import { v4 as uuidv4 } from 'uuid';

type Props = {
  onAddGoal: (id: string, title: string, goalTime: number) => void;
}

export const AddGoalDialog = ({ onAddGoal }: Props) => {

  const [goalTitle, setGoalTitle] = useState<string>("");
  const [goalTime, setGoalTime] = useState<number>(1);
  const [open, setOpen] = useState<boolean>(false);


  const onClickAddGoal = () => {
    const id = uuidv4();
    if (goalTitle && goalTime) {
      onAddGoal(id, goalTitle, goalTime);
      setOpen(false);
      setGoalTitle("");
      setGoalTime(1);

    } else {
      alert("入力されていない項目があります")
    }
  }

  return (
    <Dialog.Root placement={"center"} open={open} onOpenChange={(e) => setOpen(e.open)}>
      <Dialog.Trigger asChild>
        <PrimaryButton width={"100%"} buttonColor="green">目標を追加</PrimaryButton>
      </Dialog.Trigger>
      <Dialog.Backdrop bg={"gray.800/80"} />
      <Dialog.Positioner>
        <Dialog.Content bg={"white"} pt={3}>
          <Dialog.CloseTrigger asChild>
            <CloseButton size={"sm"} />
          </Dialog.CloseTrigger>
          <Dialog.Header>
            <Dialog.Title fontSize={30}>目標を追加する</Dialog.Title>
          </Dialog.Header>
          <Dialog.Body>
            <Flex direction={"column"} gap={4}>
              <Box>
                <InputArea value={goalTitle} onChange={(e) => setGoalTitle(e.target.value)}>タイトル</InputArea>
              </Box>
              <Box mb={5}>
                <InputArea value={goalTime} inputType="number" onChange={(e) => setGoalTime(Number(e.target.value))}>毎週の目標回数</InputArea>
              </Box>
            </Flex>
          </Dialog.Body>
          <Dialog.Footer>
            <PrimaryButton buttonColor="orange" onClick={onClickAddGoal}>追加する</PrimaryButton>
          </Dialog.Footer>
        </Dialog.Content>
      </Dialog.Positioner>
    </Dialog.Root>
  )
}