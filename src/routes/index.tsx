import { createFileRoute } from "@tanstack/react-router";
import { Dashboard } from "@/components/nxe/Dashboard";
import { BootSplash } from "@/components/nxe/BootSplash";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kenji Fahselt — Technical Product Manager Portfolio" },
      {
        name: "description",
        content:
          "Xbox 360 NXE-inspired portfolio for Kenji Fahselt: technical product management, Azure AI engineering, and SwiftUI mobile development.",
      },
      { property: "og:title", content: "Kenji Fahselt — Technical Product Manager Portfolio" },
      {
        property: "og:description",
        content:
          "Navigate an Xbox 360 dashboard-style portfolio covering product management, cloud AI, and iOS work.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <BootSplash />
      <Dashboard />
    </>
  );
}
