import { pageMetadata } from "@/lib/seo";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import IptvDownUkClient from "./IptvDownUkClient";

export const metadata = pageMetadata({
  title: "IPTV Down or IPTV Not Working in UK? Causes, Checks & Fixes",
  description:
    "Is IPTV down or not working in the UK today? Check IPTV server status, identify streaming issues and fix buffering, login errors and channel loading problems.",
  path: "/iptv-down-or-iptv-not-working-uk/",
});

export default function IptvDownUkPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog/" },
          {
            name: "IPTV Down or Not Working UK",
            path: "/iptv-down-or-iptv-not-working-uk/",
          },
        ]}
      />
      <IptvDownUkClient />
    </>
  );
}
