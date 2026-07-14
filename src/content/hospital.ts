export type ContactLink = {
  label: string;
  href: string;
};

export type Service = {
  name: string;
  description: string;
  icon: "medicine" | "mother" | "child" | "surgery" | "critical" | "diagnostics";
};

export type Facility = {
  name: string;
  description: string;
  image: string;
  alt: string;
};

export const hospital = {
  name: "JK Hospital",
  tagline: "Healing hands. Caring hearts.",
  description:
    "A 100-bed Level 3 hospital bringing specialist-led, compassionate care closer to families in Lakshmipura and North Bengaluru.",
  phones: [
    { label: "+91 79752 28208", href: "tel:+917975228208" },
    { label: "+91 89410 87719", href: "tel:+918941087719" },
    { label: "080 2957 7111", href: "tel:+918029577111" },
  ] satisfies ContactLink[],
  email: "jkhospital562123@gmail.com",
  address: {
    street: "Site No. 45, Lakshmipura Main Road, Near Anjaneya Temple",
    locality: "Lakshmipura",
    city: "Bengaluru",
    state: "Karnataka",
    postalCode: "562123",
    country: "IN",
  },
  directions:
    "https://www.google.com/maps/search/?api=1&query=JK+Hospital+Site+No+45+Lakshmipura+Main+Road+Bengaluru+562123",
  registration: {
    number: "BLU12273ALHL3",
    level: "Level 3",
    type: "Non-teaching hospital with super-specialty services",
    system: "Allopathy",
    beds: 100,
    issuedOn: "23 September 2025",
    validUntil: "22 September 2030",
  },
  leadership: {
    name: "Dr Siddalingaiah H S",
    qualifications: "MBBS, MD (Community Medicine)",
    role: "Medical Director & Proprietor",
  },
  navigation: [
    { label: "About", href: "#about" },
    { label: "Specialities", href: "#specialities" },
    { label: "Facilities", href: "#facilities" },
    { label: "Our approach", href: "#care-journey" },
    { label: "Contact", href: "#contact" },
  ],
  services: [
    {
      name: "General medicine",
      description: "Thoughtful assessment and ongoing care for adult health concerns.",
      icon: "medicine",
    },
    {
      name: "Obstetrics & gynaecology",
      description: "Respectful care supporting women through every stage of life.",
      icon: "mother",
    },
    {
      name: "Paediatrics",
      description: "Attentive medical care for infants, children and adolescents.",
      icon: "child",
    },
    {
      name: "General surgery",
      description: "Specialist surgical assessment with coordinated inpatient support.",
      icon: "surgery",
    },
    {
      name: "Anaesthesia & critical care",
      description: "Closely monitored support for patients who need higher-acuity care.",
      icon: "critical",
    },
    {
      name: "Diagnostics",
      description: "On-site laboratory support designed to move care forward efficiently.",
      icon: "diagnostics",
    },
  ] satisfies Service[],
  facilities: [
    {
      name: "A welcoming first step",
      description: "Reception, waiting and pharmacy areas designed for clear, calm arrivals.",
      image: "/images/facilities/reception.jpg",
      alt: "Reception and waiting area at JK Hospital",
    },
    {
      name: "Emergency care",
      description: "A dedicated casualty and emergency treatment area for prompt assessment.",
      image: "/images/facilities/emergency.jpg",
      alt: "Casualty and emergency care area at JK Hospital",
    },
    {
      name: "Inpatient care",
      description: "Organised observation and treatment wards with bedside monitoring support.",
      image: "/images/facilities/ward.jpg",
      alt: "Observation and treatment ward at JK Hospital",
    },
    {
      name: "Treatment spaces",
      description: "Purpose-equipped clinical spaces for treatment and close observation.",
      image: "/images/facilities/treatment.jpg",
      alt: "Treatment area at JK Hospital",
    },
    {
      name: "Laboratory",
      description: "On-site diagnostics that help clinical teams make informed decisions.",
      image: "/images/facilities/laboratory.jpg",
      alt: "Laboratory at JK Hospital",
    },
  ] satisfies Facility[],
  journey: [
    { title: "Arrive", text: "Reception helps you reach the right care team." },
    { title: "Consult", text: "A clinician listens, examines and explains next steps." },
    { title: "Investigate", text: "Diagnostics are coordinated when your care needs them." },
    { title: "Treat", text: "Your treatment plan is delivered with attentive support." },
    { title: "Follow up", text: "Clear guidance helps you continue recovery with confidence." },
  ],
} as const;

export type Hospital = typeof hospital;
