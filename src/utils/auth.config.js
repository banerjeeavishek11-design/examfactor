export const config = {
  // issuer: "https://identity.dev.examfactor.co/realms/exam-factor",
  issuer: "https://identity.examfactor.com/realms/exam-factor",
  clientId: "lms-client",
  redirectUrl: "examfactor://home",
  scopes: ["openid", "profile"],
  // dangerouslyAllowInsecureHttpRequests: true,
};
