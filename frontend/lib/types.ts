export type MndaTermType = "expires" | "continues";
export type ConfidentialityTermType = "years" | "perpetual";

export interface PartyInfo {
  name: string;
  title: string;
  company: string;
  noticeAddress: string;
  date: string;
}

export interface NdaFormData {
  party1: PartyInfo;
  party2: PartyInfo;
  purpose: string;
  effectiveDate: string;
  mndaTermType: MndaTermType;
  mndaTermYears: number;
  confidentialityTermType: ConfidentialityTermType;
  confidentialityTermYears: number;
  governingLaw: string;
  jurisdiction: string;
  modifications: string;
}

export const emptyParty: PartyInfo = {
  name: "",
  title: "",
  company: "",
  noticeAddress: "",
  date: "",
};

export function defaultNdaFormData(today: string): NdaFormData {
  return {
    party1: { ...emptyParty },
    party2: { ...emptyParty },
    purpose:
      "Evaluating whether to enter into a business relationship with the other party.",
    effectiveDate: today,
    mndaTermType: "expires",
    mndaTermYears: 1,
    confidentialityTermType: "years",
    confidentialityTermYears: 1,
    governingLaw: "",
    jurisdiction: "",
    modifications: "",
  };
}
