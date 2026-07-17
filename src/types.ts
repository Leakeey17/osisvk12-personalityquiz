export type Position = 'Commander' | 'Kader';
export type StudentClass = 'X' | 'XI';

export interface Candidate {
  fullName: string;
  position: Position;
  studentClass: StudentClass;
}

export interface MBTIScore {
  E: number;
  I: number;
  S: number;
  N: number;
  T: number;
  F: number;
  J: number;
  P: number;
}

export interface HippocratesScore {
  Kol: number; // Koleris
  San: number; // Sanguinis
  Mel: number; // Melankolis
  Phl: number; // Phlegmatis
}

export interface Option {
  id: 'A' | 'B' | 'C' | 'D';
  text: string;
  mbti: keyof MBTIScore; // The dimension it increments
  hippocrates: keyof HippocratesScore; // The temperament it increments
}

export interface Scenario {
  id: number;
  title: string;
  narrative: string;
  options: Option[];
}

export interface TestResult {
  id: string; // Unique session ID
  candidate: Candidate;
  timestamp: string;
  answers: { [key: number]: 'A' | 'B' | 'C' | 'D' };
  mbtiScore: MBTIScore;
  hippocratesScore: HippocratesScore;
  mbtiType: string;
  mbtiPercentages: {
    E_I: number;
    S_N: number;
    T_F: number;
    J_P: number;
  };
  dominantTemperament: string;
}
