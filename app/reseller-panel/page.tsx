import { pageMetadata } from "@/lib/seo";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import ResellerPanelClient from "./ResellerPanelClient";

export const metadata = pageMetadata({
  title: "IPTV Reseller UK: Buy IPTV Reseller Panel UK & Start Earning",
  description:
    "Start your IPTV reseller business in the UK with a dedicated IPTV reseller panel. Manage customer accounts, credits & renewals. Get a Reseller IPTV Panel UK",
  path: "/reseller-panel/",
});

export default function ResellerPanel() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Reseller Panel", path: "/reseller-panel/" },
        ]}
      />
      <ResellerPanelClient />
    </>
  );
}
