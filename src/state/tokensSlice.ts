import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Token } from "@/types/token";

const initialState: Token[] = [];

export const tokensSlice = createSlice({
  name: "tokens",
  initialState,
  reducers: {
    setTokens: (_, action: PayloadAction<Token[]>) => action.payload,
    updateLivePrice: (
      state,
      action: PayloadAction<{ id: string; marketCap: number; change: number }>
    ) => {
      const row = state.find((t) => t.id === action.payload.id);
      if (row) {
        row.marketCap = action.payload.marketCap;
        row.change = action.payload.change;
      }
    }
  }
});

export const { setTokens, updateLivePrice } = tokensSlice.actions;
export default tokensSlice.reducer;
