import Image from "next/image";

import { hospital, type Service } from "@/content/hospital";

function SectionHeading({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="sectionHeading">
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="display">{title}</h2>
      {intro ? <p>{intro}</p> : null}
    </div>
  );
}

function ServiceGlyph({ type }: { type: Service["icon"] }) {
  const marks: Record<Service["icon"], React.ReactNode> = {
    medicine: <><path d="M7 5v14M3 12h8" /><path d="M15 5h6v14h-6z" /></>,
    mother: <><circle cx="12" cy="7" r="3" /><path d="M6 21c0-6 2-9 6-9s6 3 6 9M9 17h6" /></>,
    child: <><circle cx="12" cy="6" r="3" /><path d="M5 20c1-5 3-8 7-8s6 3 7 8M8 15l4 3 4-3" /></>,
    surgery: <><path d="M5 19 19 5M14 5h5v5M4 15l5 5" /><circle cx="7" cy="7" r="3" /></>,
    critical: <><path d="M3 13h4l2-6 4 12 2-6h6" /></>,
    diagnostics: <><circle cx="10" cy="10" r="6" /><path d="m15 15 6 6M7 10h6M10 7v6" /></>,
  };

  return <svg className="serviceGlyph" aria-hidden="true" viewBox="0 0 24 24">{marks[type]}</svg>;
}

export function TrustStrip() {
  return (
    <section className="trustStrip" aria-label="Why patients choose JK Hospital">
      <div className="trustGrid container">
        <div><strong>100</strong><span>Registered beds</span></div>
        <div><strong>Level 3</strong><span>KPME hospital</span></div>
        <div><strong>Specialist-led</strong><span>Connected clinical care</span></div>
        <div><strong>Lakshmipura</strong><span>North Bengaluru</span></div>
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section className="section aboutSection" id="about">
      <div className="aboutGrid container">
        <SectionHeading eyebrow="A hospital close to home" title="Clinical depth. Human warmth." />
        <div className="aboutCopy">
          <p className="lead">
            JK Hospital brings multidisciplinary care, diagnostics and inpatient support together in one community-focused setting.
          </p>
          <p>
            Our approach begins with listening. From the first consultation to investigations, treatment and follow-up, our teams work to keep care understandable, coordinated and centred on the person—not just the condition.
          </p>
          <div className="registrationNote">
            <span>KPME registration</span>
            <strong>{hospital.registration.number}</strong>
            <small>Valid until {hospital.registration.validUntil}</small>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServicesSection() {
  return (
    <section className="section servicesSection" id="specialities">
      <div className="container">
        <SectionHeading
          eyebrow="Specialities"
          title="Specialist care, thoughtfully connected"
          intro="Clinical teams and support services work together so every next step feels considered."
        />
        <div className="servicesGrid">
          {hospital.services.map((service) => (
            <article className="serviceCard" key={service.name}>
              <div className="serviceIcon"><ServiceGlyph type={service.icon} /></div>
              <h3>{service.name}</h3>
              <p>{service.description}</p>
              <span className="cardRule" />
            </article>
          ))}
        </div>
        <p className="serviceFootnote">
          Need help finding the right specialist? Call reception and we’ll guide you.
          <a href={hospital.phones[0].href}>Call {hospital.phones[0].label}</a>
        </p>
      </div>
    </section>
  );
}

export function FacilitiesSection() {
  return (
    <section className="section facilitiesSection" id="facilities">
      <div className="container">
        <div className="facilitiesIntro">
          <SectionHeading
            eyebrow="Inside JK Hospital"
            title="Spaces designed around care"
            intro="Purpose-equipped clinical spaces support safe, attentive care from arrival through recovery."
          />
          <span className="facilityIndex">
            {String(hospital.facilities.length).padStart(2, "0")} / care environments
          </span>
        </div>
        <div className="facilityGallery">
          {hospital.facilities.map((facility, index) => (
            <figure className={`facilityCard facilityCard${index + 1}`} key={facility.name}>
              <div className="facilityImage">
                <Image src={facility.image} alt={facility.alt} fill sizes="(max-width: 760px) 100vw, 50vw" />
              </div>
              <figcaption>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div><strong>{facility.name}</strong><p>{facility.description}</p></div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LeadershipSection() {
  return (
    <section className="section leadershipSection">
      <div className="leadershipCard container">
        <div className="leadershipMark" aria-hidden="true">JK</div>
        <div className="leadershipCopy">
          <span className="eyebrow">Medical leadership</span>
          <blockquote className="display">
            “Good healthcare begins when people feel heard, understood and cared for.”
          </blockquote>
          <div className="leaderName">
            <strong>{hospital.leadership.name}</strong>
            <span>{hospital.leadership.qualifications}</span>
            <small>{hospital.leadership.role}</small>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CareJourneySection() {
  return (
    <section className="section journeySection" id="care-journey">
      <div className="container">
        <SectionHeading eyebrow="Our approach" title="One journey. One connected team." />
        <ol className="journeyList">
          {hospital.journey.map((step, index) => (
            <li key={step.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div><strong>{step.title}</strong><p>{step.text}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ContactSection() {
  const fullAddress = `${hospital.address.street}, ${hospital.address.locality}, ${hospital.address.city} ${hospital.address.postalCode}`;

  return (
    <section className="section contactSection" id="contact">
      <div className="contactPanel container">
        <div className="contactHeading">
          <span className="eyebrow">Visit or call</span>
          <h2 className="display">Find us in Lakshmipura</h2>
          <p>Our reception team can help you choose the right next step before you arrive.</p>
          <a className="button buttonLight" href={hospital.directions} target="_blank" rel="noreferrer">
            Open in Google Maps <span aria-hidden="true">↗</span>
          </a>
        </div>
        <address className="contactDetails">
          <div><span>Address</span><strong>{fullAddress}</strong></div>
          <div><span>Call hospital</span>{hospital.phones.map((phone) => <a key={phone.href} href={phone.href}>{phone.label}</a>)}</div>
          <div><span>Email</span><a aria-label="Email JK Hospital" href={`mailto:${hospital.email}`}>{hospital.email}</a></div>
        </address>
      </div>
      <div className="emergencyBand">
        <div className="container">
          <strong>Medical emergency?</strong>
          <p>Call JK Hospital before arriving. For a life-threatening emergency, contact your local emergency service immediately.</p>
          <a href={hospital.phones[0].href}>Call now · {hospital.phones[0].label}</a>
        </div>
      </div>
    </section>
  );
}
