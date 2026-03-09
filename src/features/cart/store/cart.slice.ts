
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { CartProduct, CartResponse } from "../types/cart.type"

export interface CartState {
  numOfCartItems: number,
  cartId: string | null,
  products: CartProduct[]
  totalCartPrice: number,
  isLoading: boolean,
  error: string | null;
}
export const initialState: CartState = {
  numOfCartItems: 0,
  cartId: null,
  products: [],
  totalCartPrice: 0,
  isLoading: false,
  error: null,

};
const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    setCartInfo(state, action: PayloadAction<CartResponse>) {
      // Calculate total quantity (sum of all counts) instead of unique items
      state.numOfCartItems = action.payload.data.products.reduce((acc, item) => acc + item.count, 0);
      state.cartId = action.payload.cartId;
      state.products = action.payload.data.products;
      state.totalCartPrice = action.payload.data.totalCartPrice;
    },
    resetCart(state) {
      state.numOfCartItems = 0;
      state.cartId = null;
      state.products = [];
      state.totalCartPrice = 0;
    },

  }
});
export const cartReducer = cartSlice.reducer;
export const { setCartInfo, resetCart } = cartSlice.actions