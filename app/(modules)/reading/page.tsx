import type { Metadata } from "next";

import { ComingSoon } from "@/components/coming-soon";

export const metadata: Metadata = {
  title: "Reading — MyIELTS Partner",
};

export default function ReadingPage() {
  return <ComingSoon section="Reading" />;
}
