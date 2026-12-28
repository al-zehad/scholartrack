import { describe, expect, it } from "vitest";
import { applyQuery, DEFAULT_QUERY } from "./scholarshipQuery.js";

const records = [
  {
    id: "1",
    name: "Global Undergraduate Award",
    institution: "Example University",
    status: "Preparing",
    deadline: "2027-03-10",
    updatedAt: "2027-01-01T10:00:00.000Z",
  },
  {
    id: "2",
    name: "Community Scholarship",
    institution: "Example College",
    status: "Submitted",
    deadline: "2027-02-10",
    updatedAt: "2027-01-02T10:00:00.000Z",
  },
  {
    id: "3",
    name: "Foundation Bursary",
    institution: "Example Foundation",
    status: "Preparing",
    deadline: null,
    updatedAt: "2027-01-03T10:00:00.000Z",
  },
];

describe("scholarship query", () => {
  it("searches names and institutions case-insensitively", () => {
    expect(
      applyQuery(records, { ...DEFAULT_QUERY, search: "GLOBAL" }).map(
        (item) => item.id,
      ),
    ).toEqual(["1"]);
    expect(
      applyQuery(records, { ...DEFAULT_QUERY, search: "college" }).map(
        (item) => item.id,
      ),
    ).toEqual(["2"]);
  });

  it("filters by status", () => {
    const result = applyQuery(records, {
      ...DEFAULT_QUERY,
      status: "Preparing",
    });

    expect(result.map((item) => item.id)).toEqual(["3", "1"]);
  });

  it("sorts deadlines nearest and latest with missing dates last", () => {
    const nearest = applyQuery(records, {
      ...DEFAULT_QUERY,
      sort: "deadline-asc",
    });
    expect(nearest.map((item) => item.id)).toEqual(["2", "1", "3"]);

    const latest = applyQuery(records, {
      ...DEFAULT_QUERY,
      sort: "deadline-desc",
    });
    expect(latest.map((item) => item.id)).toEqual(["1", "2", "3"]);
  });

  it("does not mutate the source array", () => {
    const source = [...records];
    applyQuery(source, { ...DEFAULT_QUERY, sort: "name-asc" });

    expect(source).toEqual(records);
  });
});
