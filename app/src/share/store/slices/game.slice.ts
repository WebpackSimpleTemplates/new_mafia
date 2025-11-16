import { createSlice } from "@reduxjs/toolkit";

export type GameState = {
  id: number,
  title: string,
  background: string,
};

export const gameSlice = createSlice({
  name: 'game',
  initialState: {} as GameState,
  reducers: {
    setState(_, { payload }: { payload: GameState }) {
      return payload;
    }
  },
});

export const { setState } = gameSlice.actions;