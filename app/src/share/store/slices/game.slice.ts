import { createSlice } from "@reduxjs/toolkit";
import type { GameState } from "../types";

export const gameSlice = createSlice({
  name: 'game',
  initialState: {
    id: null,
    title: null,
    background: null,
    sound: null, 
    sound_vol: null,
    gamers: [],
  } as GameState,
  reducers: {
    setState(_, { payload }: { payload: GameState }) {
      return payload;
    }
  },
});

export const { setState } = gameSlice.actions;