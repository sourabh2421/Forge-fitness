"use client";

import React, { createContext, useContext, useState } from "react";

interface TrialModalContextType {
  isOpen: boolean;
  initialSelection?: string;
  openModal: (selection?: string) => void;
  closeModal: () => void;
}

const TrialModalContext = createContext<TrialModalContextType | undefined>(undefined);

export function TrialModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [initialSelection, setInitialSelection] = useState<string | undefined>(undefined);

  const openModal = (selection?: string) => {
    setInitialSelection(selection);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setInitialSelection(undefined);
  };

  return (
    <TrialModalContext.Provider
      value={{
        isOpen,
        initialSelection,
        openModal,
        closeModal,
      }}
    >
      {children}
    </TrialModalContext.Provider>
  );
}

export function useTrialModal() {
  const context = useContext(TrialModalContext);
  if (!context) {
    throw new Error("useTrialModal must be used within a TrialModalProvider");
  }
  return context;
}
