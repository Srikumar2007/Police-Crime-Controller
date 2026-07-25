import { useCallback, useEffect, useRef, useState } from "react";

/**
 * useCrimeData
 *
 * Generic hook that wraps any of the fetcher functions in services/api.js
 * and exposes { data, loading, error, refetch }. Nothing here fabricates
 * values — until the fetcher resolves, `data` stays null and the caller
 * is expected to render a <Loader /> or an error state instead of a chart.
 *
 * @param {Function} fetcher   one of the functions exported from services/api.js
 * @param {Object}   params    query params forwarded to the fetcher (e.g. filters)
 * @param {Object}   options   { skip: boolean } — set true to hold off fetching
 */
export default function useCrimeData(fetcher, params = {}, options = {}) {
  const { skip = false } = options;
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(!skip);
  const [error, setError] = useState(null);

  // Avoids re-triggering effects every render when the caller passes a
  // fresh object literal for `params`.
  const paramsKey = JSON.stringify(params);
  const fetcherRef = useRef(fetcher);
  fetcherRef.current = fetcher;

  const load = useCallback(async () => {
    if (skip) return;
    setLoading(true);
    setError(null);
    try {
      const result = await fetcherRef.current(JSON.parse(paramsKey));
      setData(result);
    } catch (err) {
      setError(err.message || "Something went wrong while loading crime data.");
      setData(null);
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paramsKey, skip]);

  useEffect(() => {
    load();
  }, [load]);

  return { data, loading, error, refetch: load };
}
