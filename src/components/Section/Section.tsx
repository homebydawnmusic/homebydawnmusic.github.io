import { Box, HStack } from "@chakra-ui/react";
import React from "react";
import { HeaderText } from "../common/HeaderText";
import { InViewAnimation } from "../common/InViewAnimation";

export interface SectionProps {
  sectionId: string;
  title: React.ReactNode;
  children: React.ReactNode;
}

export const Section: React.FC<SectionProps> = ({
  sectionId,
  title,
  children,
}) => (
  <section id={sectionId}>
    <HStack p="8vh 8vw" alignItems="start">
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
