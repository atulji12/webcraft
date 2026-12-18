"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ServicesSection from "@/components/ServicesSection";
import WorkShowcase from "@/components/WorkShowcase";
import PricingCalculator from "@/components/PricingCalculator";
import FounderProcessSection from "@/components/FounderProcessSection";
import TestimonialsFaq from "@/components/TestimonialsFaq";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import EstimatorModal from "@/components/EstimatorModal";

export default function HomePage() {
  const [estimatorOpen, setEstimatorOpen] = useState(false);
  const [prefilledProjectType, setPrefilledProjectType] = useState(
    "Custom Business Websites"
  );
  const [prefilledNotes, setPrefilledNotes] = useState("");

  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSelectService = (serviceTitle: string) => {
    setPrefilledProjectType(serviceTitle);
    setPrefilledNotes(`Interested in ${serviceTitle}.`);
    scrollToContact();
  };

  const handleApplyEstimate = (summary: string) => {
    setPrefilledNotes(summary);
    scrollToContact();
  };

  const handleModalContinue = (projectType: string, notes: string) => {
    setPrefilledProjectType(projectType);
    setPrefilledNotes(notes);
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-[#06080d] text-[#f5f7fa]">
      <Navbar onOpenEstimator={() => setEstimatorOpen(true)} />

      <main>
        <Hero onOpenEstimator={() => setEstimatorOpen(true)} />
        <ServicesSection onSelectService={handleSelectService} />
        <WorkShowcase />
        <PricingCalculator onApplyEstimateToForm={handleApplyEstimate} />
        <FounderProcessSection />
        <TestimonialsFaq />
        <ContactSection
          prefilledProjectType={prefilledProjectType}
          prefilledNotes={prefilledNotes}
        />
      </main>

      <Footer />
      <WhatsAppFloat />

      <EstimatorModal
        open={estimatorOpen}
        onClose={() => setEstimatorOpen(false)}
        onContinueToForm={handleModalContinue}
      />
    </div>
  );
}
