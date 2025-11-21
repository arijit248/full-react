import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: [],
  count: 0,
  loading: false,
};
const ProductSlice = createSlice({
  name: "Products",
  initialState,
  reducers: {
    getData: (state) => {
      return {
        ...state,
        loading: true,
      };
    },
    addData: (state, action) => {
      return {
        ...state,
        products: action.payload.products,
        count: action.payload.total,
        loading: false,
      };
    },
  },
});

export const { getData, addData } = ProductSlice.actions;
export default ProductSlice.reducer;
