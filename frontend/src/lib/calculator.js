// Satirical calculator logic — for ENTERTAINMENT purposes only.
// India-focused, INR values. Deterministic given the same inputs.

export const EDUCATION_MULT = {
  "IIT/IIM/AIIMS": 3.2,
  "NIT/BITS": 2.4,
  "Tier-1 University": 1.8,
  "Tier-2 College": 1.2,
  "Other": 1.0,
};

export const PROFESSION_BASE = {
  "Software Engineer (MAANG)": 3500000,
  "Software Engineer (Service)": 1200000,
  "Doctor (MD/MS)": 4200000,
  "IAS/IPS/IRS Officer": 5000000,
  "Bank PO / Govt Job": 2200000,
  "Business Owner": 3800000,
  "Chartered Accountant": 2800000,
  "Lawyer": 2000000,
  "Professor": 1500000,
  "Startup Founder": 4000000,
  "Freelancer / Artist": 700000,
  "Other": 900000,
};

export const CITY_MULT = {
  "Tier 1 (Mumbai/Delhi/Bengaluru)": 1.6,
  "Tier 2 (Pune/Jaipur/Kochi)": 1.2,
  "Tier 3 (Small Town)": 0.85,
  "NRI / Abroad": 2.2,
};

export const FAMILY_STATUS = {
  "Business Family": 1.5,
  "Government Officers": 1.3,
  "Salaried Middle Class": 1.0,
  "Farming / Agricultural": 0.9,
  "Other": 1.0,
};

const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

export function calculateDowry(inputs, mode = "simple") {
  const {
    age = 26,
    education = "Other",
    profession = "Other",
    city = "Tier 2 (Pune/Jaipur/Kochi)",
    monthlyIncome = 50000,
    familyStatus = "Salaried Middle Class",
    height = 170,
    looks = 6,
    hasHouse = false,
    hasCar = false,
    hobbies = "",
  } = inputs;

  const base = PROFESSION_BASE[profession] ?? PROFESSION_BASE.Other;
  const eduM = EDUCATION_MULT[education] ?? 1;
  const cityM = CITY_MULT[city] ?? 1;

  let total = base * eduM * cityM;

  // Income influence (annual)
  total += Number(monthlyIncome) * 12 * 0.35;

  if (mode === "detailed") {
    const famM = FAMILY_STATUS[familyStatus] ?? 1;
    total *= famM;

    // Age curve: peak at 26-30
    const ageDelta = Math.abs(28 - Number(age));
    total *= clamp(1.15 - ageDelta * 0.03, 0.55, 1.15);

    // Height (cm)
    const h = Number(height);
    total *= clamp(0.75 + (h - 160) * 0.015, 0.7, 1.35);

    // Looks 1-10
    total *= clamp(0.6 + Number(looks) * 0.08, 0.6, 1.4);

    if (hasHouse) total += 2500000;
    if (hasCar) total += 800000;

    // Hobby bonus (bizarre)
    if (/cricket|guitar|travel|dance/i.test(hobbies)) total *= 1.05;
  }

  total = Math.round(total / 10000) * 10000;

  const breakdown = [
    { label: "Profession Base", value: Math.round(base) },
    { label: `Education (×${eduM})`, value: Math.round(base * (eduM - 1)) },
    { label: `City (×${cityM})`, value: Math.round(base * eduM * (cityM - 1)) },
    { label: "Income (annual × 0.35)", value: Math.round(Number(monthlyIncome) * 12 * 0.35) },
  ];
  if (mode === "detailed") {
    if (hasHouse) breakdown.push({ label: "House Owned", value: 2500000 });
    if (hasCar) breakdown.push({ label: "Car Owned", value: 800000 });
  }

  return { total, breakdown, currency: "INR" };
}

export function calculateAlimony(inputs, mode = "simple") {
  const {
    age = 32,
    marriageYears = 5,
    spouseMonthlyIncome = 80000,
    yourMonthlyIncome = 40000,
    kids = 0,
    lifestyle = "Comfortable",
    faultLevel = 3,
    city = "Tier 2 (Pune/Jaipur/Kochi)",
    education = "Other",
  } = inputs;

  const income = Number(spouseMonthlyIncome);
  const your = Number(yourMonthlyIncome);
  const yrs = Number(marriageYears);
  const cityM = CITY_MULT[city] ?? 1;

  // Monthly alimony ~ 25% of income diff, minimum floor
  let monthly = Math.max((income - your) * 0.25, income * 0.15);
  monthly *= 1 + yrs * 0.04; // longer marriage → higher
  monthly *= cityM;
  monthly += Number(kids) * 15000; // per child

  if (mode === "detailed") {
    const lifeM = { "Frugal": 0.85, "Comfortable": 1.0, "Luxurious": 1.35, "Ultra-Luxurious": 1.75 }[lifestyle] ?? 1;
    monthly *= lifeM;

    // Fault level 1 (spouse's fault) to 5 (your fault) — inverse
    monthly *= clamp(1.3 - Number(faultLevel) * 0.12, 0.6, 1.3);

    const eduM = EDUCATION_MULT[education] ?? 1;
    monthly *= clamp(1 + (eduM - 1) * 0.15, 0.9, 1.35);

    const ageDelta = Math.abs(35 - Number(age));
    monthly *= clamp(1.1 - ageDelta * 0.015, 0.7, 1.1);
  }

  monthly = Math.max(monthly, 5000);
  monthly = Math.round(monthly / 500) * 500;

  const lumpSum = Math.round(monthly * 12 * clamp(yrs * 0.7, 2, 15) / 10000) * 10000;

  const breakdown = [
    { label: "Base (income differential)", value: Math.round((income - your) * 0.25) },
    { label: `Marriage length (${yrs} yrs)`, value: Math.round(monthly * yrs * 0.04 / (1 + yrs * 0.04)) },
    { label: `City multiplier (×${cityM})`, value: Math.round(monthly * (cityM - 1) / cityM) },
    { label: `Kids (${kids})`, value: Number(kids) * 15000 },
  ];

  return { monthly, lumpSum, breakdown, currency: "INR" };
}

export function formatINR(n) {
  if (!Number.isFinite(Number(n))) return "₹0";
  const num = Math.round(Number(n));
  const s = num.toString();
  // Indian numbering system
  const lastThree = s.slice(-3);
  const rest = s.slice(0, -3);
  const formatted = rest ? rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + "," + lastThree : lastThree;
  return "₹" + formatted;
}

export function toCroreLakh(n) {
  const num = Number(n);
  if (num >= 10000000) return `${(num / 10000000).toFixed(2)} Cr`;
  if (num >= 100000) return `${(num / 100000).toFixed(2)} L`;
  return formatINR(num);
}
