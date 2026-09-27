import { useState, useEffect, useCallback } from 'react';
import { getBoardById } from '../api/boardApi';

export function useBoard(boardId) {
  const [board, setBoard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchBoard = useCallback(async () => {
    if (!boardId) return;

    try {
      setLoading(true);
      setError('');
      const data = await getBoardById(boardId);
      setBoard(data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load board');
    } finally {
      setLoading(false);
    }
  }, [boardId]);

  useEffect(() => {
    fetchBoard();
  }, [fetchBoard]);

  return { board, loading, error, refetchBoard: fetchBoard };
}
