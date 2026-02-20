import { createStore } from "@/utils/createStore";

/**
 * Represents the state shape of the Layout store.
 */
type State = {
  /** Controls the visibility of the navigation drawer. */
  drawerOpen: boolean;
};

/**
 * Represents the actions available to mutate the Layout store state.
 */
type Actions = {
  /**
   * Updates the visibility state of the navigation drawer.
   * @param data - The new boolean value for the drawer's open state
   */
  updateDrawerOpen: (data: State["drawerOpen"]) => void;
};

/**
 * The combined state and actions for the Layout store.
 */
type Store = State & Actions;

/**
 * A persisted Zustand store for managing global layout UI state.
 *
 * Tracks the open/closed state of the navigation drawer. State is persisted
 * to localStorage under the key "layout", allowing the drawer preference to
 * persist across browser sessions.
 *
 * @example
 * const { drawerOpen, updateDrawerOpen } = useStore();
 *
 * // Toggle the drawer
 * updateDrawerOpen(!drawerOpen);
 *
 * // Close the drawer
 * updateDrawerOpen(false);
 */
const useStore = createStore<Store>(
  (set) => ({
    drawerOpen: true,
    updateDrawerOpen: (is) =>
      set((state) => {
        state.drawerOpen = is;
      }),
  }),
  {
    name: "layout",
  },
);

export { useStore };
