import { Hero } from "@/components/hero";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  AboutSection,
  CareJourneySection,
  ContactSection,
  FacilitiesSection,
  LeadershipSection,
  ServicesSection,
  TrustStrip,
} from "@/components/sections";
import { hospital } from "@/content/hospital";

const hospitalJsonLd = {
  "@context": "https://schema.org",
  "@type": "Hospital",
  name: hospital.name,
  description: hospital.description,
  image: "/images/facilities/exterior.jpg",
  telephone: hospital.phones.map((phone) => phone.label),
  email: hospital.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: hospital.address.street,
    addressLocality: hospital.address.locality,
    addressRegion: hospital.address.state,
    postalCode: hospital.address.postalCode,
    addressCountry: hospital.address.country,
  },
  medicalSpecialty: hospital.services.map((service) => service.name),
};

export default function Home() {
  return (
    <>
      <a className="skipLink" href="#main-content">
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main-content">
        <Hero />
        <TrustStrip />
        <AboutSection />
        <ServicesSection />
        <FacilitiesSection />
        <LeadershipSection />
        <CareJourneySection />
        <ContactSection />
      </main>
      <SiteFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(hospitalJsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
