/** Longest text each contact form field accepts, in the form and on the server. */
export const contactLimits = {
  name: 200,
  email: 254,
  company: 200,
  budget: 100,
  message: 5000,
} as const;

export type ContactField = keyof typeof contactLimits;
