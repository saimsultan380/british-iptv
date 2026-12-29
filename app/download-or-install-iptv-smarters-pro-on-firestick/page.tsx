import { pageMetadata } from "@/lib/seo";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import IptvSmartersFirestickClient from "./IptvSmartersFirestickClient";

export const metadata = pageMetadata({
  title: "How to Download & Install IPTV Smarters Pro on Firestick UK",
  description:
    "Learn how to download and install IPTV Smarters Pro on Firestick in the UK. Follow our step-by-step IPTV setup guide on Firestick to watch live TV & movies",
  path: "/download-or-install-iptv-smarters-pro-on-firestick/",
});

export default function IptvSmartersFirestickPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog/" },
          {
            name: "Install IPTV Smarters Pro on Firestick",
            path: "/download-or-install-iptv-smarters-pro-on-firestick/",
          },
        ]}
      />
      <IptvSmartersFirestickClient />
    </>
  );
}
