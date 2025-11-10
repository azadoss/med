import { create } from "zustand";

interface DocumentStore {
  analysisrResults: any;
  setAnalysisResults: (results: any) => void;
}

const useDocumentStore = create<DocumentStore>((set) => ({
  analysisrResults: undefined,
  setAnalysisResults: (results) => set({ analysisrResults: results }),
}));

type ModalState = {
  modals: Record<string, boolean>;
  openModal: (key: string) => void;
  closeModal: (key: string) => void;
  isOpen: (key: string) => boolean;
};

const useModalStore = create<ModalState>((set, get) => ({
  modals: {},
  openModal: (key: string) =>
    set((state) => ({ modals: { ...state.modals, [key]: true } })),
  closeModal: (key: string) =>
    set((state) => ({ modals: { ...state.modals, [key]: false } })),
  isOpen: (key: string) => Boolean(get().modals[key]),
}));

export { useDocumentStore, useModalStore };
