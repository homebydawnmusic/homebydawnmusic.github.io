import { Box, HStack, Text } from "@chakra-ui/react";
import React from "react";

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
        {typeof title === "string" ? <Text>{title}</Text> : <>{title}</>}
      </Box>
      <Box w="75%">{children}</Box>
    </HStack>
  </section>
);
