import { useState, useCallback } from 'react';
import type { CounterHistoryItem } from '@/types';
import { generateId } from '@/utils/time';

interface UseHistoryReturn {
  history: CounterHistoryItem[];
  addHistoryItem: (action: 'increment' | 'decrement' | 'reset', previousValue: number, currentValue: number) => void;
  clearHistory: () => void;
  getHistoryByAction: (action: 'increment' | 'decrement' | 'reset') => CounterHistoryItem[];
}

export function useHistory(initialHistory: CounterHistoryItem[] = []): UseHistoryReturn {
  const [history, setHistory] = useState<CounterHistoryItem[]>(initialHistory);

  const addHistoryItem = useCallback((action: 'increment' | 'decrement' | 'reset', previousValue: number, currentValue: number) => {
    const newItem: CounterHistoryItem = {
      id: generateId(),
      action,
      previousValue,
      currentValue,
      timestamp: Date.now(),
    };
    setHistory(prev => [...prev, newItem]);
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  const getHistoryByAction = useCallback((action: 'increment' | 'decrement' | 'reset') => {
    return history.filter(item => item.action === action);
  }, [history]);

  return {
    history,
    addHistoryItem,
    clearHistory,
    getHistoryByAction,
  };
}
