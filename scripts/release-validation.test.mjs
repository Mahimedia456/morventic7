import assert from "node:assert/strict";
import { isEmail, isSite } from "./release-validation.mjs";
assert(isEmail("team@example.org"));
assert(!isEmail("team@example.org\nBcc:other@example.org"));
assert(isSite("https://example.org"));
assert(!isSite("http://example.org"));
assert(!isSite("https://example.org/path"));
assert(!isSite(""));
console.log("Release configuration validation passed.");
