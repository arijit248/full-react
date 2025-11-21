import { useEffect, useState } from "react";

const useApi = (endpoint) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!endpoint) return;
    const controller = new AbortController();
    const signal = controller.signal;

    const fethcData = async () => {
      try {
        const resp = await fetch(endpoint, { signal });
        const data = await resp.json();
        setData(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err);
        }
      } finally {
        setLoading(false);
      }
    };
    fethcData();

    return () => controller.abort;
  }, [endpoint]);
  return { data, error, loading };
};

export default useApi;
