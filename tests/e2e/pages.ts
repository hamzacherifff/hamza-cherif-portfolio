export const PATHS = ["", "/work", "/work/internship-hunter-ai", "/experience", "/experience/axodyn", "/research", "/about", "/contact"];
export const LOCALES = ["en", "fr"] as const;
export const ALL = LOCALES.flatMap((l) => PATHS.map((p) => `/${l}${p}`));
