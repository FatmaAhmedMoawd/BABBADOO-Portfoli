export type FactStatus = 'confirmed' | 'proposed' | 'pending' | 'do-not-publish';

export interface FactItem<T> {
  readonly value: T;
  readonly status: FactStatus;
}

export const facts = {
  brandNameAr: { value: 'بابادو', status: 'confirmed' },
  brandNameLatin: { value: 'BABBADOO', status: 'confirmed' },
  taglineAr: { value: 'منظومة للسوق المحلي', status: 'proposed' },
  taglineEn: { value: 'Everything. Simply.', status: 'confirmed' },
  city: { value: 'الشرقية', status: 'confirmed' },
  governorate: { value: 'الشرقية', status: 'confirmed' },
  country: { value: 'مصر', status: 'confirmed' },
  founderName: { value: 'زياد عبدالمحسن جودة', status: 'pending' },
  legalName: { value: null, status: 'pending' },
  commercialReg: { value: null, status: 'pending' },
  address: { value: null, status: 'pending' },
  phone: { value: null, status: 'pending' },
  whatsapp: { value: null, status: 'pending' },
  email: { value: null, status: 'pending' },
  domain: { value: null, status: 'pending' },
  socials: { value: [], status: 'pending' },
  worksApproved: { value: [], status: 'pending' },
  pricing: { value: null, status: 'do-not-publish' },
  foundersProgram: { value: null, status: 'do-not-publish' },
  emergingBrandsInitiative: { value: null, status: 'do-not-publish' },
} as const;

export function isFactConfirmed<T>(fact: FactItem<T>): boolean {
  return fact.status === 'confirmed';
}
