"use client";

import { createContext, useContext, useState } from "react";
import ManageDialog from "@/components/booking/ManageDialog";

interface ManageDialogContextValue {
  open: boolean;
  openManageDialog: () => void;
  closeManageDialog: () => void;
}

const ManageDialogContext = createContext<ManageDialogContextValue | null>(null);

export function ManageDialogProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const openManageDialog = () => setOpen(true);
  const closeManageDialog = () => setOpen(false);

  return (
    <ManageDialogContext.Provider value={{ open, openManageDialog, closeManageDialog }}>
      {children}
      <ManageDialog open={open} onClose={closeManageDialog} />
    </ManageDialogContext.Provider>
  );
}

export function useManageDialog() {
  const ctx = useContext(ManageDialogContext);
  if (!ctx) throw new Error("useManageDialog must be used inside <ManageDialogProvider>");
  return ctx;
}
