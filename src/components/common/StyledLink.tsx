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
    position="relative"
    display="inline-flex"
    alignItems="center"
    textDecoration="none"
    onClick={onClick}
    _hover={{
      textDecoration: "none",
      _after: {
        opacity: 1,
        transform: "translateY(0)",
      },
    }}
    _after={{
      content: '""',
      position: "absolute",
      bottom: "0px",
      left: 0,
      width: "100%",
      height: "1px",
      bg: "orange.muted",
      opacity: 0,
      transform: "translateY(4px)",
      transition: "transform 0.2s ease-out, opacity 0.2s ease-out",
      pointerEvents: "none",
    }}
  >
    {children}
  </Link>
);
