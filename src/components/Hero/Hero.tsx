import { Show } from "@chakra-ui/react";
import React from "react";
import { useIsMobile } from "../../hooks/useIsMobile";
import { DesktopHero } from "./DesktopHero";
import { MobileHero } from "./MobileHero";

export const Hero: React.FC = () => {
  const isMobile = useIsMobile();

  return (
    <section id="home">
      <Show when={isMobile}>
        <MobileHero />
      </Show>
      <Show when={!isMobile}>
        <DesktopHero />
      </Show>
    </section>
  );
};
