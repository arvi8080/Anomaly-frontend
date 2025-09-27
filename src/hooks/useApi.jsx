import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

/**
 * useApi - A custom hook to fetch and manage API calls
 * @param {string} url - API endpoint
 * @param {object} options - Optional Axios config
 * @param {boolean} autoFetch - If true, fetches immediately on mount
 */
const useApi = (url, options = {}, autoFetch = true) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(autoFetch);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async (customUrl = url, customOptions = options) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios({ url: customUrl, ...customOptions });
      setData(response.data);
      return response.data;
    } catch (err) {
      setError(err);
      return null;
    } finally {
      setLoading(false);
    }
  }, [url, options]);

  useEffect(() => {
    if (autoFetch) {
      fetchData();
    }
  }, [fetchData, autoFetch]);

  return { data, loading, error, fetchData };
};

export default useApi;
