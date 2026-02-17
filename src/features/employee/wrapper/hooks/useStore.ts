import { createStore } from "@/utils/createStore";

/**
 * Represents the state shape of the Employee Wrapper store.
 */
type State = {
  /** Controls the visibility of the summary dialog. */
  summaryDialogOpen: boolean;
};

/**
 * Represents the actions available to mutate the Employee Wrapper store state.
 */
type Actions = {
  /**
   * Updates the visibility state of the summary dialog.
   * @param is
   * @returns
   */
  updateSummaryDialogOpen: (is: State["summaryDialogOpen"]) => void;
};

/**
 * The combined state and actions for the Employee Wrapper store for simplicity.
 */
type Store = State & Actions;

/**
 * A persisted Zustand store for managing Employee Wrapper UI state.
 *
 * Tracks dialog visibility for the employee wrapper component. State is
 * persisted to localStorage under the key "employee-wrapper-store".
 *
 * @example
 * const { summaryDialogOpen, updateSummaryDialogOpen } = useEmployeeWrapperStore();
 *
 * // Open the summary dialog
 * updateSummaryDialogOpen(true);
 */
const useStore = createStore<Store>(
  (set) => ({
    summaryDialogOpen: false,
    updateSummaryDialogOpen: (is) =>
      set((state) => {
        state.summaryDialogOpen = is;
      }),
  }),
  {
    name: "employee-wrapper-store",
  },
);

// useEmployeeWrapperStore is provided as a named alias for clarity when
// importing alongside stores from other domains
export { useStore, useStore as useEmployeeWrapperStore };
