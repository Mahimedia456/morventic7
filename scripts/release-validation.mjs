export const isEmail = value => typeof value === "string" &&
  value.length <= 254 && /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(value);
export const isSite = value => typeof value === "string" &&
  /^https:\/\/[a-z0-9.-]+(?::\d+)?$/i.test(value);
