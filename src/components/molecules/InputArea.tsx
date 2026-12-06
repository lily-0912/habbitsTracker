import { Input, Text } from "@chakra-ui/react";
import type { ChangeEvent, ReactNode } from "react";

type Props = {
 fontSize?: number;
 children: ReactNode;
 inputType?: string;
 value: string | number;
 onChange: (e: ChangeEvent<HTMLInputElement>) => void;
}

export const InputArea = (props: Props) => {
 const {fontSize=16, children, inputType, value ,onChange} =props;
  return (
    <>
      <Text fontSize={fontSize}>{children}</Text>
      <Input type={inputType} value={value} onChange={onChange} />
    </>
  )

}