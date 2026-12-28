import { Text } from "@chakra-ui/react";
import React from "react";
import { StyledLink } from "../common/StyledLink";

export interface NavlinkProps {
  href: string;
  text: string;
  size?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
}

export const Navlink: React.FC<NavlinkProps> = ({
  href,
  text,
  size = "sm",
  onClick,
}) => (
  <StyledLink href={href} onClick={onClick}>
    <Text letterSpacing="widest" fontSize={size} textTransform="uppercase">
      {text}
    </Text>
  </StyledLink>
);
