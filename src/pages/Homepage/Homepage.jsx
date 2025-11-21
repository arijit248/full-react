import { lazy, Suspense } from "react";
import { useNavigate } from "react-router-dom";
// import Header from "../../component/Header/Header";
import { useProductContext } from "../../contexts/productContext";
const Header = lazy(() => import("../../component/Header/Header"));
import usePaginate from "../../hooks/usePaginate";
const Homepage = () => {
  //   const error = new Error("error occured");
  //   throw error;
  const { products, count, error, loading } = useProductContext();
  const { skip, limit, pageNums, setActivePage, activePage } = usePaginate(
    count,
    12
  );
  const navigate = useNavigate();
  const navigateToDetail = (ele) => {
    navigate(`/products/${ele}`);
  };
  return (
    <>
      <Suspense fallback={<h1>loadin again....</h1>}>
        <Header value={"Homepage"} />
      </Suspense>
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

export default Homepage;
