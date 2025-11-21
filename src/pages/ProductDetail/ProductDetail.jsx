import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useProductContext } from "../../contexts/productContext";
const ProductDetail = () => {
  const params = useParams();
  const [id, setId] = useState();
  const { products, count, error, loading } = useProductContext();

  useEffect(() => {
    setId(params?.id);
  }, [params?.id]);

  return (
    <>
      <h1>ProductDetail</h1>
      {products
        ?.filter((ele) => ele?.id == id)
        .map((item) => {
          return (
            <div key={item?.id}>
              <h1>{item?.title}</h1>
            </div>
          );
        })}
    </>
  );
};

export default ProductDetail;
