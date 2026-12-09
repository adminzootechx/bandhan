"use client";

import { usePageContent } from "@/lib/pageContent/client";
import React from "react";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { ParallaxBand } from "@/components/ui/ParallaxBand";

interface CTAProps {
  onStartPlanningClick: () => void;
}

export const CTA: React.FC<CTAProps> = ({ onStartPlanningClick }) => {
  const c = usePageContent("home").cta;
  return (
    <ParallaxBand
      id="special-packages"
      image={c.image}
      overlay={65}
      className="py-24 sm:py-32 lg:py-40"
    >
      <Container>
        <div className="max-w-2xl text-white">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">{c.eyebrow}</p>
          <h2 className="mt-4 font-heading text-4xl font-bold leading-tight tracking-[-0.03em] sm:text-5xl">
            {c.title}
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-white/75 sm:text-lg">
            {c.copy}
          </p>
          <PrimaryButton variant="coral" size="md" onClick={onStartPlanningClick} className="mt-8 !rounded-lg" rightIcon={<ArrowRight size={18} />}>
            {c.buttonLabel}
          </PrimaryButton>
        </div>
      </Container>
    </ParallaxBand>
  );
};

export default CTA;
