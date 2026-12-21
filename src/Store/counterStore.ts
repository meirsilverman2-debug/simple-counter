import { create } from "zustand";
import type { CounterState } from "../Types/counter";

export const useCounterStore = create<CounterState>((set) => ({
  count: 0,

  increase: () =>
    set((state) => ({
      count: state.count + 1,
    })),

  decrease: () =>
    set((state) => ({
      count: state.count - 1,
    })),

  reset: () =>
    set(() => ({
      count: 0,
    })),

  increaseBy: (num) =>
    set((state) => ({
      count: state.count + num,
    })),

  decreaseBy: (num) =>
    set((state) => ({
      count: state.count - num,
    })),
}));
