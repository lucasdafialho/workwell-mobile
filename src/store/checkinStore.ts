import { create } from 'zustand';

export interface CheckInEntry {
  id: string;
  date: string;
  mood: number;
  energyLevel: number;
  notes?: string;
  activitiesCompleted?: string[];
}

interface CheckInState {
  items: CheckInEntry[];
  setItems: (items: CheckInEntry[]) => void;
  addItem: (entry: CheckInEntry) => void;
  updateItem: (entry: CheckInEntry) => void;
  removeItem: (id: string) => void;
}

export const useCheckInStore = create<CheckInState>((set) => ({
  items: [],
  setItems: (items) => set({ items }),
  addItem: (entry) => set((state) => ({ items: [entry, ...state.items] })),
  updateItem: (entry) =>
    set((state) => ({
      items: state.items.map((item) => (item.id === entry.id ? entry : item)),
    })),
  removeItem: (id) =>
    set((state) => ({ items: state.items.filter((item) => item.id !== id) })),
}));
