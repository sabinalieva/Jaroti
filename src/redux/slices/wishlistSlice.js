import { createSlice } from "@reduxjs/toolkit";

const getId =(p) => p._id ?? p.id;

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: { items: [] },

  reducers: {
    addToWishlist: (state, action) => {
      const id = getId(action.payload);
      if (state.items.some((i) => getId(i) === id)) return;
      state.items.push(action.payload);
    },
    removeFromWishlist: (state, action) => {
      const id = action.payload;
      state.items = state.items.filter((i) => getId(i) !== id);
    },
    clearWishlist: (state) => {
      state.items = [];
    },
  },
});

export const { addToWishlist, removeFromWishlist, clearWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;