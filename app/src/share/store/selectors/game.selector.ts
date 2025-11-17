import { createDraftSafeSelector } from "@reduxjs/toolkit";
import type { RootState } from "../store";

const select = (s: RootState) => s.game;

export const idSelector = createDraftSafeSelector(select, (g) => g.id);
export const titleSelector = createDraftSafeSelector(select, (g) => g.title);
export const backgroundSelector = createDraftSafeSelector(select, (g) => g.background);
export const soundSelector = createDraftSafeSelector(select, (g) => g.sound);
export const soundVolSelector = createDraftSafeSelector(select, (g) => g.sound_vol);
export const gamersIdsSelector = createDraftSafeSelector(select, (g) => g.gamers
  .concat()
  .sort((a, b) => a.order_seq - b.order_seq)
  .map((g) => g.id));
export const gamersCountSelector = createDraftSafeSelector(select, (g) => g.gamers.length);
export const gamerSelector = (id: number) => (s: RootState) => select(s).gamers.find((g) => g.id === id);