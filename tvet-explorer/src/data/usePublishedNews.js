import { useState, useEffect } from 'react';
import { newsData as staticNewsData } from './newsData';

/**
 * Provides published TVET news articles.
 * Starts with the bundled static snapshot immediately and refreshes from
 * /api/published-news when served alongside the backend server.
 */
export function usePublishedNews() {
  const [articles, setArticles] = useState(() => staticNewsData || []);

  useEffect(() => {
    let active = true;

    fetch('/api/published-news', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && Array.isArray(data.articles)) {
          setArticles(data.articles);
        }
      })
      .catch(() => {
        // Keep static snapshot when running without the backend API
      });

    return () => {
      active = false;
    };
  }, []);

  return articles;
}

