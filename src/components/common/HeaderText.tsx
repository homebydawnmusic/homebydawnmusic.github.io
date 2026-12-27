import { Text } from "@chakra-ui/react";
import React from "react";

export interface HeaderTextProps {
  text: string;
}

export const HeaderText: React.FC<HeaderTextProps> = ({ text }) => (
  <Text
    letterSpacing="widest"
    fontSize="sm"
    fontWeight="medium"
    textTransform="uppercase"
    color="orange.solid"
  >
    {text}
  </Text>
);
