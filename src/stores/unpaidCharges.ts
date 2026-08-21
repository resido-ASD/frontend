import { create } from 'zustand'

export const useUnpaidChargesStore = create<{ count: number; setCount: (n: number) => void }>((set) => ({
  count: 0,
  setCount: (n) => set({ count: n }),
}))
