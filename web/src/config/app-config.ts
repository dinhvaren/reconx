import packageJson from "../../package.json";

const currentYear = new Date().getFullYear();

export const APP_CONFIG = {
  name: "RECONX",
  version: packageJson.version,
  copyright: `© ${currentYear}, RECONX.`,
  meta: {
    title: "RECONX — AI Security Platform",
    description: "AI-powered offensive security and autonomous assessment platform.",
  },
};
