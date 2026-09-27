import { useEffect, useState, useCallback } from 'react';
import { getAllBoards } from '../api/boardApi';

export const useBoards = () => {
  const [boards, setBoards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchBoards = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const data = await getAllBoards();
      setBoards(data);
    } catch (err) {
      setError(
        err.response?.data?.error || 'Failed to fetch boards'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBoards();
  }, [fetchBoards]);

  return {
    boards,
    loading,
    error,
    refetchBoards: fetchBoards
  };
};