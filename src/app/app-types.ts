import type { Question } from "./energy-data";

export type MissionRecord = {
  stars: number;
  correct: number;
  total: number;
  completedAt: string;
};

export type EvaluationAnswer = {
  question: Question;
  selected: string | null;
  correct: boolean;
};

export type EvaluationReport = {
  date: string;
  score: number;
  correct: number;
  wrong: number;
  total: number;
  category: string;
  strengths: string[];
  reviewTopics: string[];
  answers: EvaluationAnswer[];
};

export type PlayerProgress = {
  name: string;
  points: number;
  stars: number;
  missions: Record<string, MissionRecord>;
  badges: string[];
  activities: string[];
  evaluation?: EvaluationReport;
  createdAt: string;
  lastActive: string;
};

export type AppSettings = {
  evaluationMinutes: number;
  unlockStars: number;
  difficulty: "Campuran" | "Mudah" | "Sedang" | "Menantang";
  graphics: "Hemat" | "Normal" | "Tinggi";
  music: boolean;
  sound: boolean;
  zoneNames: Record<number, string>;
};

export type SavedAppState = {
  player?: PlayerProgress | null;
  profiles?: Record<string, PlayerProgress>;
  settings?: Partial<AppSettings>;
  customQuestions?: Question[];
  questionOverrides?: Record<string, Question>;
  deletedQuestionIds?: string[];
};
