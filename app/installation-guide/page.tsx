import { pageMetadata } from "@/lib/seo";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import InstallationGuideClient from "./InstallationGuideClient";

export const metadata = pageMetadata({
  title: "British IPTV Installation: How to Set Up IPTV UK in Minutes",
  description:
    "Install British IPTV on Firestick, Smart TV, Android & more devices. Follow our IPTV UK setup guide for M3U playlists, Xtream Codes login & easy installation",
  path: "/installation-guide/",
});

export default function InstallationGuide() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Installation Guide", path: "/installation-guide/" },
        ]}
      />
      <InstallationGuideClient />
    </>
  );
}
