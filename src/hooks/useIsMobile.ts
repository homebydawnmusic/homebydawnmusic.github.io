import { useBreakpointValue } from "@chakra-ui/react";

export const useIsMobile = () =>
  !useBreakpointValue({ base: false, md: true }, { ssr: false });
