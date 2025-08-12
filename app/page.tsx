import Hero from "@/components/Hero";
import BrandStatement from "@/components/BrandStatement";
import ServicesGridPlayful from "@/components/ServicesGridPlayful";
import ApproachBlock from "@/components/ApproachBlock";
import ContactForm from "@/components/ContactForm";

export default function Home() {
  return (
    <>
      <Hero />
      <BrandStatement />
      
      {/* New Playful Services Section */}
      <ServicesGridPlayful />
      
      <ApproachBlock />
      <ContactForm />
    </>
  );
}
