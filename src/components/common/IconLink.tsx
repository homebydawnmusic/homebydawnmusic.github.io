import { IconButton, Link } from "@chakra-ui/react";
import React from "react";
import { InViewAnimation } from "./InViewAnimation";

export interface IconLinkProps {
  icon: React.ReactNode;
  href: string;
  index?: number;
}

export const IconLink: React.FC<IconLinkProps> = ({
  icon,
  href,
  index = 0,
}) => (
  <InViewAnimation index={index}>
    <Link href={href} target="_blank" rel="noopener noreferrer">
      <IconButton variant="ghost" size="xl">
        {icon}
      </IconButton>
    </Link>
  </InViewAnimation>
);
