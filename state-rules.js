/* State late-fee rules used by the state calculators and the payment plan calculator. cap = conservative yearly % line (null = no fixed cap). Rates checked December 2026. */
window.GST_STATES = {
 "AL": {
  "n": "Alabama",
  "cap": null,
  "note": "Any agreed rate on credit of $2,000 or more (Ala. Code § 8-8-5); under $2,000 the written cap is 8%/yr (§ 8-8-1).",
  "under": [
   2000,
   8
  ]
 },
 "AZ": {
  "n": "Arizona",
  "cap": null,
  "note": "No statutory cap on a written rate (A.R.S. §44-1201)."
 },
 "AR": {
  "n": "Arkansas",
  "cap": 17.0,
  "note": "Hard 17%/yr constitutional ceiling (Const. Amend. 89)."
 },
 "CA": {
  "n": "California",
  "cap": null,
  "note": "The usury limit covers loans and forbearances, not ordinary service invoices; a late charge is tested for reasonableness under Civ. Code § 1671. Stay at or under 10%/yr for individuals.",
  "pcap": 10,
  "pnote": "A written payment plan can count as a forbearance: higher of 10%/yr or San Francisco Fed rate + 5, whatever type of client you have (Cal. Const. art. XV, § 1)."
 },
 "CO": {
  "n": "Colorado",
  "cap": 45.0,
  "note": "C.R.S. § 5-12-103 allows a written rate up to 45%/yr; 8%/yr default if the contract is silent."
 },
 "CT": {
  "n": "Connecticut",
  "cap": 12.0,
  "note": "12%/yr usury cap (Conn. Gen. Stat. § 37-4) — written for loans; case law excludes sales on credit and service debts, but 12% is the conservative line."
 },
 "DE": {
  "n": "Delaware",
  "cap": null,
  "note": "6 Del. C. §2306 bars corporate and LLC clients from raising a usury defense at all."
 },
 "FL": {
  "n": "Florida",
  "cap": 18.0,
  "note": "Fla. Stat. § 687.03 caps interest at 18%/yr simple on loans, forbearances and other obligations; above 25%/yr can be criminal (§ 687.071)."
 },
 "GA": {
  "n": "Georgia",
  "cap": 18.0,
  "note": "O.C.G.A. § 7-4-16 caps interest on a commercial account (goods or services) at 1.5%/month on amounts past due 30+ days."
 },
 "ID": {
  "n": "Idaho",
  "cap": null,
  "note": "No general statutory cap on a rate agreed in writing; 12%/yr default (Idaho Code § 28-22-104)."
 },
 "IL": {
  "n": "Illinois",
  "cap": null,
  "note": "The 9% cap in 815 ILCS 205/4 exempts corporations and business credit.",
  "pcap": 9,
  "pnote": "The 9%/yr cap in 815 ILCS 205/4 exempts corporations and business credit, not personal clients."
 },
 "IN": {
  "n": "Indiana",
  "cap": null,
  "note": "No commercial ceiling once written."
 },
 "IA": {
  "n": "Iowa",
  "cap": null,
  "note": "Iowa Code §535.2(2) exempts business-purpose credit from the general cap."
 },
 "KS": {
  "n": "Kansas",
  "cap": 15.0,
  "note": "15%/yr written cap (K.S.A. 16-207), which excludes business transactions — conservative line for a service invoice."
 },
 "KY": {
  "n": "Kentucky",
  "cap": 8.25,
  "note": "Contracts of $15,000 or less: the lower of 19%/yr or the Fed discount rate + 4 points (KRS 360.010), 8.25% at the December 2026 rate. No cap above $15,000, and corporations cannot plead usury (KRS 360.025).",
  "over": 15000
 },
 "LA": {
  "n": "Louisiana",
  "cap": 12.0,
  "note": "Conventional interest capped at 12%/yr, in writing (La. R.S. 9:3500)."
 },
 "ME": {
  "n": "Maine",
  "cap": null,
  "note": "No general usury ceiling on a written business-to-business rate; consumer clients fall under the Maine Consumer Credit Code."
 },
 "MD": {
  "n": "Maryland",
  "cap": null,
  "note": "No commercial ceiling once written."
 },
 "MA": {
  "n": "Massachusetts",
  "cap": 20.0,
  "note": "20%/yr is the criminal usury line (Mass. Gen. Laws ch. 271 § 49)."
 },
 "MI": {
  "n": "Michigan",
  "cap": 25.0,
  "note": "25%/yr criminal usury line (MCL 438.41); the 7% written cap in MCL 438.31 is for loans.",
  "pcap": 7,
  "pnote": "Loans carry a 7%/yr written cap (MCL 438.31); business entities may agree in writing to more, up to 25% (MCL 438.61)."
 },
 "MN": {
  "n": "Minnesota",
  "cap": 8.0,
  "note": "8%/yr general written cap (Minn. Stat. §334.01); the business-purpose exception (§334.011) is only about 4.5 points over a short-term market rate."
 },
 "MS": {
  "n": "Mississippi",
  "cap": 10.0,
  "note": "Contract ceiling is the greater of 10%/yr or Fed discount rate + 5 pts (Miss. Code § 75-17-1(2)); a one-time 4% late charge after 15 days is separately allowed (§ 75-17-27).",
  "flat": 4
 },
 "MO": {
  "n": "Missouri",
  "cap": null,
  "note": "RSMo § 408.035 allows any written rate on business-purpose credit and credit to corporations, partnerships and LLCs."
 },
 "MT": {
  "n": "Montana",
  "cap": 15.0,
  "note": "Agreed rates are capped at the greater of 15%/yr or prime + 6 points (Mont. Code Ann. § 31-1-107)."
 },
 "NE": {
  "n": "Nebraska",
  "cap": 16.0,
  "note": "16%/yr general cap (Neb. Rev. Stat. § 45-101.03); § 45-101.04 exempts business-purpose credit, entity borrowers and open accounts — 16% is the conservative line."
 },
 "NV": {
  "n": "Nevada",
  "cap": null,
  "note": "No commercial ceiling once written."
 },
 "NH": {
  "n": "New Hampshire",
  "cap": null,
  "note": "No cap on a rate agreed in writing for a business transaction (RSA 336:1)."
 },
 "NJ": {
  "n": "New Jersey",
  "cap": null,
  "note": "No cap on commercial late fees."
 },
 "NM": {
  "n": "New Mexico",
  "cap": null,
  "note": "No commercial ceiling once written."
 },
 "NY": {
  "n": "New York",
  "cap": 25.0,
  "note": "Criminal usury line of 25%/yr (N.Y. Penal Law § 190.40) applies to everyone; the 16% civil limit is for loans and corporations cannot raise it.",
  "pcap": 16,
  "pnote": "The 16%/yr civil usury limit covers forbearances to individuals; corporations cannot raise it, but the 25% criminal line applies to everyone."
 },
 "NC": {
  "n": "North Carolina",
  "cap": null,
  "note": "No commercial ceiling once written.",
  "pcap": 16,
  "pnote": "Payment plans or notes of $25,000 or less are capped at 16%/yr (N.C.G.S. § 24-1.1)."
 },
 "OH": {
  "n": "Ohio",
  "cap": null,
  "note": "No late-fee statute; ORC 1343.01's 8% written cap exempts single-installment and business obligations. The rate must be in a writing both sides agreed to (Minster Farmers, 2008).",
  "pcap": 8,
  "pnote": "ORC 1343.01's 8%/yr written cap exempts business obligations, not personal ones."
 },
 "OK": {
  "n": "Oklahoma",
  "cap": null,
  "note": "No cap once the rate is written in."
 },
 "OR": {
  "n": "Oregon",
  "cap": null,
  "note": "No cap on a late charge for an ordinary service invoice, but loans and payment plans of $50,000 or less are capped at the greater of 12% or discount rate + 5 (ORS 82.010(3)).",
  "pcap": 12,
  "pnote": "Loans and payment plans of $50,000 or less are capped at the greater of 12%/yr or discount rate + 5 (ORS 82.010(3))."
 },
 "PA": {
  "n": "Pennsylvania",
  "cap": null,
  "note": "No commercial ceiling once written."
 },
 "RI": {
  "n": "Rhode Island",
  "cap": 21.0,
  "note": "Usury ceiling is the greater of 21%/yr or a T-bill-linked alternate rate (R.I. Gen. Laws § 6-26-2), with no general business exemption."
 },
 "SC": {
  "n": "South Carolina",
  "cap": null,
  "note": "No commercial ceiling once written."
 },
 "TN": {
  "n": "Tennessee",
  "cap": 11.25,
  "note": "Written contracts are capped at the weekly formula rate (prime + 4; 11.25% in Dec 2026, Tenn. Code § 47-14-103)."
 },
 "TX": {
  "n": "Texas",
  "cap": 18.0,
  "note": "Finance Code commercial ceiling is 18%/yr — 1.5%/month is exactly at the line."
 },
 "UT": {
  "n": "Utah",
  "cap": null,
  "note": "Utah Code § 15-1-1 lets parties agree any rate, expressly including contracts for services; 10%/yr default if none agreed."
 },
 "VA": {
  "n": "Virginia",
  "cap": null,
  "note": "Corporations and LLCs cannot plead usury against an agreed rate (Va. Code § 6.2-308); a separate late charge is capped at 5% of the payment after a 7-day grace period (Va. Code § 6.2-400).",
  "flat": 5,
  "pcap": 12,
  "pnote": "Keep a plan with an individual at or under 12%/yr; corporations and LLCs cannot plead usury (Va. Code § 6.2-308)."
 },
 "WA": {
  "n": "Washington",
  "cap": null,
  "note": "RCW 19.52.080 bars the usury defense on business-purpose transactions; consumer rates stay under RCW 19.52.020.",
  "pcap": 12,
  "pnote": "RCW 19.52.080 bars the usury defense on business transactions; consumer plans stay under RCW 19.52.020 (12%/yr is the conservative line)."
 },
 "WV": {
  "n": "West Virginia",
  "cap": null,
  "note": "W. Va. Code §47-6-11 exempts business-purpose transactions from the 8%/yr headline cap.",
  "pcap": 8,
  "pnote": "The 8%/yr headline cap exempts business-purpose transactions (W. Va. Code § 47-6-11), not personal ones."
 },
 "HI": {
  "n": "Hawaii",
  "cap": null,
  "note": "Non-consumer contracts may set any written rate (HRS § 478-4); consumer credit capped at 12%/yr.",
  "pcap": 12,
  "pnote": "Non-consumer contracts may set any written rate (HRS § 478-4); consumer credit is capped at 12%/yr."
 },
 "AK": {
  "n": "Alaska",
  "cap": 10.0,
  "note": "Greater of 10% or Fed advance rate + 5 for contracts of $25,000 or less (AS 45.45.010(b)).",
  "over": 25000
 },
 "SD": {
  "n": "South Dakota",
  "cap": null,
  "note": "No usury limit on a written rate (SDCL 54-3-1.1); 18% cap on a rate shown only on an invoice."
 },
 "ND": {
  "n": "North Dakota",
  "cap": 9.5,
  "note": "T-bill + 5.5 (9.500% Dec 2026, NDCC 47-14-09); corporations, LLCs and partnerships are exempt."
 },
 "VT": {
  "n": "Vermont",
  "cap": 12.0,
  "note": "12%/yr legal rate (9 V.S.A. § 41a); corporations and business financing may agree to more (§ 46)."
 },
 "WY": {
  "n": "Wyoming",
  "cap": null,
  "note": "Agreed rate generally controls for business clients; 7%/yr default."
 },
 "WI": {
  "n": "Wisconsin",
  "cap": null,
  "note": "No commercial ceiling once written."
 }
};
