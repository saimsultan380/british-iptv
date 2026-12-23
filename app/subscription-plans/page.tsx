import { pageMetadata } from "@/lib/seo";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import SubscriptionPlansClient from "./SubscriptionPlansClient";

export const metadata = pageMetadata({
  title: "British IPTV Subscription - Buy UK IPTV Subscription 77% Off",
  description:
    "Get your British IPTV subscription with flexible UK IPTV plans from £15. Enjoy live TV, sports, movies & series, with savings of £110 on a 12-month IPTV plan",
  path: "/subscription-plans/",
});

export default function SubscriptionPlans() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Subscription Plans", path: "/subscription-plans/" },
        ]}
      />
      <SubscriptionPlansClient />
    </>
  );
}
