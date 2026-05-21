import { createSlice } from "@reduxjs/toolkit";

const getId = (p) => p?._id ?? p?.id;

const cartSlice = createSlice({
  name: "cart",
  initialState: { items: [] },
  reducers: {
    addToCart: (state, action) => {
      const id = getId(action.payload);
      if (!id) return;

      const item = state.items.find((i) => getId(i) === id);

      if (item) item.count = (item.count ?? 1) + 1;
      else state.items.push({ ...action.payload, count: 1 });
    },

    changeCount: (state, action) => {
      const { id, delta } = action.payload;
      const item = state.items.find((i) => getId(i) === id);
      if (!item) return;

      item.count = (item.count ?? 1) + delta;

      if (item.count <= 0) {
        state.items = state.items.filter((i) => getId(i) !== id);
      }
    },

    removeFromCart: (state, action) => {
      const id = action.payload;
      state.items = state.items.filter((i) => getId(i) !== id);
    },

    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addToCart, changeCount, removeFromCart, clearCart } =
  cartSlice.actions;

export default cartSlice.reducer;