import { configureStore } from "@reduxjs/toolkit";
import ProductSlice from "../pages/Products/ProductSlice";
export const store = configureStore({
  reducer: { products: ProductSlice },
});
