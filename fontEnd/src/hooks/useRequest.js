import { useCallback, useEffect, useRef, useState } from 'react';

// 请求状态机：loading | success | empty | error | forbidden | notFound
export default function useRequest (request, options = {}) {
  const {
    deps = [],
    emptyWhen = data => Array.isArray(data) && data.length === 0,
    skip = false,
    initialData = null
  } = options;

  const [data, setData] = useState(initialData);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(!skip);
  const [refreshing, setRefreshing] = useState(false);
  const [tick, setTick] = useState(0);

  const requestIdRef = useRef(0);
  const mountedRef = useRef(true);
  const hasDataRef = useRef(initialData !== null);
  const requestRef = useRef(request);
  requestRef.current = request;

  useEffect(() => {
    mountedRef.current = true;
    return () => { mountedRef.current = false; };
  }, []);

  useEffect(() => {
    if (skip) {
      setLoading(false);
      return undefined;
    }
    const id = ++requestIdRef.current;
    if (hasDataRef.current) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setError(null);

    Promise.resolve()
      .then(() => requestRef.current())
      .then(result => {
        if (!mountedRef.current || id !== requestIdRef.current) return;
        setData(result);
        hasDataRef.current = true;
        setError(null);
      })
      .catch(err => {
        if (!mountedRef.current || id !== requestIdRef.current) return;
        setError(err);
      })
      .finally(() => {
        if (!mountedRef.current || id !== requestIdRef.current) return;
        setLoading(false);
        setRefreshing(false);
      });

    return () => { requestIdRef.current += 1; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, tick, skip]);

  const refresh = useCallback(() => setTick(v => v + 1), []);

  let status = 'success';
  if (loading && !hasDataRef.current) status = 'loading';
  else if (error) {
    if (error.isForbidden) status = 'forbidden';
    else if (error.isNotFound) status = 'notFound';
    else status = 'error';
  } else if (emptyWhen(data)) status = 'empty';

  return { data, error, status, loading, refreshing, refresh };
}
