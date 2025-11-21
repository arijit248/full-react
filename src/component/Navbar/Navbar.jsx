import { Link } from "react-router-dom";
const Navbar = () => {
  return (
    <>
      <ul
        style={{
          display: "flex",
          justifyContent: "flex-start",
          gap: "20px",
          width: "95%",
          listStyle: "none",
        }}
      >
        <li>
          <Link to="/">Home</Link>
        </li>{" "}
        |{" "}
        <li>
          <Link to="/products">Products</Link>
        </li>
      </ul>
    </>
  );
};

export default Navbar;
