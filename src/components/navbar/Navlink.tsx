import { Text } from "@chakra-ui/react";
import React from "react";
import { StyledLink } from "../common/StyledLink";

export interface NavlinkProps {
  href: string;
  text: string;
}

export const Navlink: React.FC<NavlinkProps> = ({ href, text }) => (
  <StyledLink href={href}>
    <Text letterSpacing="widest" fontSize="sm" textTransform="uppercase">
      {text}
    </Text>
  </StyledLink>
);
