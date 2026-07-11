import { Car, Home, User, GraduationCap, Briefcase, type LucideIcon } from "lucide-react";

export type LoanCategoryId = "car" | "home" | "personal" | "education" | "business";

export interface LoanCategory {
  id: LoanCategoryId;
  title: string;
  description: string;
  icon: LucideIcon;
  minAmount: number;
  maxAmount: number;
}

export interface Bank {
  id: string;
  name: string;
  logoInitials: string;
  interestMin: number;
  interestMax: number;
  loanMin: number;
  loanMax: number;
  tenureMinMonths: number;
  tenureMaxMonths: number;
  processingFee: string;
  eligibility: {
    ageMin: number;
    ageMax: number;
    incomeMin: number;
    creditScore: number;
  };
}

export const loanCategories: LoanCategory[] = [
  { id: "home", title: "Home Loan", description: "Buy, build or renovate your dream home with flexible tenures up to 30 years.", icon: Home, minAmount: 500000, maxAmount: 100000000 },
  { id: "car", title: "Car Loan", description: "Drive home your new or used car with quick approvals and competitive rates.", icon: Car, minAmount: 100000, maxAmount: 15000000 },
  { id: "personal", title: "Personal Loan", description: "Instant funds for weddings, travel, medical or any personal need — no collateral.", icon: User, minAmount: 50000, maxAmount: 4000000 },
  { id: "education", title: "Education Loan", description: "Finance higher studies in India or abroad with easy repayment after course.", icon: GraduationCap, minAmount: 100000, maxAmount: 15000000 },
  { id: "business", title: "Business Loan", description: "Working capital and expansion funding for MSMEs, startups and enterprises.", icon: Briefcase, minAmount: 200000, maxAmount: 50000000 },
];

