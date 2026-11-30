import { useCallback, useEffect, useRef, useState } from 'react';

interface PageResult<T> {
  data: T[];
  meta: { total: number; page: number; limit: number; totalPages: number };
}

/**
 * Drives an infinite-scroll FlatList: initial load, pull-to-refresh, and
 * "load more" accumulation, backed by the same page/limit/meta shape every
 * list endpoint in `src/api` already returns.
 */
export function usePaginatedList<T>(fetcher: (page: number) => Promise<PageResult<T>>, deps: unknown[] = []) {
  const [items, setItems] = useState<T[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetcherRef = useRef(fetcher);
  fetcherRef.current = fetcher;

  const load = useCallback(async (pageToLoad: number, mode: 'initial' | 'refresh' | 'more') => {
    if (mode === 'initial') setLoading(true);
    if (mode === 'refresh') setRefreshing(true);
    if (mode === 'more') setLoadingMore(true);
    setError(null);
    try {
      const res = await fetcherRef.current(pageToLoad);
      setItems(prev => (mode === 'more' ? [...prev, ...res.data] : res.data));
      setPage(res.meta.page);
      setTotalPages(res.meta.totalPages || 1);
    } catch (e: any) {
      setError(e?.message ?? 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
      setRefreshing(false);
      setLoadingMore(false);
    }
  }, []);

  useEffect(() => {
    load(1, 'initial');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  const refresh = useCallback(() => load(1, 'refresh'), [load]);

  const loadMore = useCallback(() => {
    if (!loadingMore && !loading && !refreshing && page < totalPages) load(page + 1, 'more');
  }, [load, loadingMore, loading, refreshing, page, totalPages]);

  return { items, loading, loadingMore, refreshing, error, refresh, loadMore, hasMore: page < totalPages };
}
