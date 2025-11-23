import { useState, useEffect } from 'react';
import { checkinService } from '../services/modules/checkinService';
import { useCheckInStore, CheckInEntry } from '../store/checkinStore';
import { useUIStore } from '../store/uiStore';

export const useCheckIns = () => {
  const { items, setItems, addItem, updateItem, removeItem } = useCheckInStore();
  const { setLoading, setError } = useUIStore();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchCheckIns = async () => {
    setIsRefreshing(true);
    setLoading(true);
    try {
      const data = await checkinService.list();
      setItems(data);
    } catch (error) {
      setError('Não foi possível carregar seus check-ins.');
    } finally {
      setIsRefreshing(false);
      setLoading(false);
    }
  };

  const createCheckIn = async (payload: Omit<CheckInEntry, 'id' | 'date'>) => {
    setLoading(true);
    try {
      const created = await checkinService.create(payload);
      addItem(created);
      return created;
    } catch (error: any) {
      const errorMessage = error?.message || 'Não foi possível criar o check-in. Tente novamente.';
      setError(errorMessage);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const editCheckIn = async (payload: CheckInEntry) => {
    setLoading(true);
    try {
      const { id, ...rest } = payload;
      const updated = await checkinService.update({ id, ...rest });
      updateItem(updated);
      return updated;
    } finally {
      setLoading(false);
    }
  };

  const deleteCheckIn = async (id: string) => {
    setLoading(true);
    try {
      await checkinService.remove(id);
      removeItem(id);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!items.length) {
      fetchCheckIns();
    }
  }, []);

  return {
    checkIns: items,
    fetchCheckIns,
    createCheckIn,
    editCheckIn,
    deleteCheckIn,
    isRefreshing,
  };
};