// Indicative rates — please verify current figures with the bank before applying.
export const banksByCategory: Record<LoanCategoryId, Bank[]> = {
  home: [
    { id: "sbi-home", name: "State Bank of India", logoInitials: "SBI", interestMin: 8.5, interestMax: 9.65, loanMin: 500000, loanMax: 100000000, tenureMinMonths: 60, tenureMaxMonths: 360, processingFee: "0.35% (max ₹10,000)", eligibility: { ageMin: 21, ageMax: 70, incomeMin: 25000, creditScore: 700 } },
    { id: "hdfc-home", name: "HDFC Bank", logoInitials: "HDFC", interestMin: 8.75, interestMax: 9.95, loanMin: 500000, loanMax: 100000000, tenureMinMonths: 60, tenureMaxMonths: 360, processingFee: "Up to 0.50% or ₹3,000", eligibility: { ageMin: 21, ageMax: 65, incomeMin: 30000, creditScore: 720 } },
    { id: "icici-home", name: "ICICI Bank", logoInitials: "ICICI", interestMin: 8.75, interestMax: 10.10, loanMin: 500000, loanMax: 50000000, tenureMinMonths: 60, tenureMaxMonths: 360, processingFee: "0.50% – 1%", eligibility: { ageMin: 21, ageMax: 65, incomeMin: 25000, creditScore: 700 } },
    { id: "axis-home", name: "Axis Bank", logoInitials: "AXIS", interestMin: 8.85, interestMax: 10.30, loanMin: 500000, loanMax: 50000000, tenureMinMonths: 60, tenureMaxMonths: 360, processingFee: "1% (min ₹10,000)", eligibility: { ageMin: 21, ageMax: 70, incomeMin: 25000, creditScore: 700 } },
    { id: "kotak-home", name: "Kotak Mahindra", logoInitials: "KMB", interestMin: 8.70, interestMax: 10.00, loanMin: 500000, loanMax: 50000000, tenureMinMonths: 60, tenureMaxMonths: 240, processingFee: "0.50%", eligibility: { ageMin: 18, ageMax: 65, incomeMin: 25000, creditScore: 720 } },
  ],
  car: [
    { id: "sbi-car", name: "State Bank of India", logoInitials: "SBI", interestMin: 9.10, interestMax: 10.15, loanMin: 100000, loanMax: 15000000, tenureMinMonths: 12, tenureMaxMonths: 84, processingFee: "0.40% (max ₹7,500)", eligibility: { ageMin: 21, ageMax: 70, incomeMin: 20000, creditScore: 700 } },
    { id: "hdfc-car", name: "HDFC Bank", logoInitials: "HDFC", interestMin: 9.20, interestMax: 12.50, loanMin: 100000, loanMax: 15000000, tenureMinMonths: 12, tenureMaxMonths: 84, processingFee: "Up to ₹10,000", eligibility: { ageMin: 21, ageMax: 65, incomeMin: 25000, creditScore: 700 } },
    { id: "icici-car", name: "ICICI Bank", logoInitials: "ICICI", interestMin: 9.10, interestMax: 12.75, loanMin: 100000, loanMax: 12500000, tenureMinMonths: 12, tenureMaxMonths: 84, processingFee: "Up to 2%", eligibility: { ageMin: 21, ageMax: 65, incomeMin: 20000, creditScore: 700 } },
    { id: "axis-car", name: "Axis Bank", logoInitials: "AXIS", interestMin: 9.30, interestMax: 12.90, loanMin: 100000, loanMax: 10000000, tenureMinMonths: 12, tenureMaxMonths: 84, processingFee: "Up to ₹15,000", eligibility: { ageMin: 21, ageMax: 70, incomeMin: 20000, creditScore: 700 } },
  ],
  personal: [
    { id: "hdfc-personal", name: "HDFC Bank", logoInitials: "HDFC", interestMin: 10.75, interestMax: 21.00, loanMin: 50000, loanMax: 4000000, tenureMinMonths: 12, tenureMaxMonths: 72, processingFee: "Up to 2.5%", eligibility: { ageMin: 21, ageMax: 60, incomeMin: 25000, creditScore: 720 } },
    { id: "icici-personal", name: "ICICI Bank", logoInitials: "ICICI", interestMin: 10.85, interestMax: 16.65, loanMin: 50000, loanMax: 2500000, tenureMinMonths: 12, tenureMaxMonths: 72, processingFee: "Up to 2.5%", eligibility: { ageMin: 23, ageMax: 58, incomeMin: 25000, creditScore: 720 } },
    { id: "bajaj-personal", name: "Bajaj Finserv", logoInitials: "BJF", interestMin: 11.00, interestMax: 31.00, loanMin: 50000, loanMax: 4000000, tenureMinMonths: 12, tenureMaxMonths: 96, processingFee: "Up to 3.93%", eligibility: { ageMin: 21, ageMax: 65, incomeMin: 22000, creditScore: 685 } },
    { id: "axis-personal", name: "Axis Bank", logoInitials: "AXIS", interestMin: 11.25, interestMax: 22.00, loanMin: 50000, loanMax: 4000000, tenureMinMonths: 12, tenureMaxMonths: 60, processingFee: "Up to 2%", eligibility: { ageMin: 21, ageMax: 60, incomeMin: 25000, creditScore: 720 } },
  ],
  education: [
    { id: "sbi-edu", name: "SBI Global Ed-Vantage", logoInitials: "SBI", interestMin: 9.65, interestMax: 11.15, loanMin: 750000, loanMax: 15000000, tenureMinMonths: 60, tenureMaxMonths: 180, processingFee: "₹10,000 + GST", eligibility: { ageMin: 18, ageMax: 35, incomeMin: 0, creditScore: 0 } },
    { id: "hdfc-credila", name: "HDFC Credila", logoInitials: "HDFC", interestMin: 10.25, interestMax: 12.50, loanMin: 100000, loanMax: 10000000, tenureMinMonths: 60, tenureMaxMonths: 180, processingFee: "Up to 1%", eligibility: { ageMin: 18, ageMax: 35, incomeMin: 0, creditScore: 0 } },
    { id: "avanse-edu", name: "Avanse", logoInitials: "AVS", interestMin: 11.00, interestMax: 14.75, loanMin: 100000, loanMax: 7500000, tenureMinMonths: 60, tenureMaxMonths: 180, processingFee: "Up to 2%", eligibility: { ageMin: 18, ageMax: 35, incomeMin: 0, creditScore: 0 } },
    { id: "axis-edu", name: "Axis Bank", logoInitials: "AXIS", interestMin: 13.70, interestMax: 15.20, loanMin: 50000, loanMax: 7500000, tenureMinMonths: 60, tenureMaxMonths: 180, processingFee: "Up to 2%", eligibility: { ageMin: 18, ageMax: 35, incomeMin: 0, creditScore: 0 } },
  ],
  business: [
    { id: "hdfc-biz", name: "HDFC Bank", logoInitials: "HDFC", interestMin: 10.75, interestMax: 22.50, loanMin: 200000, loanMax: 5000000, tenureMinMonths: 12, tenureMaxMonths: 48, processingFee: "Up to 2.5%", eligibility: { ageMin: 21, ageMax: 65, incomeMin: 100000, creditScore: 700 } },
    { id: "icici-biz", name: "ICICI Bank", logoInitials: "ICICI", interestMin: 12.50, interestMax: 19.75, loanMin: 200000, loanMax: 20000000, tenureMinMonths: 12, tenureMaxMonths: 84, processingFee: "Up to 2%", eligibility: { ageMin: 25, ageMax: 65, incomeMin: 150000, creditScore: 720 } },
    { id: "bajaj-biz", name: "Bajaj Finserv", logoInitials: "BJF", interestMin: 14.00, interestMax: 26.00, loanMin: 200000, loanMax: 5000000, tenureMinMonths: 12, tenureMaxMonths: 96, processingFee: "Up to 3.54%", eligibility: { ageMin: 24, ageMax: 65, incomeMin: 90000, creditScore: 685 } },
    { id: "kotak-biz", name: "Kotak Mahindra", logoInitials: "KMB", interestMin: 16.00, interestMax: 24.00, loanMin: 300000, loanMax: 7500000, tenureMinMonths: 12, tenureMaxMonths: 60, processingFee: "Up to 2%", eligibility: { ageMin: 25, ageMax: 65, incomeMin: 100000, creditScore: 720 } },
  ],
};

export function getCategory(id: string): LoanCategory | undefined {
  return loanCategories.find((c) => c.id === id);
}
export function getBank(categoryId: string, bankId: string): Bank | undefined {
  const list = banksByCategory[categoryId as LoanCategoryId];
  return list?.find((b) => b.id === bankId);
}

export function formatINR(value: number): string {
  if (value >= 10000000) return `₹${(value / 10000000).toFixed(value % 10000000 === 0 ? 0 : 2)} Cr`;
  if (value >= 100000) return `₹${(value / 100000).toFixed(value % 100000 === 0 ? 0 : 2)} L`;
  if (value >= 1000) return `₹${(value / 1000).toFixed(0)}K`;
  return `₹${value}`;
}

export function calculateEMI(principal: number, annualRatePct: number, tenureMonths: number): number {
  const r = annualRatePct / 12 / 100;
  if (r === 0) return principal / tenureMonths;
  const emi = (principal * r * Math.pow(1 + r, tenureMonths)) / (Math.pow(1 + r, tenureMonths) - 1);
  return emi;
}
