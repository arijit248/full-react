import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ErrorBoundary from "./ErrorBoundary";
import { ProductProvider } from "./contexts/productContext";
import Navbar from "./component/Navbar/Navbar";
const Homepage = lazy(() => import("./pages/Homepage/Homepage"));
const Products = lazy(() => import("./pages/Products/Products"));
const ProductDetail = lazy(() => import("./pages/ProductDetail/ProductDetail"));

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <ProductProvider>
          <ErrorBoundary>
            <Suspense fallback={<p>....loading</p>}>
              <Routes>
                <Route path="/" element={<Homepage />} />
                <Route path="/products" element={<Products />} />
                <Route path="/products/:id" element={<ProductDetail />} />
                <Route path="*" element={<h1>not found</h1>} />
              </Routes>
            </Suspense>
          </ErrorBoundary>
        </ProductProvider>
      </BrowserRouter>
    </>
  );
}

export default App;
