import { AgencyNavbar } from "@/components/AgencyNavbar";
import { AgencyHero } from "@/components/AgencyHero";
import { AgencyAbout } from "@/components/AgencyAbout";
import { AgencyServices } from "@/components/AgencyServices";
import { AgencyPricing } from "@/components/AgencyPricing";
import { AgencyPortfolio } from "@/components/AgencyPortfolio";
import { MarketingShowcase } from "@/components/MarketingShowcase";
import { WhyChooseSection } from "@/components/WhyChooseSection";
import { ProcessSection } from "@/components/ProcessSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { AgencyContact } from "@/components/AgencyContact";
import { AgencyFooter } from "@/components/AgencyFooter";
import { FloatingAgencyWhatsApp } from "@/components/AgencyWhatsApp";

export default function HomePage() {
  return (
    <>
      <AgencyNavbar />
      <main className="w-full overflow-x-clip">
        <AgencyHero />
        <AgencyAbout />
        <AgencyServices />
        <AgencyPricing />
        <AgencyPortfolio />
        <MarketingShowcase />
        <WhyChooseSection />
        <ProcessSection />
        <TestimonialsSection />
        <AgencyContact />
      </main>
      <AgencyFooter />
      <FloatingAgencyWhatsApp />
    </>
  );
}
