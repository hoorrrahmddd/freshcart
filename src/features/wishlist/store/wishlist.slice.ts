// features/wishlist/store/wishlist.slice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { WishlistItem } from "../types/wishlist.type";

export interface WishlistState {
  products: WishlistItem[];
  numberOfWishlistItems: number;
}

const initialState: WishlistState = {
  products: [],
  numberOfWishlistItems: 0,
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    setWishlist(state, action: PayloadAction<WishlistItem[]>) {
      state.products = action.payload;
      state.numberOfWishlistItems = action.payload.length;
    },
    addProductToWishlist(state, action: PayloadAction<WishlistItem>) {
      state.products.push(action.payload);
      state.numberOfWishlistItems = state.products.length;
    },
    removeProductFromWishlist(state, action: PayloadAction<string>) {
      state.products = state.products.filter(p => p._id !== action.payload);
      state.numberOfWishlistItems = state.products.length;
    },
  },
});

export const { setWishlist, addProductToWishlist, removeProductFromWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;