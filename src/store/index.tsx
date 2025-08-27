import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './slices/cartslice';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    
  },
});

// Types for use throughout the app
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
