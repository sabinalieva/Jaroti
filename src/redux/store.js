import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "@/redux/slices/cartSlice";
import wishlistReducer from "@/redux/slices/wishlistSlice";
import { productsApi as adminProductsApi } from "@/redux/services/admin/products.Api.js";
import { authApi as adminAuthApi } from "./services/admin/authApi";

// ================== PERSIST HELPERS ==================
const STORAGE_KEY = "JAROGI_STATE";

const loadState = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return undefined;
    return JSON.parse(raw);
  } catch (e) {
    return undefined;
  }
};

const saveState = (state) => {
  try {
    const data = {
      cart: state.cart,
      wishlist: state.wishlist,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    // ignore write errors
  }
};

const preloadedState = loadState();

// ================== STORE ==================
export const store = configureStore({
  reducer: {
    cart: cartReducer,
    wishlist: wishlistReducer,
    [adminProductsApi.reducerPath]: adminProductsApi.reducer,
    [adminAuthApi.reducerPath]: adminAuthApi.reducer,
  },
  preloadedState,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(adminProductsApi.middleware,
      adminAuthApi.middleware,
    )

});


store.subscribe(() => {
  saveState(store.getState());
});