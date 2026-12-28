import { Link } from "@chakra-ui/react";
import React from "react";

export interface StyledLinkProps {
  href: string;
  children: React.ReactNode;
  isExternal?: boolean;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
}

export const StyledLink: React.FC<StyledLinkProps> = ({
  href,
  children,
  isExternal = false,
  onClick,
}) => (
  <Link
    href={href}
    {...(isExternal && { target: "_blank", rel: "noopener noreferrer" })}
    textDecorationColor="orange.muted"
    transition="transform 0.2s ease-in-out"
    onClick={onClick}
  >
    {children}
  </Link>
);
