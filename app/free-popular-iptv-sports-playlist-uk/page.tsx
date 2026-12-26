import { pageMetadata } from "@/lib/seo";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import FreeSportsPlaylistClient from "./FreeSportsPlaylistClient";

export const metadata = pageMetadata({
  title: "Free Popular IPTV Playlist Sports: Watch UK Sports Online",
  description:
    "Explore free popular IPTV playlist sports options in the UK. Learn about EPL, cricket, rugby, Formula 1, M3U playlists and legal UK IPTV sports streaming",
  path: "/free-popular-iptv-sports-playlist-uk/",
});

export default function FreeSportsPlaylistPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog/" },
          {
            name: "Free Popular IPTV Playlist Sports",
            path: "/free-popular-iptv-sports-playlist-uk/",
          },
        ]}
      />
      <FreeSportsPlaylistClient />
    </>
  );
}
