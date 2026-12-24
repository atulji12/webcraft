import type { Metadata } from "next";
import { AgencyNavbar } from "@/components/AgencyNavbar";
import { AgencyPricing } from "@/components/AgencyPricing";
import { AgencyContact } from "@/components/AgencyContact";
import { AgencyFooter } from "@/components/AgencyFooter";
import { FloatingAgencyWhatsApp } from "@/components/AgencyWhatsApp";
import { PRICING_CAMPAIGN, WEBCRAFT } from "@/data/webcraft";

export const metadata: Metadata = {
  title: `Website Plans & Pricing | ${WEBCRAFT.name}`,
  description: `${PRICING_CAMPAIGN.offerBadge} — ${PRICING_CAMPAIGN.subtitle} Compare Business Starter (₹6,999), Business Growth (₹11,999), and Business Pro (₹19,999) website packages by WebCraft by Atul.`,
};

export default function PricingPage() {
  return (
    <>
      <AgencyNavbar />
      <main className="w-full overflow-x-clip pt-20">
        <AgencyPricing />
        <AgencyContact />
      </main>
      <AgencyFooter />
      <FloatingAgencyWhatsApp />
    </>
  );
}
