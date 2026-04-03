export const isString = (v: unknown): v is string => typeof v === "string";

export const isBoolean = (v: unknown): v is boolean => typeof v === "boolean";

export const isNumber = (v: unknown): v is number =>
  typeof v === "number" && !isNaN(v);

export const isObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null;

export const isDate = (v: unknown): v is Date =>
  v instanceof Date && !isNaN(v.getTime());
