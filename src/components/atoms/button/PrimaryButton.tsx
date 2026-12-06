import { Button } from "@chakra-ui/react"
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  buttonColor: string;
}

export const PrimaryButton = (props: Props) => {
 const {children, buttonColor} = props;

  return(
    <Button size={"md"} color={"white"} colorPalette={buttonColor}>{children}</Button>
  )
}