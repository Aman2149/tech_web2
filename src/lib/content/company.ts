// Central, single source of truth for anything repeated across pages.
// Facts come from the firm's current site (cstrades.in, rebranded to
// Tachyon); the wording is rewritten in a restrained, institutional voice.
// In production these blocks move into CMS singletons/documents.

export const company = {
  name: "Tachyon IFSC",
  legalName: "Tachyon IFSC", // TODO: confirm the registered legal entity name for the rebrand
  shortName: "Tachyon IFSC",
  tagline: "A steadier way to invest",
  // TODO: the current site says both "since 2015" (copy) and "Presence since
  // 2013" (stat counter). 2015 is used here — confirm and fix in one place.
  founded: 2015,
  focus: "investing by defined rules, across markets",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/approach", label: "Our Approach" },
  { href: "/about", label: "Who We Are" },
  { href: "/insights", label: "Insights" },
];

export const joinLink = { href: "/join", label: "Join Us" };

export const legalLinks = [
  { href: "/disclaimer", label: "Disclaimer" },
  { href: "/disclosure", label: "Disclosure" },
];

// TODO: the current site's social icons all point to "#". Add real URLs,
// then re-enable rendering in the footer (empty hrefs are filtered out).
export const socialLinks: { href: string; label: string }[] = [
  { href: "", label: "LinkedIn" },
  { href: "", label: "Facebook" },
  { href: "", label: "Twitter" },
];

export const contact = {
  // TODO: still on the old cstrades.in domain — swap for a Tachyon address.
  email: "ca@cstrades.in",
  phone: "+91 99398 37761",
  responseTime: "We reply within one working day.",
};

export const riskAlert = {
  title: "Before you continue",
  body: "Investing can lose money, and it is not right for everyone. Past results do not promise future results. Nothing on this website is personal investment advice or an offer to manage your money.",
};
