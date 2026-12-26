import { pageMetadata } from "@/lib/seo";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import PremierLeagueIptvClient from "./PremierLeagueIptvClient";

export const metadata = pageMetadata({
  title: "Best Premier League IPTV Provider in the UK for EPL Football",
  description:
    "Compare the best Premier League IPTV providers in the UK. See Sky Sports, NOW and TNT Sports, EPL coverage, channels, plans and streaming choice for UK fans",
  path: "/best-premier-league-iptv-providers-uk/",
});

export default function PremierLeagueIptvPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog/" },
          {
            name: "Best Premier League IPTV Providers UK",
            path: "/best-premier-league-iptv-providers-uk/",
          },
        ]}
      />
      <PremierLeagueIptvClient />
    </>
  );
}
