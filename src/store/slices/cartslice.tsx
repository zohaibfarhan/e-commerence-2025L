// store/slices/cartslice.ts
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface CartItem {
  title: string;
  price: number;
  quantity: number;
}

interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // ✅ Adds item only if it's not already in the cart
    // ✅ If it exists, increase its quantity
    addToCart: (state, action: PayloadAction<{ title: string; price: number }>) => {
      const existingItem = state.items.find(item => item.title === action.payload.title);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }
    },

    // ✅ Removes item completely by title
    removeItem: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(item => item.title !== action.payload);
    },

    // ✅ Increases quantity of a specific item
    increaseQuantity: (state, action: PayloadAction<string>) => {
      const item = state.items.find(i => i.title === action.payload);
      if (item) item.quantity += 1;
    },

    // ✅ Decreases quantity, but not below 1
    decreaseQuantity: (state, action: PayloadAction<string>) => {
      const item = state.items.find(i => i.title === action.payload);
      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }
    },

    // ✅ Empties the entire cart
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const {
  addToCart,
  removeItem,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
