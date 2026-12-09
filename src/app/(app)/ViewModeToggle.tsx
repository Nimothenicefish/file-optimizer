"use client";

import { useSyncExternalStore } from "react";
import { Monitor, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { currentViewMode, toggleViewMode, type ViewMode } from "@/lib/viewMode";

// Le choix ne change qu'au rechargement : rien à écouter.
const subscribe = () => () => {};

// Bouton de l'en-tête. Seulement sur écran tactile (pointer-coarse) : c'est
// là que la vue ordinateur a un sens.
export function ViewModeToggle() {
  const mode = useSyncExternalStore<ViewMode>(subscribe, currentViewMode, () => "mobile");
  const label = mode === "desktop" ? "Vue mobile" : "Vue ordinateur";
  const Icon = mode === "desktop" ? Smartphone : Monitor;
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="hidden pointer-coarse:inline-flex"
          onClick={toggleViewMode}
          aria-label={label}
        >
          <Icon />
        </Button>
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}
