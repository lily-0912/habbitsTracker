import { Button } from "@chakra-ui/react"
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  buttonColor: string;
  width ?: string;
  onClick?: ()=> void;
}

export const PrimaryButton = (props: Props) => {
 const {children, buttonColor, width, onClick} = props;

  return(
    <Button w={width} size={"md"} fontWeight={"bold"} colorPalette={buttonColor} color={"white"} _hover={{opacity: 0.8}} onClick={onClick}>{children}</Button>
  )
}