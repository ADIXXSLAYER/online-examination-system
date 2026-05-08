import { useEffect, useState } from "react";
import { api, getErrorMessage } from "../api/client";

export function useFetch(path, initialValue) {
  const [data, setData] = useState(initialValue);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    api
      .get(path)
      .then((response) => mounted && setData(response.data))
      .catch((err) => mounted && setError(getErrorMessage(err)))
      .finally(() => mounted && setLoading(false));
    return () => {
      mounted = false;
    };
  }, [path]);

  return { data, setData, loading, error };
}
