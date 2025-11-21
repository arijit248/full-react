import { createContext, useContext } from "react";
import useApi from "../hooks/useApi";
const ProductContext = createContext();

export function ProductProvider({ children }) {
  const { data, error, loading } = useApi(
    "https://dummyjson.com/products?limit=200"
  );
  const obj = useMemo(
    () => ({
      products: data.products,
      count: data.total,
      error,
      loading,
    }),
    [data, error, loading]
  );
  return (
    <ProductContext.Provider value={obj}>{children}</ProductContext.Provider>
  );
}

export const useProductContext = () => useContext(ProductContext);
