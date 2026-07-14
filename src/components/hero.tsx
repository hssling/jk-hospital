import Image from "next/image";

import { hospital } from "@/content/hospital";

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20">
      <path d="M4 10h11M11 5l5 5-5 5" />
    </svg>
  );
}

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="heroGrid container">
        <div className="heroCopy">
          <span className="eyebrow">100-bed Level 3 hospital · Bengaluru</span>
          <h1 id="hero-title" className="display">
            Care that feels <em>personal.</em> Medicine that moves forward.
          </h1>
          <p>{hospital.description}</p>
          <div className="heroActions">
            <a className="button buttonPrimary" href={hospital.phones[0].href}>
              Call for care <ArrowIcon />
            </a>
            <a className="button buttonQuiet" href={hospital.directions} target="_blank" rel="noreferrer">
              Get directions <ArrowIcon />
            </a>
          </div>
          <p className="emergencyNote">
            <span aria-hidden="true" />
            For urgent help, call us before arriving.
          </p>
        </div>

        <div className="heroVisual">
          <div className="heroImageWrap">
            <Image
              src="/images/facilities/exterior.jpg"
              alt="Front exterior of JK Hospital in Lakshmipura"
              fill
              loading="eager"
              sizes="(max-width: 900px) 100vw, 52vw"
            />
          </div>
          <aside className="credentialRail" aria-label="Hospital credentials">
            <span className="credentialSeal" aria-hidden="true">+</span>
            <div>
              <small>Registered capacity</small>
              <strong>{hospital.registration.beds} beds</strong>
            </div>
            <div>
              <small>KPME classification</small>
              <strong>{hospital.registration.level}</strong>
            </div>
            <div>
              <small>Registration valid</small>
              <strong>Through 2030</strong>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
