import { memo } from "react";

const Header = ({ value }) => {
  return <h1>{value}</h1>;
};

export default memo(Header);
