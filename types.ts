
export interface UserInfo {
  name: string;
  email: string;
  phone: string;
  address: string;
  linkedin: string;
}

export interface Experience {
  id: number;
  role: string;
  company: string;
  duration: string;
  responsibilities: string;
}

export interface Education {
  id: number;
  institution: string;
  degree: string;
  duration: string;
}

export interface Skills {
  technical: string;
  soft: string;
}

export interface ResumeData {
  userInfo: UserInfo;
  experience: Experience[];
  education: Education[];
  skills: Skills;
  jobDescription: string;
}

// Types for AI-generated content
export interface GeneratedExperience {
  role: string;
  company: string;
  duration: string;
  points: string[];
}

export interface GeneratedEducation {
  institution: string;
  degree: string;
  duration: string;
}

export interface GeneratedResume {
  summary: string;
  experience: GeneratedExperience[];
  education: GeneratedEducation[];
  skills: {
    technical: string[];
    soft: string[];
  };
}

export interface GeneratedCoverLetter {
    letter: string;
}
