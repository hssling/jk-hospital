import { Brand } from "@/components/site-header";
import { hospital } from "@/content/hospital";

export function SiteFooter() {
  return (
    <footer className="siteFooter">
      <div className="footerMain container">
        <div className="footerBrand">
          <Brand />
          <p>A 100-bed Level 3 hospital serving Lakshmipura and communities across North Bengaluru.</p>
        </div>
        <div className="footerLinks">
          <div><span>Explore</span>{hospital.navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}</div>
          <div><span>Contact</span><a href={hospital.phones[0].href}>{hospital.phones[0].label}</a><a href={`mailto:${hospital.email}`}>{hospital.email}</a><a href={hospital.directions} target="_blank" rel="noreferrer">Get directions ↗</a></div>
        </div>
      </div>
      <div className="footerLegal container">
        <span>© {new Date().getFullYear()} JK Hospital</span>
        <span>KPME Reg. {hospital.registration.number} · Valid through 22 Sep 2030</span>
        <span>Information on this site does not replace medical advice.</span>
      </div>
    </footer>
  );
}
