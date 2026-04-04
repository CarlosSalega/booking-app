import {
  MarketingHeader,
  HeroSection,
  PainPointsSection,
  HowItWorksSection,
  PricingSection,
  TrustSection,
  CtaSection,
  MarketingFooter,
} from "@/components/marketing";

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <div className="bg-background absolute inset-0 -z-10 size-full bg-[linear-gradient(to_right,#3b82f60a_1px,transparent_1px),linear-gradient(to_bottom,#3b82f60a_1px,transparent_1px)] bg-size-[14px_24px]">
        <div className="bg-primary absolute top-0 right-0 left-0 -z-10 m-auto h-77.5 w-77.5 rounded-full opacity-20 blur-[100px]" />
      </div>
      <MarketingHeader />
      <main className="flex-1">
        <HeroSection />
        <PainPointsSection />
        <HowItWorksSection />
        <PricingSection />
        <TrustSection />
        <CtaSection />
      </main>
      <MarketingFooter />
    </div>
  );
}
