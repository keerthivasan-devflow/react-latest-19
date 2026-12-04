import { createSlice } from "@reduxjs/toolkit";
import { orderCake } from "./cakeSlice.js";

// When you order a cake, one book is deducted from the book stock.
// However, ordering a book does not deduct anything from the cake stock.
const bookSlice = createSlice({
  name: "book",
  initialState: {
    numberOfBooks: 300,
    error: null,
  },
  reducers: {
    orderBook: (state, action) => {
      const quantity = Number(action.payload);
      if (quantity > state.numberOfBooks) {
        state.error = "Insufficient Stocks.";
        // Note: "return" is needed if you want to stop executing the remaining statements in the reducer when stock is insufficient.
        return;
      }
      state.numberOfBooks = state.numberOfBooks - quantity;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(orderCake, (state) => {
      state.numberOfBooks -= 1;
    });
  },
});

export default bookSlice.reducer;
export const { orderBook } = bookSlice.actions;
