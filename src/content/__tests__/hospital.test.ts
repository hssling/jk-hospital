import { describe, expect, it } from "vitest";

import { hospital } from "@/content/hospital";

describe("verified hospital content", () => {
  it("uses the current registered capacity and classification", () => {
    expect(hospital.registration.beds).toBe(100);
    expect(hospital.registration.level).toBe("Level 3");
    expect(hospital.registration.validUntil).toBe("22 September 2030");
  });

  it("uses the verified Lakshmipura address", () => {
    expect(hospital.address.postalCode).toBe("562123");
    expect(hospital.address.locality).toBe("Lakshmipura");
  });

  it("provides phone links in international format", () => {
    expect(hospital.phones.length).toBeGreaterThan(0);
    expect(hospital.phones[0].href).toBe("tel:+918941087719");
    expect(hospital.phones.every((phone) => phone.href.startsWith("tel:+91"))).toBe(true);
  });
});
