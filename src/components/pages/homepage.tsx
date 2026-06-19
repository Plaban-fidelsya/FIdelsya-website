import HeroSection from "../sections/herosection";
import ClientSection from "../sections/partner";
import TechnologiesUsedSection from "../sections/technologiesuse";
import TestimonialSection from "../sections/testimonal";
import BlogSection from "../sections/blogsection";
import WhyChooseUsSection from "../sections/whychoosesection";
  import TrustBuildSection from "../sections/trustbuildsection";


export default function Homepage() {
  return (
    <main className="min-h-screen bg-[#FFF8F3]">
      <HeroSection />
      <TrustBuildSection/>
      <WhyChooseUsSection />
      <TechnologiesUsedSection />
      <ClientSection />
      <TestimonialSection />
      <BlogSection />
    </main>
  );
}
