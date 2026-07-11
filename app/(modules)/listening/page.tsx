import type { Metadata } from "next";

import { ComingSoon } from "@/components/coming-soon";

export const metadata: Metadata = {
  title: "Listening — MyIELTS Partner",
};

export default function ListeningPage() {
  return <ComingSoon section="Listening" />;
}
