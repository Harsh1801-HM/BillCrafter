export interface BusinessSettings {
  currency: string;
  currencySymbol: string;
  invoicePrefix: string;
  nextInvoiceNumber: number;
  defaultPaymentTermsDays: number;
  taxLabel: string;
  termsAndConditions?: string;
  notes?: string;
}

export interface BusinessProfile {
  id: string;
  businessName: string;
  ownerName: string;
  businessType: string;
  email: string;
  phone: string;
  logoUrl?: string;
  gstin?: string;
  website?: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  settings?: BusinessSettings;
  createdAt: string;
}

export interface CreateBusinessInput {
  businessName: string;
  ownerName: string;
  businessType: string;
  email: string;
  phone: string;
  logoUrl?: string;
  gstin?: string;
  website?: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country?: string;
  currency?: string;
  currencySymbol?: string;
}
