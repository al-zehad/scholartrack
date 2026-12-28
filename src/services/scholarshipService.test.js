/** @vitest-environment jsdom */

import { beforeEach, describe, expect, it, vi } from "vitest";

const validInput = {
  name: "Test Scholarship",
  institution: "Test University",
  country: "Test Country",
  officialUrl: "https://example.edu/test",
  deadline: "2027-03-10",
  status: "Saved",
  fundingDetails: "Test funding",
  eligibilityNotes: "Test eligibility",
  requiredDocuments: "Transcript",
  nextAction: "Submit documents",
  notes: "Test note",
};

async function loadService() {
  vi.resetModules();
  return import("./scholarshipService.js");
}

describe("scholarship service", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("seeds demo records only on a missing first-run key", async () => {
    const service = await loadService();

    expect(service.listScholarships()).toHaveLength(6);
    expect(
      window.localStorage.getItem("scholartrack.scholarships.v1"),
    ).not.toBeNull();
  });

  it("creates, updates, changes status and deletes a record", async () => {
    const service = await loadService();

    const created = service.createScholarship(validInput);
    expect(created.ok).toBe(true);

    const id = created.record.id;
    expect(service.getScholarshipById(id)).toEqual(created.record);

    const updated = service.updateScholarship(id, {
      ...validInput,
      name: "Updated Scholarship",
      status: "Preparing",
    });
    expect(updated.ok).toBe(true);
    expect(updated.record.name).toBe("Updated Scholarship");

    const status = service.setScholarshipStatus(id, "Submitted");
    expect(status.ok).toBe(true);
    expect(status.record.status).toBe("Submitted");

    expect(service.deleteScholarship(id)).toEqual({ ok: true });
    expect(service.getScholarshipById(id)).toBeNull();
  });

  it("does not seed over malformed stored JSON", async () => {
    window.localStorage.setItem("scholartrack.scholarships.v1", "{bad-json");
    const service = await loadService();

    expect(service.listScholarships()).toEqual([]);
    expect(service.getSnapshot().storageStatus).toBe("malformed");
    expect(window.localStorage.getItem("scholartrack.scholarships.v1")).toBe(
      "{bad-json",
    );
  });

  it("offers reset as an explicit recovery action", async () => {
    window.localStorage.setItem("scholartrack.scholarships.v1", "{bad-json");
    const service = await loadService();

    expect(service.resetStorage()).toEqual({ ok: true });
    expect(service.listScholarships()).toHaveLength(6);
    expect(service.getSnapshot().storageStatus).toBe("ok");
  });
});
