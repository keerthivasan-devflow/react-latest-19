import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  numberofcakes: 100,
  orderedDateAt: "",
};

const cakeSlice = createSlice({
  name: "cake",
  initialState,
  reducers: {
    orderCake: {
      reducer: (state, action) => {
        state.numberofcakes -= action.payload.quantity;
        state.orderedDateAt = action.payload.orderedAt;
      },
      prepare: (quantity) => {
        return {
          payload: {
            quantity,
            orderedAt: new Date().toISOString(),
          },
          meta: {},
          error: true,
        };
      },
    },

    restockCake: {
      reducer: (state, action) => {
        state.numberofcakes += action.payload.quantity;
      },
      prepare: () => {
        return {
          payload: quantity,
        };
      },
    },
  },
});

export default cakeSlice.reducer;
export const { orderCake, restockCake } = cakeSlice.actions;
