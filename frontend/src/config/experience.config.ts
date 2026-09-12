export interface ExperienceConfig {
  title: string;
  tagline: string;
  version: string;
  debug: boolean;
}

export const experienceConfig: ExperienceConfig = {
  title: "SANKET",
  tagline: "Satellite-driven Forest Fire Intelligence System",
  version: "1.0.0",
  debug: process.env.NODE_ENV === "development",
};
