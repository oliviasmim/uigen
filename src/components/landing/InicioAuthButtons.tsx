"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { AuthDialog } from "@/components/auth/AuthDialog";

type AuthMode = "signin" | "signup";

export function InicioAuthButtons() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<AuthMode>("signin");
  // Remounts AuthDialog on every open so its internal mode (toggled via the
  // in-dialog "Sign up"/"Sign in" link) never leaks into the next open.
  const [openCount, setOpenCount] = useState(0);

  const openDialog = (nextMode: AuthMode) => {
    setMode(nextMode);
    setOpenCount((c) => c + 1);
    setOpen(true);
  };

  return (
    <div className="ml-auto flex items-center gap-2">
      <Button variant="outline" onClick={() => openDialog("signin")}>
        Entrar
      </Button>
      <Button onClick={() => openDialog("signup")}>Criar conta</Button>
      <AuthDialog
        key={openCount}
        open={open}
        onOpenChange={setOpen}
        defaultMode={mode}
      />
    </div>
  );
}
