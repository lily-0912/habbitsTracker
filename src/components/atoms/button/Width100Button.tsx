import { Button } from "@chakra-ui/react"
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  buttonColor: string;
}

export const Width100Button = (props: Props) => {
 const {children, buttonColor} = props;

  return(
    <Button w={"100%"} size={"lg"} fontWeight={"bold"} colorPalette={buttonColor} color={"white"} _hover={{opacity: 0.8}}>{children}</Button>
  )
}