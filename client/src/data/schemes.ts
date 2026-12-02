export type SchemeCategory =
  | "Agriculture"
  | "Banking & Insurance"
  | "Business & Entrepreneurship"
  | "Education & Skills"
  | "Health & Wellness"
  | "Housing"
  | "Pension & Social Security"
  | "Utility & Sanitation"
  | "Women & Child"
  | "Food Security";

export interface Scheme {
  slug: string;
  name: string;
  /** Short one-liner shown in accent colour on the card. */
  tagline: string;
  description: string;
  categories: SchemeCategory[];
  tags: string[];
  ministry: string;
  benefits: string[];
  eligibility: string[];
  howToApply: string[];
  documents?: string[];
  officialUrl: string;
}

export const CATEGORIES: SchemeCategory[] = [
  "Agriculture",
  "Banking & Insurance",
  "Business & Entrepreneurship",
  "Education & Skills",
  "Food Security",
  "Health & Wellness",
  "Housing",
  "Pension & Social Security",
  "Utility & Sanitation",
  "Women & Child",
];

/**
 * Curated list of major Central Government schemes.
 * Amounts and rules change — every card links to the official portal,
 * which is the source of truth.
 */
export const SCHEMES: Scheme[] = [
  {
    slug: "ayushman-bharat-pm-jay",
    name: "Ayushman Bharat – Pradhan Mantri Jan Arogya Yojana (AB PM-JAY)",
    tagline: "Health cover of ₹5 lakh per family per year for secondary and tertiary hospitalisation.",
    description:
      "One of the world's largest publicly funded health assurance schemes. Eligible families get cashless treatment at empanelled public and private hospitals across India, including pre- and post-hospitalisation expenses.",
    categories: ["Health & Wellness", "Banking & Insurance"],
    tags: ["Health & Wellness", "Insurance", "Below Poverty Line (BPL)", "Senior Citizens", "Central Scheme"],
    ministry: "Ministry of Health & Family Welfare",
    benefits: [
      "Cashless cover up to ₹5 lakh per family per year",
      "No cap on family size or age",
      "Covers pre-existing conditions from day one",
      "Portable across all empanelled hospitals in India",
      "All citizens aged 70+ are covered regardless of income (Ayushman Vay Vandana card)",
    ],
    eligibility: [
      "Families identified as deprived under SECC 2011 criteria (rural) or listed occupational categories (urban)",
      "Families covered under state-expanded beneficiary lists",
      "Any citizen aged 70 years or above",
    ],
    howToApply: [
      "Check eligibility at beneficiary.nha.gov.in using your mobile number or ration card",
      "Complete e-KYC with Aadhaar on the Ayushman app, at a Common Service Centre, or at an empanelled hospital",
      "Download your Ayushman card and show it at the hospital help desk (Arogya Mitra)",
    ],
    documents: ["Aadhaar card", "Ration card", "Mobile number linked to Aadhaar"],
    officialUrl: "https://pmjay.gov.in",
  },
  {
    slug: "pm-kisan",
    name: "Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)",
    tagline: "₹6,000 a year income support paid directly to land-holding farmer families.",
    description:
      "A central sector scheme that supplements the financial needs of farmers in procuring inputs for proper crop health and yields. The money is credited in three equal instalments straight into the farmer's bank account.",
    categories: ["Agriculture"],
    tags: ["Agriculture", "Rural & Environment", "Farmers", "Financial Support", "Central Scheme"],
    ministry: "Ministry of Agriculture & Farmers Welfare",
    benefits: [
      "₹6,000 per year in three instalments of ₹2,000",
      "Direct Benefit Transfer (DBT) to Aadhaar-seeded bank accounts",
    ],
    eligibility: [
      "Land-holding farmer families with cultivable land in their name",
      "Excluded: institutional landholders, current/former constitutional post holders, income-tax payers, and serving/retired government employees (except MTS/Group D)",
      "Excluded: professionals such as doctors, engineers, lawyers and CAs; pensioners drawing ₹10,000+ per month",
    ],
    howToApply: [
      "Register on pmkisan.gov.in via 'New Farmer Registration', or through your local patwari / CSC",
      "Complete mandatory e-KYC (OTP, biometric at CSC, or face authentication on the PM-KISAN app)",
      "Ensure your bank account is Aadhaar-seeded and land records are verified",
    ],
    documents: ["Aadhaar card", "Land ownership records", "Bank account details"],
    officialUrl: "https://pmkisan.gov.in",
  },
  {
    slug: "pmuy",
    name: "Pradhan Mantri Ujjwala Yojana (PMUY)",
    tagline: "Free LPG connections for women from poor households.",
    description:
      "Makes clean cooking fuel such as LPG available to rural and deprived households, protecting women and children from the health hazards of traditional fuels like firewood, coal and cow-dung cakes.",
    categories: ["Utility & Sanitation", "Women & Child"],
    tags: ["Utility & Sanitation", "Women", "Below Poverty Line (BPL)", "Central Scheme"],
    ministry: "Ministry of Petroleum & Natural Gas",
    benefits: [
      "Deposit-free LPG connection in the woman's name",
      "First refill and stove provided free under Ujjwala 2.0",
      "Targeted subsidy on refills for PMUY consumers",
    ],
    eligibility: [
      "Adult woman (18+) from a poor household",
      "No existing LPG connection in the same household",
      "Belongs to an eligible category (SC/ST, PMAY-G, AAY, forest dwellers, etc.) or declares poverty status via self-declaration",
    ],
    howToApply: [
      "Apply online at pmuy.gov.in by choosing your preferred distributor (Indane, Bharatgas or HP Gas)",
      "Or submit the KYC form at the nearest LPG distributor",
    ],
    documents: ["Aadhaar card of applicant", "Ration card / family composition proof", "Bank account details", "Address proof"],
    officialUrl: "https://pmuy.gov.in",
  },
  {
    slug: "pmay-gramin",
    name: "Pradhan Mantri Awaas Yojana – Gramin (PMAY-G)",
    tagline: "Financial help to build a pucca house for houseless and kutcha-house rural families.",
    description:
      "Provides assistance to rural households that are houseless or living in kutcha / dilapidated houses to construct a pucca house with basic amenities, converging with toilet, electricity, LPG and MGNREGA labour support.",
    categories: ["Housing"],
    tags: ["Housing", "Rural", "Below Poverty Line (BPL)", "Central Scheme"],
    ministry: "Ministry of Rural Development",
    benefits: [
      "₹1.20 lakh in plain areas; ₹1.30 lakh in hilly states, difficult areas and IAP districts",
      "Support for toilet construction via Swachh Bharat Mission",
      "Unskilled labour days through MGNREGA",
    ],
    eligibility: [
      "Houseless families or those living in 0–2 room kutcha houses",
      "Identified through SECC 2011 data and verified by Gram Sabha (Awaas+ survey)",
    ],
    howToApply: [
      "Beneficiaries are selected from the Awaas+ list — contact your Gram Panchayat or Block office",
      "Track status on pmayg.nic.in using your registration number",
    ],
    documents: ["Aadhaar card", "Job card (MGNREGA)", "Bank account details", "Swachh Bharat Mission number (if any)"],
    officialUrl: "https://pmayg.nic.in",
  },
  {
    slug: "pmay-urban",
    name: "Pradhan Mantri Awas Yojana – Urban 2.0 (PMAY-U 2.0)",
    tagline: "Central assistance of up to ₹2.5 lakh for an affordable pucca home in cities.",
    description:
      "Helps urban EWS, LIG and MIG families without a pucca house anywhere in India to build, buy or rent an affordable home through beneficiary-led construction, affordable housing partnerships, rental housing and interest subsidy verticals.",
    categories: ["Housing"],
    tags: ["Housing", "Urban", "EWS / LIG / MIG", "Central Scheme"],
    ministry: "Ministry of Housing & Urban Affairs",
    benefits: [
      "Up to ₹2.5 lakh central + state assistance per unit (BLC / AHP verticals)",
      "Interest subsidy on home loans for eligible EWS/LIG/MIG borrowers",
    ],
    eligibility: [
      "EWS: annual household income up to ₹3 lakh",
      "LIG: ₹3–6 lakh; MIG: ₹6–9 lakh",
      "No pucca house in the name of any family member anywhere in India",
    ],
    howToApply: [
      "Apply online at pmay-urban.gov.in ('Apply for PMAY-U 2.0')",
      "Or through your Urban Local Body / municipal office",
    ],
    documents: ["Aadhaar of all family members", "Income certificate", "Bank account details", "Land documents (for BLC)"],
    officialUrl: "https://pmay-urban.gov.in",
  },
  {
    slug: "pm-jan-dhan",
    name: "Pradhan Mantri Jan Dhan Yojana (PMJDY)",
    tagline: "Zero-balance bank account with RuPay card, insurance and overdraft.",
    description:
      "National mission for financial inclusion that gives every household access to a basic savings bank account, enabling direct benefit transfers, credit, insurance and pension.",
    categories: ["Banking & Insurance"],
    tags: ["Banking", "Financial Inclusion", "Below Poverty Line (BPL)", "Central Scheme"],
    ministry: "Ministry of Finance (Department of Financial Services)",
    benefits: [
      "No minimum balance requirement",
      "Free RuPay debit card with ₹2 lakh accidental insurance cover",
      "Overdraft facility up to ₹10,000 for eligible account holders",
      "Gateway to DBT, PMJJBY, PMSBY and Atal Pension Yojana",
    ],
    eligibility: ["Any Indian citizen aged 10 years or above without a bank account"],
    howToApply: [
      "Visit any bank branch or Business Correspondent (Bank Mitra) outlet",
      "Fill the PMJDY account opening form",
    ],
    documents: ["Aadhaar card (or any officially valid document)", "Passport-size photograph"],
    officialUrl: "https://pmjdy.gov.in",
  },
  {
    slug: "pmjjby",
    name: "Pradhan Mantri Jeevan Jyoti Bima Yojana (PMJJBY)",
    tagline: "₹2 lakh life cover for just ₹436 a year.",
    description:
      "A one-year renewable term life insurance scheme covering death due to any cause, with premium auto-debited from the subscriber's bank or post office account.",
    categories: ["Banking & Insurance"],
    tags: ["Insurance", "Banking", "Central Scheme"],
    ministry: "Ministry of Finance (Department of Financial Services)",
    benefits: ["Life cover of ₹2 lakh on death due to any cause", "Annual premium of ₹436 via auto-debit"],
    eligibility: ["Age 18–50 years", "Savings bank or post office account holder who consents to auto-debit"],
    howToApply: [
      "Enrol through your bank branch, net banking or mobile banking app",
      "Forms are also available at jansuraksha.gov.in",
    ],
    documents: ["Aadhaar card", "Bank account details", "Nominee details"],
    officialUrl: "https://www.jansuraksha.gov.in",
  },
  {
    slug: "pmsby",
    name: "Pradhan Mantri Suraksha Bima Yojana (PMSBY)",
    tagline: "Accident insurance of ₹2 lakh for ₹20 a year.",
    description:
      "A one-year renewable accidental death and disability insurance scheme, available through banks and post offices with auto-debit of a nominal premium.",
    categories: ["Banking & Insurance"],
    tags: ["Insurance", "Banking", "Central Scheme"],
    ministry: "Ministry of Finance (Department of Financial Services)",
    benefits: [
      "₹2 lakh on accidental death or total permanent disability",
      "₹1 lakh on partial permanent disability",
      "Annual premium of ₹20",
    ],
    eligibility: ["Age 18–70 years", "Savings bank or post office account holder"],
    howToApply: ["Enrol through your bank branch, net banking or mobile banking app"],
    documents: ["Aadhaar card", "Bank account details", "Nominee details"],
    officialUrl: "https://www.jansuraksha.gov.in",
  },
  {
    slug: "atal-pension-yojana",
    name: "Atal Pension Yojana (APY)",
    tagline: "Guaranteed monthly pension of ₹1,000–₹5,000 after age 60.",
    description:
      "A pension scheme focused on workers in the unorganised sector. Subscribers contribute a small monthly amount based on their joining age and chosen pension, and receive a guaranteed pension from age 60.",
    categories: ["Pension & Social Security", "Banking & Insurance"],
    tags: ["Pension", "Unorganised Workers", "Central Scheme"],
    ministry: "Ministry of Finance (administered by PFRDA)",
    benefits: [
      "Guaranteed pension of ₹1,000, ₹2,000, ₹3,000, ₹4,000 or ₹5,000 per month",
      "Same pension continues to the spouse after the subscriber's death",
      "Accumulated corpus returned to the nominee after both",
    ],
    eligibility: [
      "Indian citizen aged 18–40 years with a savings bank account",
      "Not an income-tax payer (from 1 October 2022)",
    ],
    howToApply: ["Register at your bank branch or through your bank's net/mobile banking"],
    documents: ["Aadhaar card", "Bank account details", "Mobile number"],
    officialUrl: "https://www.npscra.nsdl.co.in/scheme-details.php",
  },
  {
    slug: "pm-mudra-yojana",
    name: "Pradhan Mantri MUDRA Yojana (PMMY)",
    tagline: "Collateral-free loans up to ₹20 lakh for small non-farm businesses.",
    description:
      "Provides institutional credit to micro and small enterprises in manufacturing, trading, services and allied agricultural activities through banks, NBFCs and MFIs.",
    categories: ["Business & Entrepreneurship"],
    tags: ["Business & Entrepreneurship", "Loans", "Micro Enterprises", "Central Scheme"],
    ministry: "Ministry of Finance (Department of Financial Services)",
    benefits: [
      "Shishu: loans up to ₹50,000",
      "Kishore: ₹50,000 to ₹5 lakh",
      "Tarun: ₹5 lakh to ₹10 lakh",
      "Tarun Plus: ₹10 lakh to ₹20 lakh for those who repaid a Tarun loan",
      "No collateral required",
    ],
    eligibility: [
      "Indian citizen with a business plan for an income-generating non-farm activity",
      "No default with any bank or financial institution",
    ],
    howToApply: [
      "Apply at any bank, RRB, NBFC or MFI",
      "Or online through the Udyamimitra portal (udyamimitra.in)",
    ],
    documents: ["Identity & address proof", "Business plan / quotation", "Business address proof", "Category certificate (if applicable)"],
    officialUrl: "https://www.mudra.org.in",
  },
  {
    slug: "stand-up-india",
    name: "Stand-Up India",
    tagline: "Bank loans of ₹10 lakh to ₹1 crore for SC/ST and women entrepreneurs.",
    description:
      "Facilitates bank loans for setting up a greenfield enterprise in manufacturing, services, trading or agri-allied activities by at least one SC/ST borrower and one woman borrower per bank branch.",
    categories: ["Business & Entrepreneurship", "Women & Child"],
    tags: ["Business & Entrepreneurship", "SC/ST", "Women", "Loans", "Central Scheme"],
    ministry: "Ministry of Finance (Department of Financial Services)",
    benefits: [
      "Composite loan (term loan + working capital) between ₹10 lakh and ₹1 crore",
      "Handholding support via the Stand-Up Mitra portal",
    ],
    eligibility: [
      "SC/ST and/or woman entrepreneur aged 18+",
      "Greenfield (first-time) enterprise",
      "For non-individual enterprises, at least 51% stake held by SC/ST or woman entrepreneur",
      "Not in default to any bank",
    ],
    howToApply: ["Apply directly at a bank branch or online at standupmitra.in"],
    officialUrl: "https://www.standupmitra.in",
  },
  {
    slug: "pmegp",
    name: "Prime Minister's Employment Generation Programme (PMEGP)",
    tagline: "15–35% subsidy on bank loans to start a new micro enterprise.",
    description:
      "A credit-linked subsidy programme that helps generate employment by setting up new micro enterprises in the non-farm sector, implemented by KVIC, State KVIBs and District Industries Centres.",
    categories: ["Business & Entrepreneurship"],
    tags: ["Business & Entrepreneurship", "Self Employment", "Subsidy", "Central Scheme"],
    ministry: "Ministry of Micro, Small & Medium Enterprises",
    benefits: [
      "Margin money subsidy of 15–25% (general) and 25–35% (special categories) of project cost",
      "Project cost up to ₹50 lakh (manufacturing) or ₹20 lakh (services)",
    ],
    eligibility: [
      "Individual aged 18+",
      "Minimum VIII pass for projects above ₹10 lakh (manufacturing) or ₹5 lakh (services)",
      "Only new projects; existing units are not eligible",
    ],
    howToApply: ["Apply online at the PMEGP e-portal (kviconline.gov.in/pmegpeportal)"],
    documents: ["Aadhaar card", "Project report", "Educational certificate", "Category / caste certificate (if applicable)"],
    officialUrl: "https://www.kviconline.gov.in/pmegpeportal/jsp/pmegponline.jsp",
  },
  {
    slug: "pm-svanidhi",
    name: "PM Street Vendor's AtmaNirbhar Nidhi (PM SVANidhi)",
    tagline: "Collateral-free working capital loans and digital cashback for street vendors.",
    description:
      "A micro-credit scheme helping urban street vendors restart and grow their businesses with affordable loans in successive tranches, interest subsidy on timely repayment, and incentives for digital transactions.",
    categories: ["Business & Entrepreneurship", "Banking & Insurance"],
    tags: ["Street Vendors", "Loans", "Urban", "Central Scheme"],
    ministry: "Ministry of Housing & Urban Affairs",
    benefits: [
      "Collateral-free working capital loans in up to three increasing tranches",
      "7% interest subsidy on timely or early repayment",
      "Cashback on digital transactions",
    ],
    eligibility: [
      "Street vendors with a Certificate of Vending / ID card from the Urban Local Body",
      "Vendors identified in ULB surveys or holding a Letter of Recommendation",
    ],
    howToApply: ["Apply online at pmsvanidhi.mohua.gov.in or through a CSC / ULB office"],
    documents: ["Aadhaar card", "Vending certificate or Letter of Recommendation", "Bank account details"],
    officialUrl: "https://pmsvanidhi.mohua.gov.in",
  },
  {
    slug: "pm-vishwakarma",
    name: "PM Vishwakarma",
    tagline: "Skill training, toolkit and low-interest credit for traditional artisans.",
    description:
      "End-to-end support for artisans and craftspeople in 18 traditional trades — from recognition and skilling to credit, digital payments and market linkage.",
    categories: ["Business & Entrepreneurship", "Education & Skills"],
    tags: ["Artisans", "Skill Development", "Loans", "Central Scheme"],
    ministry: "Ministry of Micro, Small & Medium Enterprises",
    benefits: [
      "PM Vishwakarma certificate and ID card",
      "Skill training with ₹500 per day stipend",
      "Toolkit incentive of ₹15,000",
      "Collateral-free loans of ₹1 lakh and then ₹2 lakh at 5% concessional interest",
      "Incentive for digital transactions and marketing support",
    ],
    eligibility: [
      "Artisan aged 18+ working with hands and tools in one of the 18 listed trades (carpenter, blacksmith, potter, tailor, cobbler, barber, etc.)",
      "Only one member per family; no government employees or their families",
    ],
    howToApply: ["Register at pmvishwakarma.gov.in through a Common Service Centre with Aadhaar biometric authentication"],
    documents: ["Aadhaar card", "Mobile number", "Bank account details", "Ration card"],
    officialUrl: "https://pmvishwakarma.gov.in",
  },
  {
    slug: "pm-fasal-bima-yojana",
    name: "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
    tagline: "Low-premium crop insurance against natural calamities, pests and diseases.",
    description:
      "Provides comprehensive insurance cover for crop loss from sowing to post-harvest, stabilising farmers' income and encouraging modern agricultural practices.",
    categories: ["Agriculture", "Banking & Insurance"],
    tags: ["Agriculture", "Insurance", "Farmers", "Central Scheme"],
    ministry: "Ministry of Agriculture & Farmers Welfare",
    benefits: [
      "Farmer premium capped at 2% for Kharif, 1.5% for Rabi and 5% for commercial/horticulture crops",
      "Balance premium paid by Centre and State",
      "Covers prevented sowing, mid-season adversity, post-harvest and localised losses",
    ],
    eligibility: [
      "All farmers, including sharecroppers and tenant farmers, growing notified crops in notified areas",
      "Voluntary for all farmers",
    ],
    howToApply: [
      "Enrol at your bank, primary agricultural credit society, CSC, or insurance agent before the cut-off date",
      "Or self-enrol at pmfby.gov.in / Crop Insurance app",
    ],
    documents: ["Aadhaar card", "Land records / tenancy agreement", "Sowing certificate", "Bank account details"],
    officialUrl: "https://pmfby.gov.in",
  },
  {
    slug: "kisan-credit-card",
    name: "Kisan Credit Card (KCC)",
    tagline: "Timely, low-interest crop and allied credit for farmers.",
    description:
      "Provides farmers with adequate and timely credit for cultivation, post-harvest expenses, farm maintenance and allied activities like animal husbandry and fisheries through a single, flexible card.",
    categories: ["Agriculture", "Banking & Insurance"],
    tags: ["Agriculture", "Farmers", "Loans", "Fisheries & Animal Husbandry", "Central Scheme"],
    ministry: "Ministry of Agriculture & Farmers Welfare",
    benefits: [
      "Concessional interest with interest subvention; prompt repayment brings the effective rate down to about 4% p.a. on eligible limits",
      "Collateral-free loans up to ₹1.6 lakh",
      "RuPay debit card for withdrawals",
    ],
    eligibility: [
      "Owner cultivators, tenant farmers, oral lessees and sharecroppers",
      "Self-help groups / joint liability groups of farmers",
      "Fishers and animal husbandry farmers",
    ],
    howToApply: ["Apply at any commercial bank, RRB or cooperative bank", "PM-KISAN beneficiaries can use the simplified one-page KCC form"],
    documents: ["Aadhaar card", "Land records", "Passport-size photograph"],
    officialUrl: "https://pmkisan.gov.in",
  },
  {
    slug: "soil-health-card",
    name: "Soil Health Card Scheme",
    tagline: "Free soil testing with crop-wise fertiliser recommendations.",
    description:
      "Farmers receive a Soil Health Card showing the nutrient status of their soil along with recommendations on fertiliser dosage and soil amendments to improve productivity and cut input costs.",
    categories: ["Agriculture"],
    tags: ["Agriculture", "Farmers", "Central Scheme"],
    ministry: "Ministry of Agriculture & Farmers Welfare",
    benefits: ["Free soil sample testing", "Report on 12 soil parameters", "Crop-wise fertiliser recommendations"],
    eligibility: ["All farmers"],
    howToApply: ["Contact your local agriculture department office or Krishi Vigyan Kendra", "Track your card at soilhealth.dac.gov.in"],
    officialUrl: "https://soilhealth.dac.gov.in",
  },
  {
    slug: "pm-kisan-maandhan",
    name: "Pradhan Mantri Kisan Maandhan Yojana (PM-KMY)",
    tagline: "₹3,000 monthly pension for small and marginal farmers after 60.",
    description:
      "A voluntary, contributory pension scheme for small and marginal farmers. The Government matches every rupee the farmer contributes to the pension fund.",
    categories: ["Agriculture", "Pension & Social Security"],
    tags: ["Agriculture", "Pension", "Farmers", "Central Scheme"],
    ministry: "Ministry of Agriculture & Farmers Welfare",
    benefits: [
      "Assured pension of ₹3,000 per month from age 60",
      "Monthly contribution of ₹55–₹200 depending on entry age, matched by the Government",
      "Family pension of 50% to the spouse",
    ],
    eligibility: [
      "Small and marginal farmers aged 18–40 with cultivable land up to 2 hectares",
      "Not covered under NPS, ESIC or EPFO",
    ],
    howToApply: ["Enrol at a Common Service Centre or self-enrol at maandhan.in"],
    documents: ["Aadhaar card", "Savings bank account / IFSC"],
    officialUrl: "https://maandhan.in",
  },
  {
    slug: "pm-shram-yogi-maandhan",
    name: "Pradhan Mantri Shram Yogi Maan-dhan (PM-SYM)",
    tagline: "₹3,000 monthly pension for unorganised workers after 60.",
    description:
      "A voluntary, contributory pension scheme for unorganised workers such as street vendors, domestic workers, rickshaw pullers, construction workers and agricultural labourers, with equal matching by the Government.",
    categories: ["Pension & Social Security"],
    tags: ["Pension", "Unorganised Workers", "Central Scheme"],
    ministry: "Ministry of Labour & Employment",
    benefits: [
      "Assured pension of ₹3,000 per month from age 60",
      "Monthly contribution of ₹55–₹200, matched 50:50 by the Government",
      "Family pension of 50% to the spouse",
    ],
    eligibility: [
      "Unorganised worker aged 18–40",
      "Monthly income of ₹15,000 or less",
      "Not an income-tax payer; not covered under EPFO, ESIC or NPS",
    ],
    howToApply: ["Enrol at a Common Service Centre or self-enrol at maandhan.in"],
    documents: ["Aadhaar card", "Savings bank account / Jan Dhan account with IFSC"],
    officialUrl: "https://maandhan.in",
  },
  {
    slug: "ignoaps",
    name: "Indira Gandhi National Old Age Pension Scheme (IGNOAPS)",
    tagline: "Monthly pension for elderly persons from BPL households.",
    description:
      "Part of the National Social Assistance Programme (NSAP), providing monthly central assistance to senior citizens living below the poverty line. Most states add their own top-up to this amount.",
    categories: ["Pension & Social Security"],
    tags: ["Pension", "Senior Citizens", "Below Poverty Line (BPL)", "Central Scheme"],
    ministry: "Ministry of Rural Development",
    benefits: [
      "Central assistance of ₹200 per month (age 60–79)",
      "₹500 per month for those aged 80 and above",
      "Additional top-up by most State Governments",
    ],
    eligibility: ["Aged 60 years or above", "Belongs to a BPL household"],
    howToApply: ["Apply through your Gram Panchayat, Block office or municipal office", "Many states also accept online applications on their social welfare portals"],
    documents: ["Age proof", "BPL card", "Aadhaar card", "Bank / post office account details"],
    officialUrl: "https://nsap.nic.in",
  },
  {
    slug: "pmgkay",
    name: "Pradhan Mantri Garib Kalyan Anna Yojana (PMGKAY)",
    tagline: "Free foodgrains every month for 80+ crore NFSA beneficiaries.",
    description:
      "Provides free foodgrains to beneficiaries under the National Food Security Act through the Public Distribution System. Under One Nation One Ration Card, rations can be collected from any fair price shop in India.",
    categories: ["Food Security"],
    tags: ["Food Security", "Below Poverty Line (BPL)", "Ration Card", "Central Scheme"],
    ministry: "Ministry of Consumer Affairs, Food & Public Distribution",
    benefits: [
      "5 kg free foodgrains per person per month for Priority Households",
      "35 kg free foodgrains per month for Antyodaya Anna Yojana households",
      "Portable across India via One Nation One Ration Card",
    ],
    eligibility: ["Households holding an NFSA ration card (Priority Household or Antyodaya Anna Yojana)"],
    howToApply: ["Apply for an NFSA ration card with your State Food & Civil Supplies department", "Collect rations at any fair price shop using Aadhaar authentication"],
    documents: ["Ration card", "Aadhaar card"],
    officialUrl: "https://nfsa.gov.in",
  },
  {
    slug: "pmmvy",
    name: "Pradhan Mantri Matru Vandana Yojana (PMMVY)",
    tagline: "Cash support for pregnant and lactating mothers.",
    description:
      "A maternity benefit programme that partially compensates for wage loss and encourages better nutrition and health-seeking behaviour during pregnancy and after childbirth.",
    categories: ["Women & Child", "Health & Wellness"],
    tags: ["Women", "Maternity", "Health & Wellness", "Central Scheme"],
    ministry: "Ministry of Women & Child Development",
    benefits: [
      "₹5,000 for the first child, paid in two instalments",
      "₹6,000 for a second child if it is a girl, paid after birth",
      "Paid directly to the mother's Aadhaar-seeded bank account",
    ],
    eligibility: [
      "Pregnant women and lactating mothers aged 19+",
      "From an eligible category: income below ₹8 lakh, SC/ST, BPL, ration card holder, e-Shram, PM-KISAN, MGNREGA job card, ABHA, Anganwadi worker, etc.",
      "Not for women in regular Central/State/PSU employment",
    ],
    howToApply: ["Register through your Anganwadi worker / ASHA, or online at pmmvy.wcd.gov.in"],
    documents: ["Aadhaar card", "MCP card (Mother & Child Protection)", "Bank account details", "Eligibility proof"],
    officialUrl: "https://pmmvy.wcd.gov.in",
  },
  {
    slug: "sukanya-samriddhi-yojana",
    name: "Sukanya Samriddhi Yojana (SSY)",
    tagline: "High-interest, tax-free savings account for a girl child's future.",
    description:
      "A small savings scheme under the Beti Bachao Beti Padhao campaign that helps parents build a fund for their daughter's education and marriage, with one of the highest government-backed interest rates.",
    categories: ["Women & Child", "Banking & Insurance"],
    tags: ["Girl Child", "Savings", "Tax Benefit", "Central Scheme"],
    ministry: "Ministry of Finance",
    benefits: [
      "Interest rate notified quarterly by the Government — among the highest small-savings rates",
      "Deposits from ₹250 to ₹1.5 lakh per year",
      "Deposits, interest and maturity are tax-free (EEE) under Section 80C",
      "Partial withdrawal for higher education after the girl turns 18",
    ],
    eligibility: [
      "Girl child below 10 years of age",
      "One account per girl; up to two girls per family (three in case of twins/triplets)",
    ],
    howToApply: ["Open an account at any post office or authorised bank branch"],
    documents: ["Girl's birth certificate", "Parent/guardian's Aadhaar & PAN", "Address proof"],
    officialUrl: "https://www.indiapost.gov.in",
  },
  {
    slug: "pm-surya-ghar",
    name: "PM Surya Ghar: Muft Bijli Yojana",
    tagline: "Rooftop solar subsidy and up to 300 units of free electricity a month.",
    description:
      "Helps households install rooftop solar panels with direct central financial assistance and collateral-free loans, cutting electricity bills and letting families sell surplus power to the DISCOM.",
    categories: ["Utility & Sanitation", "Housing"],
    tags: ["Utility", "Renewable Energy", "Subsidy", "Central Scheme"],
    ministry: "Ministry of New & Renewable Energy",
    benefits: [
      "Subsidy of ₹30,000 for 1 kW, ₹60,000 for 2 kW and ₹78,000 for 3 kW or more",
      "Up to 300 units of free electricity per month",
      "Collateral-free low-interest loans for installation",
    ],
    eligibility: [
      "Indian household owning a house with a roof suitable for solar panels",
      "Valid electricity connection",
      "Not already availed any other rooftop solar subsidy",
    ],
    howToApply: [
      "Register at pmsuryaghar.gov.in with your DISCOM and consumer number",
      "Choose a registered vendor, install, and apply for net metering",
      "Subsidy is credited to your bank account after commissioning",
    ],
    documents: ["Electricity bill", "Aadhaar card", "Bank account details", "Roof ownership proof"],
    officialUrl: "https://pmsuryaghar.gov.in",
  },
  {
    slug: "swachh-bharat-mission-gramin",
    name: "Swachh Bharat Mission – Gramin (SBM-G)",
    tagline: "₹12,000 incentive to build a household toilet in rural areas.",
    description:
      "Aims to make villages Open Defecation Free (ODF) Plus with safe sanitation, solid and liquid waste management, and visible cleanliness. Eligible households receive an incentive for constructing an individual household latrine.",
    categories: ["Utility & Sanitation"],
    tags: ["Utility & Sanitation", "Rural", "Below Poverty Line (BPL)", "Central Scheme"],
    ministry: "Ministry of Jal Shakti (Department of Drinking Water & Sanitation)",
    benefits: ["Incentive of ₹12,000 for construction of an Individual Household Latrine (IHHL)"],
    eligibility: [
      "Rural BPL households",
      "APL households of SC/ST, small and marginal farmers, landless labourers with homestead, physically handicapped and women-headed households",
    ],
    howToApply: ["Apply through your Gram Panchayat or online at sbm.gov.in (citizen corner)"],
    documents: ["Aadhaar card", "Bank account details", "BPL / category proof"],
    officialUrl: "https://swachhbharatmission.ddws.gov.in",
  },
  {
    slug: "pm-internship-scheme",
    name: "PM Internship Scheme",
    tagline: "12-month paid internships in India's top companies for youth aged 21–24.",
    description:
      "Gives young people real-world work experience across sectors in leading companies, with a monthly stipend and insurance cover, to improve employability.",
    categories: ["Education & Skills"],
    tags: ["Youth", "Internship", "Employment", "Central Scheme"],
    ministry: "Ministry of Corporate Affairs",
    benefits: [
      "Monthly assistance of ₹5,000 for 12 months",
      "One-time grant of ₹6,000 for incidentals",
      "Insurance cover under PMJJBY and PMSBY",
    ],
    eligibility: [
      "Indian citizen aged 21–24, not in full-time education or employment",
      "Passed 10th, 12th, ITI, polytechnic diploma or a graduate degree (BA, BSc, BCom, BBA, BCA, BPharma, etc.)",
      "Family income below ₹8 lakh per year; no family member in permanent government job",
      "Excluded: graduates of IITs, IIMs, NLUs and holders of CA, CMA, MBBS, MBA or other postgraduate degrees",
    ],
    howToApply: ["Register on pminternship.mca.gov.in, build your profile and apply to up to the allowed number of opportunities"],
    documents: ["Aadhaar card", "Educational certificates", "Bank account details"],
    officialUrl: "https://pminternship.mca.gov.in",
  },
  {
    slug: "pmkvy",
    name: "Pradhan Mantri Kaushal Vikas Yojana 4.0 (PMKVY 4.0)",
    tagline: "Free industry-aligned skill training with government certification.",
    description:
      "The flagship skilling scheme of Skill India, offering short-term training, Recognition of Prior Learning (RPL) and special projects in sectors such as electronics, healthcare, retail, IT, AI and drones.",
    categories: ["Education & Skills"],
    tags: ["Skill Development", "Youth", "Employment", "Central Scheme"],
    ministry: "Ministry of Skill Development & Entrepreneurship",
    benefits: [
      "Free short-term skill training at accredited centres",
      "Government-recognised certification",
      "Recognition of Prior Learning for informally skilled workers",
      "Placement assistance",
    ],
    eligibility: ["Indian citizens aged 15–59 (varies by course)", "School / college dropouts and unemployed youth are encouraged"],
    howToApply: ["Register on the Skill India Digital Hub (skillindiadigital.gov.in) and choose a course and training centre"],
    documents: ["Aadhaar card", "Educational certificates (if any)", "Bank account details"],
    officialUrl: "https://www.skillindiadigital.gov.in",
  },
  {
    slug: "post-matric-scholarship-sc",
    name: "Post Matric Scholarship for Scheduled Caste Students",
    tagline: "Full fee reimbursement and maintenance allowance for SC students after Class 10.",
    description:
      "Supports Scheduled Caste students studying at post-matriculation or post-secondary level so they can complete their education, covering compulsory fees and a monthly academic allowance.",
    categories: ["Education & Skills"],
    tags: ["Education", "Scholarship", "SC", "Central Scheme"],
    ministry: "Ministry of Social Justice & Empowerment",
    benefits: [
      "Reimbursement of compulsory non-refundable fees",
      "Annual academic allowance based on course group",
      "Additional support for students with disabilities",
    ],
    eligibility: [
      "Scheduled Caste student studying in Class 11 or above in a recognised institution",
      "Parental annual income up to ₹2.5 lakh",
    ],
    howToApply: ["Apply on the National Scholarship Portal (scholarships.gov.in) or your State scholarship portal"],
    documents: ["Caste certificate", "Income certificate", "Previous marksheet", "Fee receipt", "Aadhaar card", "Bank account details"],
    officialUrl: "https://scholarships.gov.in",
  },
];
