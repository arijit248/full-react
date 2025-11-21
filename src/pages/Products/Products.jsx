import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getData, addData } from "./ProductSlice";
import useApi from "../../hooks/useApi";
import usePaginate from "../../hooks/usePaginate";

const Products = () => {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.products);
  const count = useSelector((state) => state.products.count);

  const { data, error, loading } = useApi(
    "https://dummyjson.com/products?limit=200"
  );
  const { skip, limit, pageNums, setActivePage, activePage } = usePaginate(
    count,
    12
  );

  useEffect(() => {
    if (!loading) {
      dispatch(getData());
    }
    if (!loading && data) {
      dispatch(addData(data));
    }
  }, [loading, data]);

  return (
    <>
      <h1>Products</h1>
      <div style={{ display: "flex" }}>
        <div style={{ width: "29%" }}>
          <h1>hello</h1>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "10px",
            justifyContent: "center",
            alignItems: "center",
            width: "70%",
          }}
        >
          {products?.slice(skip, limit).map((ele) => {
            return (
              <div
                id={ele?.id}
                style={{
                  width: "300px",
                  height: "430px",
                  borderRadius: "10%",
                  gap: "10px",
                  flex: "20%",
                  boxShadow: "1px 2px 1px 2px silver",
                  boxSizing: "border-box",
                  padding: "10px",
                  cursor: "pointer",
                }}
                onClick={() => navigateToDetail(ele?.id)}
              >
                <img
                  src={ele.thumbnail}
                  alt={ele?.title}
                  width="350px"
                  height="350px"
                />
                <div
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  <h1
                    style={{
                      fontSize: "16px",
                      padding: "0px",
                      // flex: "80%",
                    }}
                  >
                    {ele?.title}
                  </h1>
                  <h1
                    style={{
                      fontSize: "16px",
                      padding: "0px",
                    }}
                  >
                    {ele.price}
                  </h1>
                </div>
              </div>
            );
          })}
          <div
            style={{
              textAlign: "center",
              padding: "10px",
              display: "flex",
              justifyContent: "center",
              gap: "5px",
            }}
          >
            {pageNums.map((ele) => {
              return (
                <button
                  onClick={() => setActivePage(ele)}
                  style={{
                    backgroundColor: ele === activePage ? "black" : "white",
                    color: ele !== activePage ? "black" : "white",
                  }}
                >
                  {ele + 1}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default Products;
