import { createDraftSafeSelector } from "@reduxjs/toolkit";
import type { RootState } from "../store";

const select = (s: RootState) => s.game;

export const idSelector = createDraftSafeSelector(select, (g) => g.id);
export const titleSelector = createDraftSafeSelector(select, (g) => g.title);
export const backgroundSelector = createDraftSafeSelector(select, (g) => g.background);