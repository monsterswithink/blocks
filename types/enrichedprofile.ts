// types/enrichedprofile.ts

// ----------------------
// Generic Date object
// ----------------------
export interface DateObject {
  day?: number | null;
  month?: number | null;
  year?: number | null;
}

// ----------------------
// Experience
// ----------------------
export interface Experience {
  starts_at?: DateObject | null;
  ends_at?: DateObject | null;
  company?: string;
  company_linkedin_profile_url?: string | null;
  company_facebook_profile_url?: string | null;
  title?: string;
  description?: string | null;
  location?: string | null;
  logo_url?: string | null;
}

// ----------------------
// Education
// ----------------------
export interface Education {
  starts_at?: DateObject | null;
  ends_at?: DateObject | null;
  field_of_study?: string | null;
  degree_name?: string | null;
  school?: string;
  school_linkedin_profile_url?: string | null;
  school_facebook_profile_url?: string | null;
  description?: string | null;
  logo_url?: string | null;
  grade?: string | null;
  activities_and_societies?: string | null;
}

// ----------------------
// Language
// ----------------------
export interface Language {
  name?: string;
  proficiency?:
    | "ELEMENTARY"
    | "LIMITED_WORKING"
    | "PROFESSIONAL_WORKING"
    | "FULL_PROFESSIONAL"
    | "NATIVE_OR_BILINGUAL";
}

// ----------------------
// Accomplishment Org
// ----------------------
export interface AccomplishmentOrg {
  starts_at?: DateObject | null;
  ends_at?: DateObject | null;
  org_name?: string;
  title?: string;
  description?: string | null;
}

// ----------------------
// Publication
// ----------------------
export interface Publication {
  name?: string;
  publisher?: string;
  published_on?: DateObject | null;
  description?: string;
  url?: string | null;
}

// ----------------------
// Honour / Award
// ----------------------
export interface HonourAward {
  title?: string;
  issuer?: string;
  issued_on?: DateObject | null;
  description?: string;
}

// ----------------------
// Patent
// ----------------------
export interface Patent {
  title?: string;
  issuer?: string;
  issued_on?: DateObject | null;
  description?: string;
  application_number?: string;
  patent_number?: string;
  url?: string | null;
}

// ----------------------
// Course
// ----------------------
export interface Course {
  name?: string;
  number?: string | null;
}

// ----------------------
// Project
// ----------------------
export interface Project {
  starts_at?: DateObject | null;
  ends_at?: DateObject | null;
  title?: string;
  description?: string;
  url?: string | null;
}

// ----------------------
// TestScore
// ----------------------
export interface TestScore {
  name?: string;
  score?: string | null;
  date_on?: DateObject | null;
  description?: string | null;
}

// ----------------------
// VolunteeringExperience
// ----------------------
export interface VolunteeringExperience {
  starts_at?: DateObject | null;
  ends_at?: DateObject | null;
  title?: string;
  cause?: string;
  company?: string;
  company_linkedin_profile_url?: string | null;
  description?: string | null;
  logo_url?: string | null;
}

// ----------------------
// Certification
// ----------------------
export interface Certification {
  starts_at?: DateObject | null;
  ends_at?: DateObject | null;
  name?: string;
  license_number?: string | null;
  display_source?: string | null;
  authority?: string;
  url?: string | null;
}

// ----------------------
// PeopleAlsoViewed
// ----------------------
export interface PeopleAlsoViewed {
  link?: string;
  name?: string;
  summary?: string;
  location?: string;
}

// ----------------------
// Activity
// ----------------------
export interface Activity {
  title?: string;
  link?: string;
  activity_status?: string;
}

// ----------------------
// SimilarProfile
// ----------------------
export interface SimilarProfile {
  name?: string;
  link?: string;
  summary?: string;
  location?: string;
}

// ----------------------
// Article
// ----------------------
export interface Article {
  title?: string;
  link?: string;
  published_date?: DateObject | null;
  author?: string;
  image_url?: string;
}

// ----------------------
// PersonExtra
// ----------------------
export interface PersonExtra {
  github_profile_id?: string | null;
  facebook_profile_id?: string | null;
  twitter_profile_id?: string | null;
  website?: string | null;
}

// ----------------------
// ProfileMeta
// ----------------------
export interface ProfileMeta {
  thin_profile: boolean;
  last_updated: string; // ISO 8601
}

// ----------------------
// Skill
// ----------------------
export interface Skill {
  name?: string;
  level?: number | null;
}

// ----------------------
// Main profile (raw API response)
// ----------------------
export interface LinkedInProfile {
  public_identifier: string; // REQUIRED
  meta: ProfileMeta; // REQUIRED

  profile_pic_url?: string;
  background_cover_image_url?: string;
  first_name?: string;
  last_name?: string;
  full_name?: string;
  follower_count?: number | null;
  occupation?: string;
  headline?: string;
  summary?: string;
  country?: string;
  country_full_name?: string;
  city?: string;
  state?: string;
  experiences?: Experience[];
  education?: Education[];
  languages_and_proficiencies?: Language[];
  accomplishment_organisations?: AccomplishmentOrg[];
  accomplishment_publications?: Publication[];
  accomplishment_honors_awards?: HonourAward[];
  accomplishment_patents?: Patent[];
  accomplishment_courses?: Course[];
  accomplishment_projects?: Project[];
  accomplishment_test_scores?: TestScore[];
  volunteer_work?: VolunteeringExperience[];
  certifications?: Certification[];
  connections?: number;
  people_also_viewed?: PeopleAlsoViewed[];
  recommendations?: string[];
  activities?: Activity[];
  similarly_named_profiles?: SimilarProfile[];
  articles?: Article[];
  birth_date?: DateObject;
  industry?: string;
  extra?: PersonExtra;
  interests?: string[];
  personal_emails?: string[];
  personal_numbers?: string[];
  skills?: Skill[];
}

// alias so older code referencing EnrichedProfile still works
export type EnrichedProfile = LinkedInProfile;
