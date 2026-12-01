import type { Metadata } from "next";

import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Legal notice & privacy | Antonino",
  description:
    "Publisher, development by Synode Agency, hosting and personal data of lbantonino.com.",
};

export default function Page() {
  return <LegalPage />;
}
