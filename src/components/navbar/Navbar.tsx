import { Show } from "@chakra-ui/react";
import React from "react";
import { useIsMobile } from "../../hooks/useIsMobile";
import { DesktopNavbar } from "./DesktopNavbar";
import { MobileNavbar } from "./MobileNavbar";

export const Navbar: React.FC = () => {
  const isMobile = useIsMobile();

  return (
    <Show when={isMobile} fallback={<DesktopNavbar />}>
      <MobileNavbar />
    </Show>
  );
};
