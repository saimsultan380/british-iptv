import { pageMetadata } from "@/lib/seo";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import ChannelsListClient from "./ChannelsListClient";

export const metadata = pageMetadata({
  title: "UK IPTV Channels List: British TV, Sports, Series & Movies",
  description:
    "Explore UK IPTV channels with Brit IPTV. Browse British TV, premium sports, movies, news and entertainment. Check our IPTV channel list and available content",
  path: "/uk-iptv-channels-list/",
});

export default function UKIPTVChannelsListPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "UK IPTV Channels List", path: "/uk-iptv-channels-list/" },
        ]}
      />
      <ChannelsListClient />
    </>
  );
}
