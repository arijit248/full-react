import { useState, useMemo } from "react";

const usePaginate = (length, pageSize = 10) => {
  const [activePage, setActivePage] = useState(0);
  const pageNums = useMemo(() => {
    return Array.from({ length: Math.ceil(length / pageSize) }, (_, i) => i);
  }, [length, pageSize]);
  let skip = activePage * pageSize;
  let limit = skip + pageSize;
  return { activePage, setActivePage, skip, limit, pageNums };
};

export default usePaginate;
