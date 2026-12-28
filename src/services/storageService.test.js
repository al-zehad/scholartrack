/** @vitest-environment jsdom */

import { beforeEach, describe, expect, it } from "vitest";
import {
  isStorageAvailable,
  readJSON,
  readRaw,
  removeKey,
  writeJSON,
  writeRaw,
} from "./storageService.js";

describe("storage service", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("reports storage availability", () => {
    expect(isStorageAvailable()).toBe(true);
  });

  it("distinguishes missing, malformed and valid JSON", () => {
    expect(readJSON("missing")).toEqual({ ok: false, reason: "missing" });

    writeRaw("malformed", "{not-json");
    expect(readJSON("malformed")).toEqual({ ok: false, reason: "malformed" });

    expect(writeJSON("valid", { version: 1, records: [] })).toEqual({
      ok: true,
    });
    expect(readJSON("valid")).toEqual({
      ok: true,
      value: { version: 1, records: [] },
    });
  });

  it("reads and removes raw values", () => {
    expect(readRaw("empty").value).toBeNull();
    expect(writeRaw("key", "value")).toEqual({ ok: true });
    expect(readRaw("key").value).toBe("value");

    expect(removeKey("key")).toEqual({ ok: true });
    expect(readRaw("key").value).toBeNull();
  });
});
