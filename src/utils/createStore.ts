import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";
import { type StateCreator } from "zustand/vanilla";

/**
 * Configuration options for creating a Zustand store with optional persistence and Immer integration.
 */
type ConfigType = {
  /**
   * The name used for the persisted storage key.
   * @default "zustand-store"
   */
  name?: string;
  /**
   * The storage mechnism to use for persistence.
   * If not provided, localStorage wil lbe used by default.
   * @default localStorage
   * @examples sessionStorage
   */
  storage?: Storage;
  /**
   * Whether to skip persistence middleware.
   * When true, the store will not persist its state to storage.
   * @default false
   */
  skipPersist?: boolean;
};

/**
 * Creates a Zustand store with Immer middleware and optional persistence.
 *
 * This factory function wraps Zustand's create function to automatically apply:
 * - Immer middleware for immutable state updates
 * - Optional persistence middleware for storing state in browser storage (persisted by default)
 *
 * @template T - The type of the store state
 * @param storeCreator - A Zustand state creator function compatible with Immer middleware
 * @param config - Optional configuration for store name, storage, and persistence
 * @returns A Zustand store hook with Immer and optional persistence applied
 *
 * @example
 * // Create a simple persisted store
 * const useCountStore = createStore((set) => ({
 *  count: 0,
 *  increment: () => set((state) => {state.count += 1;})
 * }), {name: 'count-store'})
 */
const createStore = <T>(
  storeCreator: StateCreator<T, [["zustand/immer", never]], []>,
  config?: ConfigType,
) => {
  const { name, storage, skipPersist = false } = config || {};

  const immerStore = immer(storeCreator);

  if (skipPersist) {
    return create<T>()(immerStore);
  }

  return create<T>()(
    persist(immerStore, {
      name: name || "zustand-store",
      storage: createJSONStorage(() => storage || localStorage),
    }),
  );
};

export { createStore };
