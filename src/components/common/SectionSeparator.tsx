import { Box, Separator } from "@chakra-ui/react";
import React from "react";

export interface SectionSeparatorProps {
  length?: string;
}

export const SectionSeparator: React.FC<SectionSeparatorProps> = ({
  length,
}) => (
  <Box px={length}>
    <Separator borderColor="orange.muted" />
  </Box>
);
