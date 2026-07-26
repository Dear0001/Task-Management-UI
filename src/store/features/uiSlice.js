import { createSlice } from "@reduxjs/toolkit";

/**
 * Global UI state (sidebar, modals, active tab, toasts...).
 * This is a starter slice — add more slices under src/store/features
 * and register them in src/store/store.js.
 */
const initialState = {
  sidebarOpen: true,
  activeModal: null, // e.g. "createPost" | "editProject" | null
  activeTab: null,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleSidebar(state) {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setSidebarOpen(state, action) {
      state.sidebarOpen = action.payload;
    },
    openModal(state, action) {
      state.activeModal = action.payload;
    },
    closeModal(state) {
      state.activeModal = null;
    },
    setActiveTab(state, action) {
      state.activeTab = action.payload;
    },
  },
});

export const {
  toggleSidebar,
  setSidebarOpen,
  openModal,
  closeModal,
  setActiveTab,
} = uiSlice.actions;

export const selectSidebarOpen = (state) => state.ui.sidebarOpen;
export const selectActiveModal = (state) => state.ui.activeModal;
export const selectActiveTab = (state) => state.ui.activeTab;

export default uiSlice.reducer;
