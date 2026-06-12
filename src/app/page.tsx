import { TopBar } from "@/components/TopBar";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/sections/Hero";
import { TrustedBy } from "@/sections/TrustedBy";
import { Courses } from "@/sections/Courses";
import { WhyChooseUs } from "@/sections/WhyChooseUs";
import { About } from "@/sections/About";
import { Results } from "@/sections/Results";
import { Faculty } from "@/sections/Faculty";
import { Testimonials } from "@/sections/Testimonials";
import { Stats } from "@/sections/Stats";
import { AdmissionCTA } from "@/sections/AdmissionCTA";
import { FAQ } from "@/sections/FAQ";
import { Contact } from "@/sections/Contact";
import { Footer } from "@/sections/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";
import { InquiryPopup } from "@/components/InquiryPopup";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { RecentAdmissions } from "@/components/RecentAdmissions";

export default function HomePage() {
  return (
    <main className="relative overflow-x-clip pb-20 sm:pb-0">
      <ScrollReveal />
      <TopBar />
      <Navbar />
      <Hero />
      <TrustedBy />
      <Courses />
      <WhyChooseUs />
      <About />
      <Results />
      <Stats />
      <Faculty />
      <Testimonials />
      <AdmissionCTA />
      <FAQ />
      <Contact />
      <Footer />

      <InquiryPopup />
      <WhatsAppButton />
      <MobileStickyBar />
      <RecentAdmissions />
    </main>
  );
}
