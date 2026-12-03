export interface PolicyHighlight {
  icon: string;
  title: string;
  description: string;
}

export interface PolicySection {
  heading: string;
  content: string;
}

export interface DefaultPolicy {
  policy_type: "privacy" | "terms" | "return" | "refund" | "shipping";
  title: string;
  subtitle: string;
  path: string;
  highlights: PolicyHighlight[];
  sections: PolicySection[];
}

export const DEFAULT_POLICIES: Record<string, DefaultPolicy> = {
  privacy: {
    policy_type: "privacy",
    title: "Patron Privacy & Cookie Charter",
    subtitle: "Complete transparency regarding personal data, advertising cookies, and security.",
    path: "/privacy-policy",
    highlights: [
      {
        icon: "Lock",
        title: "256-Bit SSL Encryption",
        description: "All client transactions and correspondence are safeguarded by enterprise encryption.",
      },
      {
        icon: "ShieldCheck",
        title: "Zero Data Sale Pledge",
        description: "We never monetize, broker, or sell personal identifiers or perfume consultations.",
      },
      {
        icon: "Sparkles",
        title: "GDPR & AdSense Compliant",
        description: "Full compliance with Google advertising standards and international data frameworks.",
      },
    ],
    sections: [
      {
        heading: "1. Introduction and Scope",
        content: `SPIRIT OF ARABIAN ("we", "our", or "the Maison") values the sacred privacy of our patrons and online visitors. This Privacy Policy outlines how we collect, process, safeguard, and utilize personal data when you explore our boutique website (spiritofarabian.com), consult our fragrance concierge, purchase hand-blended attar extraits, or interact with our editorial journal. By utilizing our services, you consent to the data practices described herein.`,
      },
      {
        heading: "2. Information We Collect",
        content: `We collect information necessary to provide an exquisite olfactory experience:
• Direct Patron Information: Full name, shipping/billing address, telephone contact, email address, and gift recipient details provided during checkout or concierge booking.
• Transactional Data: Payment transaction references (all credit card and banking details are processed directly via PCI-DSS Level 1 payment gateways; we never store raw credit card numbers).
• Log Files & Technical Diagnostics: IP addresses, browser types, Internet Service Providers (ISP), operating systems, date/time stamps, referring/exit pages, and click counts to optimize performance and prevent fraudulent activity.`,
      },
      {
        heading: "3. Google AdSense, Cookies & Web Beacons",
        content: `Our website may partner with third-party advertising networks, specifically Google AdSense, to serve non-intrusive, relevant advertisements across our educational and journal content:
• DoubleClick DART Cookie: Google, as a third-party vendor, uses cookies to serve ads on our site. Google's use of the DART cookie enables it to serve ads to our users based on their visit to our site and other sites across the Internet.
• Opting Out: Users may opt out of personalized advertising by visiting Google Ads Settings (https://adssettings.google.com) or the Network Advertising Initiative opt-out page (https://optout.networkadvertising.org). Alternatively, patrons can manage cookie preferences directly through their web browser settings.
• Third-Party Ad Servers: Other third-party ad servers or ad networks may use technology like cookies, JavaScript, or Web Beacons that are sent directly to your browser. SPIRIT OF ARABIAN has no access to or control over these cookies used by third-party advertisers.`,
      },
      {
        heading: "4. Purpose and Legal Basis for Processing",
        content: `Your data is processed strictly for:
• Fulfilling, packaging, and dispatching bespoke fragrance orders.
• Communicating real-time airway bill tracking and order status notifications.
• Providing curated scent diagnostics through our Olfactory Scent Quiz.
• Ensuring website security, fraud prevention, and regulatory compliance.
• Improving website responsiveness, accessibility, and content depth.`,
      },
      {
        heading: "5. Data Retention & Safeguards",
        content: `We apply strict cryptographic controls and organizational protocols to prevent unauthorized access, alteration, or disclosure of patron records. Order histories are retained solely as required for warranty, re-orders, accounting, and tax compliance, after which they are securely anonymized or destroyed.`,
      },
      {
        heading: "6. Children's Privacy (COPPA Compliance)",
        content: `Protecting the privacy of young individuals is paramount. SPIRIT OF ARABIAN does not knowingly solicit or collect personally identifiable information from children under 16 years of age. If a parent or guardian discovers that a child has provided us with personal information, please contact our concierge immediately at concierge@spiritofarabian.com, and we will expunge such data promptly.`,
      },
      {
        heading: "7. Your Rights (GDPR & Global Privacy Frameworks)",
        content: `Depending on your jurisdiction, you retain the right to:
• Access the personal information we hold about you.
• Request correction of inaccurate or incomplete records.
• Request erasure ('Right to be Forgotten') of non-statutory data.
• Object to or restrict processing of your personal information.
To exercise any of these privileges, contact our data compliance officer at privacy@spiritofarabian.com.`,
      },
      {
        heading: "8. Amendments to This Policy",
        content: `We periodically update this charter to reflect evolving privacy regulations and operational enhancements. Any amendments will be reflected on this page with an updated revision date.`,
      },
    ],
  },

  terms: {
    policy_type: "terms",
    title: "Terms & Conditions of Service",
    subtitle: "The legal covenant governing patronage, intellectual property, and artisanal offerings.",
    path: "/terms-of-service",
    highlights: [
      {
        icon: "FileText",
        title: "Artisanal Stewardship",
        description: "100% alcohol-free certified natural and organic aromatic essences.",
      },
      {
        icon: "ShieldCheck",
        title: "Protected Intellectual Property",
        description: "All formulations, bottle designs, photography, and literature are copyrighted.",
      },
      {
        icon: "Sparkles",
        title: "Fair Patron Covenant",
        description: "Transparent order fulfillment, secure transactions, and ethical service.",
      },
    ],
    sections: [
      {
        heading: "1. Acceptance of Terms",
        content: `Welcome to SPIRIT OF ARABIAN. By accessing our website, browsing our collections, utilizing our Scent Diagnostic Quiz, or placing an order, you agree to be bound by these Terms & Conditions, our Privacy Policy, and all applicable statutory regulations. If you do not accept these terms in full, please discontinue navigation immediately.`,
      },
      {
        heading: "2. Purity & Product Characterization",
        content: `Every flacon of extrait from SPIRIT OF ARABIAN is hand-blended without ethyl alcohol or toxic fixatives. Due to the high concentration of wild botanical absolutes, rare resin extracts, and unrefined oud oils, minor batch variances in hue or initial maturation are natural hallmarks of authentic artisan perfumery. Scent longevity may vary based on individual skin chemistry, ambient temperature, and application technique.`,
      },
      {
        heading: "3. Intellectual Property Rights",
        content: `All content featured on this site—including but not limited to brand emblems, fragrance names, visual photography, video reviews, journal essays, and software architecture—is the proprietary property of SPIRIT OF ARABIAN and is shielded under domestic and international copyright and trademark laws. Unauthorized reproduction, scraping, or commercial exploitation is strictly prohibited.`,
      },
      {
        heading: "4. Pricing, Orders & Cancellation",
        content: `Prices are quoted in Indian Rupees (INR) or local currencies where applicable and include statutory taxes unless specified otherwise. We reserve the right to decline or cancel orders resulting from inadvertent typographical or system pricing errors. Once an order has entered custom hand-blending or dispatched transit, cancellations cannot be processed; however, patrons may utilize our 30-Day Discovery Guarantee upon receipt.`,
      },
      {
        heading: "5. Safe Usage & Allergen Advisory",
        content: `Our perfume oils are intended strictly for topical cutaneous application. They must never be ingested or introduced to the eyes or mucous membranes. While all formulations are formulated with organic carrier oils and botanical extracts, patrons with extreme skin sensitivities should perform a 24-hour patch test using our complimentary 3ml discovery flacon prior to full application.`,
      },
      {
        heading: "6. Limitation of Liability",
        content: `To the fullest extent permissible by law, SPIRIT OF ARABIAN shall not be liable for any indirect, incidental, punitive, or consequential damages arising from the use or inability to use our products or website. Our total aggregate liability shall not exceed the amount paid for the specific order under question.`,
      },
      {
        heading: "7. Governing Law & Dispute Resolution",
        content: `These Terms shall be interpreted and governed in accordance with the substantive laws of India and the United Arab Emirates. Any dispute arising out of or in connection with these terms shall be subject to the exclusive jurisdiction of the competent courts of New Delhi, India.`,
      },
    ],
  },

  return: {
    policy_type: "return",
    title: "Return & Exchange Charter",
    subtitle: "Experience rare perfumery with complete confidence via our Discovery Guarantee.",
    path: "/return-policy",
    highlights: [
      {
        icon: "RotateCcw",
        title: "Complimentary 3ml Tester",
        description: "Every 12ml and 30ml flacon arrives with a free companion discovery vial.",
      },
      {
        icon: "ShieldCheck",
        title: "Unbroken Seal Privilege",
        description: "Test the 3ml sample first. If not enamored, return the unsealed box.",
      },
      {
        icon: "Truck",
        title: "Doorstep Reverse Pickup",
        description: "Complimentary reverse courier collection arranged for all approved returns.",
      },
    ],
    sections: [
      {
        heading: "1. The Discovery Guarantee",
        content: `We recognize that experiencing rare attar extraits is an intimate, deeply personal sensory journey. To ensure zero risk, every full-size flacon (12ml or 30ml) is accompanied by a complimentary 3ml discovery vial of the exact same extrait. 
Upon arrival, open and test the 3ml vial. Wear it on pulse points for 24 to 48 hours to evaluate sillage and dry-down. If the composition does not harmonize with your skin chemistry, keep the 3ml vial as our courtesy gift and initiate a return for the unopened, cellophane-sealed main flacon.`,
      },
      {
        heading: "2. Eligibility Requirements for Return",
        content: `To qualify for a 100% full refund or exchange:
• The request must be submitted within 7 calendar days of verified carrier delivery.
• The primary full-size flacon box must remain strictly unopened, untampered, and with its original tamper-proof wax/cellophane seal intact.
• Discovery Coffret Sets (5x2ml) and individual bespoke custom batches are final sale once opened due to hygiene and artisanal nature, but remain covered under our defect protection.`,
      },
      {
        heading: "3. Step-by-Step Return Process",
        content: `1. Contact our Concierge at concierge@spiritofarabian.com or WhatsApp support with your Order Number.
2. Provide photos verifying that the tamper seal of the main flacon box remains pristine.
3. Our team will generate a prepaid reverse airway bill and schedule courier pickup from your address within 24-48 business hours.
4. Once received and inspected at our atelier, your refund will be processed immediately.`,
      },
      {
        heading: "4. Damaged or Defective Shipments",
        content: `In the rare event that your shipment arrives damaged in transit or compromised, notify us within 48 hours with packaging photographs. We will immediately dispatch an expedited replacement flacon at zero additional charge.`,
      },
    ],
  },

  refund: {
    policy_type: "refund",
    title: "Refund & Satisfaction Guarantee",
    subtitle: "Clear, swift, and transparent reimbursement timelines.",
    path: "/refund-policy",
    highlights: [
      {
        icon: "ShieldCheck",
        title: "3–5 Business Days",
        description: "Instant initiation upon quality inspection at our atelier.",
      },
      {
        icon: "RotateCcw",
        title: "Direct Source Credit",
        description: "Reimbursed directly to your original UPI, Credit Card, or Bank account.",
      },
      {
        icon: "Sparkles",
        title: "Zero Hidden Deductions",
        description: "Full purchase price credited with no restocking or restocking fees.",
      },
    ],
    sections: [
      {
        heading: "1. Refund Timelines & Disbursement",
        content: `Approved refunds are processed immediately after our atelier verifies that returned items satisfy return conditions. 
• UPI & Instant Netbanking: 24 to 48 hours.
• Credit & Debit Cards: 3 to 5 business days, depending on your banking institution's settlement cycle.
• Cash on Delivery (COD) Orders: Refunded directly to your designated bank account via secure NEFT/IMPS transfer upon receipt of your bank account details.`,
      },
      {
        heading: "2. Store Credit & Gift Vouchers",
        content: `Patrons may elect to receive an instant Maison Store Credit voucher valued at 110% of their return value (featuring an additional 10% privilege bonus), usable across any current or seasonal limited edition extraits.`,
      },
      {
        heading: "3. Non-Refundable Items",
        content: `Items ineligible for refunds comprise:
• Flacons where the primary cellophane/wax seal has been fractured or opened.
• Custom bespoke formulations crafted uniquely to specific client instructions.
• Promotional gift cards or discovery credits that have already been redeemed.`,
      },
    ],
  },

  shipping: {
    policy_type: "shipping",
    title: "Shipping & Royal Delivery Charter",
    subtitle: "Temperature-regulated, insured worldwide transit from our ateliers.",
    path: "/shipping-policy",
    highlights: [
      {
        icon: "Truck",
        title: "Complimentary Worldwide Shipping",
        description: "Enjoy complimentary climate-controlled delivery on all qualifying orders.",
      },
      {
        icon: "ShieldCheck",
        title: "100% Insured In-Transit",
        description: "Every shipment is covered by comprehensive breakage and transit loss insurance.",
      },
      {
        icon: "Clock",
        title: "Expedited Express Dispatch",
        description: "Dispatched within 24 hours via premium air couriers (DHL, FedEx, BlueDart).",
      },
    ],
    sections: [
      {
        heading: "1. Climate-Controlled Protective Packaging",
        content: `Pure attar extraits are sensitive to extreme thermal fluctuations. All flacons are encased in our signature velvet-lined rigid presentation coffrets, surrounded by thermal-barrier insulating buffers to safeguard volatile aromatic essences during transit across desert, mountain, or oceanic climates.`,
      },
      {
        heading: "2. Domestic & International Delivery Timelines",
        content: `• Metro Cities (India & GCC): 2 to 3 business days via priority air express.
• Rest of Country / Tier 2 & 3: 3 to 5 business days.
• North America, Europe & Asia-Pacific: 4 to 7 business days via DHL Express / FedEx Priority.
Every shipment includes a real-time Airway Bill (AWB) tracking number sent directly via SMS and Email.`,
      },
      {
        heading: "3. Customs, Duties & International Import",
        content: `For orders dispatched internationally, shipments are cleared with complete olfactory declarations. In select jurisdictions, local import customs duties or VAT may be levied by local authorities, which remain the responsibility of the recipient.`,
      },
      {
        heading: "4. Undelivered or Returned Shipments",
        content: `If an order cannot be delivered due to an incorrect address or patron unavailability after three courier attempts, it will return to our atelier. Our concierge team will reach out immediately to confirm address amendments and arrange re-dispatch.`,
      },
    ],
  },
};

