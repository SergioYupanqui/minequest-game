"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Sex = "Masculino" | "Femenino" | "Otro";
export type MiningPerception = "Positiva" | "Neutral" | "Negativa" | "No sé";

export type MissionPlaceId = "plaza" | "colegio" | "salud" | "parque" | "municipalidad";

export type User = {
  id: string;
  name: string;
  age: number;
  sex: Sex;
  occupation: string;
  miningPerception: MiningPerception;
  region: string;
  originalImageUrl: string;
  avatarImageUrl: string;
  score: number;
  level: number;
  completedMissions: MissionPlaceId[];
  triviaAnswers: Array<{ questionId: string; selectedIndex: number; isCorrect: boolean }>;
};

export type GameConfig = {
  regions: string[];
  ancash: {
    region: string;
    canonMinero: string;
    metalPrincipal: string;
    yearPeak: number;
    empresaDestacada: string;
  };
  missions: Array<{
    id: MissionPlaceId;
    name: string;
    short: string;
    rewardPoints: number;
  }>;
  trivia: Array<{
    id: string;
    prompt: string;
    options: [string, string, string, string];
  }>;
};

export type AvatarGenState =
  | { status: "idle" }
  | { status: "generating" }
  | { status: "ready"; avatarImageUrl: string }
  | { status: "error"; message: string };

type GameState = {
  config: GameConfig | null;
  user: User | null;
  avatarGen: AvatarGenState;
  setConfig: (cfg: GameConfig) => void;
  setUser: (user: User | null) => void;
  patchUser: (patch: Partial<User>) => void;
  setAvatarGen: (next: AvatarGenState) => void;
  reset: () => void;
};

export const useGameStore = create<GameState>()(
  persist(
    (set) => ({
      config: null,
      user: null,
      avatarGen: { status: "idle" },
      setConfig: (cfg) => set({ config: cfg }),
      setUser: (user) => set({ user }),
      patchUser: (patch) => set((s) => (s.user ? { user: { ...s.user, ...patch } } : s)),
      setAvatarGen: (next) => set({ avatarGen: next }),
      reset: () => set({ config: null, user: null, avatarGen: { status: "idle" } })
    }),
    {
      name: "minequest-ancash-mvp"
    }
  )
);

