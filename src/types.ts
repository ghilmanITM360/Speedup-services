import * as Icons from 'lucide-react';

export type IconName = keyof typeof Icons;

export interface NavLink {
  label: string;
  href: string;
}

export interface Stat {
  label: string;
  value: string;
}

export interface MissionItem {
  icon: IconName;
  text: string;
}

export interface ValueItem {
  icon: IconName;
  title: string;
  desc: string;
}

export interface IndustryItem {
  name: string;
  icon: IconName;
}

export interface ReasonItem {
  title: string;
  icon: IconName;
  desc: string;
}

export interface ComplianceItem {
  title: string;
  desc: string;
  icon: IconName;
}

export interface StrengthItem {
  title: string;
  desc: string;
  icon: IconName;
}

export interface SocialLink {
  icon: IconName;
  href: string;
  label: string;
}

/**
 * Service Taxonomy Types
 * Supports a 3-level hierarchy: Category -> Subcategory -> Item
 */

export interface ServiceSubcategory {
  id: string;
  name: string;
  items: string[];
}

export interface ServiceCategory {
  id: string;
  title: string;
  description: string;
  icon: IconName;
  subcategories: ServiceSubcategory[];
}

export interface CompanyInfo {
  name: string;
  tagline: string;
  about: string[];
  vision: string;
  mission: string;
}

export interface ContactInfo {
  email: string;
  hrEmail: string;
  phone: string;
  address: string;
  verified: boolean;
}

export interface QuoteFormData {
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  message: string;
  services: string[];
}

export interface FormState {
  isLoading: boolean;
  isSuccess: boolean;
  error: string | null;
}
