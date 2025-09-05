// types/processedprofile.ts

import type {
  EnrichedProfile,
  DateObject,
  Skill,
} from "@/types/enrichedprofile";

// ----------------------
// Formatted Date for UI / storage
// ----------------------
export interface FormattedDate {
  formatted: string;
  raw: DateObject;
  isPresent: boolean;
}

// ----------------------
// Processed versions of complex arrays
// (keep original fields, add duration/isCurrent/sortOrder)
// ----------------------
export interface ProcessedExperience {
  // preserve original fields (all optional) but use FormattedDate for dates
  starts_at?: FormattedDate | null;
  ends_at?: FormattedDate | null;
  company?: string | null;
  company_linkedin_profile_url?: string | null;
  company_facebook_profile_url?: string | null;
  title?: string | null;
  description?: string | null;
  location?: string | null;
  logo_url?: string | null;

  // computed/normalized
  duration?: string | null;
  isCurrent?: boolean | null;
  sortOrder?: number | null;
}

export interface ProcessedEducation {
  starts_at?: FormattedDate | null;
  ends_at?: FormattedDate | null;
  field_of_study?: string | null;
  degree_name?: string | null;
  school?: string | null;
  school_linkedin_profile_url?: string | null;
  school_facebook_profile_url?: string | null;
  description?: string | null;
  logo_url?: string | null;
  grade?: string | null;
  activities_and_societies?: string | null;

  // computed / normalized
  duration?: string | null;
  isCurrent?: boolean | null;
  sortOrder?: number | null;
}
export interface Skills {
  id: number;
  name: string;
  level: number;
}
interface SkillsProps {
  skills: Skills[];
  isEditing: boolean;
  onSkillChange: (id: number, newName: string, newLevel: number) => void;
  onRemoveSkill: (id: number) => void;
}
// ----------------------
// ProcessedProfile
// - preserves every field from EnrichedProfile (via Omit),
// - but replaces experiences/education/skills with processed variants.
// ----------------------
export interface ProcessedProfile
  extends Omit<EnrichedProfile, "experiences" | "education" | "skills"> {
  // normalized arrays
  experiences: ProcessedExperience[]; // processed, UI-ready
  education: ProcessedEducation[]; // processed, UI-ready
  skills: Skill[];

  // derived / computed
  location?: string; // derived from city + state + country
  profileStats?: {
    totalExperience?: string | null;
    companiesWorked?: number | null;
    currentRole?: string | null;
  };
}
