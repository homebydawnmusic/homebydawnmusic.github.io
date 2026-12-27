import { Link } from "@chakra-ui/react";
import React from "react";

export interface StyledLinkProps {
  href: string;
  children: React.ReactNode;
}

export const StyledLink: React.FC<StyledLinkProps> = ({ href, children }) => (
  <Link
    href={href}
    textDecorationColor="orange.muted"
    transition="transform 0.2s ease-in-out"
  >
    {children}
  </Link>
);
