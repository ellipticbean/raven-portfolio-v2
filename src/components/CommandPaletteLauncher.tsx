"use client";

import { useEffect, useState } from "react";
import CommandPalette from "./CommandPalette";

export default function CommandPaletteLauncher() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        setOpen((current) => !current);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search the site (Ctrl+K)"
        title="Search the site (Ctrl+K)"
        className="menu-button"
      >
        <span aria-hidden="true">⌕</span> find
      </button>

      {open && (
        <CommandPalette
          open={open}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}