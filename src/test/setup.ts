import "@testing-library/jest-dom/vitest";
// @ts-expect-error plain JS dictionary
import hi from "../i18n/hi.js";
// @ts-expect-error plain JS dictionary
import mr from "../i18n/mr.js";
// @ts-expect-error plain JS module
import { DICTS } from "../i18n/index.js";

// Preload all dictionaries in test environment so existing synchronous unit tests pass seamlessly
DICTS.hi = hi;
DICTS.mr = mr;

if (typeof window !== "undefined")
  Object.defineProperty(window, "scrollTo", {
    writable: true,
    value: () => {},
  });

if (typeof window !== "undefined")
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => {},
    }),
  });
