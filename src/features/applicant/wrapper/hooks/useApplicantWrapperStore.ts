import { createStore } from "@/utils/createStore";

/**
 * Represents the state shape of the Applicant Wrapper store.
 */
type State = {
  /** Controls the visibility of the summary dialog. */
  summaryDialogOpen: boolean;
};

/**
 * Represents the actions available to mutate the Applicant Wrapper store state.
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
 * The combined state and actions for the Applicant Wrapper store for simplicity.
 */
type Store = State & Actions;

/**
 * A persisted Zustand store for managing Applicant Wrapper UI state.
 *
 * Tracks dialog visibility for the applicant wrapper component. State is
 * persisted to localStorage under the key "applicant-wrapper-store".
 *
 * @example
 * const { summaryDialogOpen, updateSummaryDialogOpen } = useApplicantWrapperStore();
 *
 * // Open the summary dialog
 * updateSummaryDialogOpen(true);
 */
const useApplicantWrapperStore = createStore<Store>(
  (set) => ({
    summaryDialogOpen: false,
    updateSummaryDialogOpen: (is) =>
      set((state) => {
        state.summaryDialogOpen = is;
      }),
  }),
  {
    name: "applicant-wrapper-store",
  },
);

// useApplicantWrapperStore is provided as a named alias for clarity when
// importing alongside stores from other domains
export { useApplicantWrapperStore };
