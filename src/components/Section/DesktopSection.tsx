import { Box, HStack } from "@chakra-ui/react";
import React from "react";
import { HeaderText } from "../common/HeaderText";
import { InViewAnimation } from "../common/InViewAnimation";
import type { SectionProps } from "./Section";

export interface DesktopSectionProps extends SectionProps {}

export const DesktopSection: React.FC<DesktopSectionProps> = ({
  sectionId,
  title,
  children,
}) => (
  <section id={sectionId}>
    <HStack px="8vw" py="16" alignItems="start">
      <Box w="25%" pr="12">
        <InViewAnimation index={0}>
          {typeof title === "string" ? (
            <HeaderText text={title} />
          ) : (
            <>{title}</>
          )}
        </InViewAnimation>
      </Box>
      <Box w="75%">{children}</Box>
    </HStack>
  </section>
);
