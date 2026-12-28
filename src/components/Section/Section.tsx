import { Show } from "@chakra-ui/react";
import React from "react";
import { useIsMobile } from "../../hooks/useIsMobile";
import { DesktopSection } from "./DesktopSection";
import { MobileSection } from "./MobileSection";

export interface SectionProps {
  sectionId: string;
  title: React.ReactNode;
  children: React.ReactNode;
}

export const Section: React.FC<SectionProps> = (props) => {
  const isMobile = useIsMobile();

  return (
    <section id={props.sectionId}>
      <Show when={!isMobile}>
        <DesktopSection {...props} />
      </Show>
      <Show when={isMobile}>
        <MobileSection {...props} />
      </Show>
    </section>
  );
};
