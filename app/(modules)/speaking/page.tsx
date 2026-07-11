import type { Metadata } from "next";

import { ComingSoon } from "@/components/coming-soon";

export const metadata: Metadata = {
  title: "Speaking — MyIELTS Partner",
};

export default function SpeakingPage() {
  return <ComingSoon section="Speaking" />;
}
