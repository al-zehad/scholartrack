import { describe, expect, it } from "vitest";
import {
  isHttpUrl,
  isValidISODate,
  validateScholarshipInput,
} from "./scholarshipValidation.js";

const validInput = {
  name: "  Global Award  ",
  institution: " Example University ",
  country: "Example country",
  officialUrl: "https://example.edu/apply",
  deadline: "2027-01-18",
  status: "Preparing",
  fundingDetails: "Illustrative funding",
  eligibilityNotes: "Illustrative eligibility",
  requiredDocuments: "Transcript\n Motivation letter ",
  nextAction: "Check requirements",
  notes: "Personal note",
};

describe("scholarship validation", () => {
  it("normalizes a valid record", () => {
    const result = validateScholarshipInput(validInput);

    expect(result.valid).toBe(true);
    expect(result.errors).toEqual({});
    expect(result.value.name).toBe("Global Award");
    expect(result.value.institution).toBe("Example University");
    expect(result.value.deadline).toBe("2027-01-18");
    expect(result.value.requiredDocuments).toEqual([
      "Transcript",
      "Motivation letter",
    ]);
  });

  it("requires name and institution", () => {
    const result = validateScholarshipInput({
      ...validInput,
      name: " ",
      institution: "",
    });

    expect(result.valid).toBe(false);
    expect(result.errors.name).toBeDefined();
    expect(result.errors.institution).toBeDefined();
  });

  it("rejects impossible dates", () => {
    expect(isValidISODate("2026-02-30")).toBe(false);
    expect(isValidISODate("2028-02-29")).toBe(true);

    const result = validateScholarshipInput({
      ...validInput,
      deadline: "2026-02-30",
    });
    expect(result.errors.deadline).toBeDefined();
  });

  it("allows only absolute HTTP(S) URLs", () => {
    expect(isHttpUrl("https://example.edu")).toBe(true);
    expect(isHttpUrl("http://example.edu")).toBe(true);
    expect(isHttpUrl("javascript:alert(1)")).toBe(false);
    expect(isHttpUrl("example.edu")).toBe(false);

    const result = validateScholarshipInput({
      ...validInput,
      officialUrl: "ftp://example.edu",
    });
    expect(result.errors.officialUrl).toBeDefined();
  });
});
