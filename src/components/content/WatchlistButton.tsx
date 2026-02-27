"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";

interface WatchlistButtonProps {
  contentId: string;
}

export function WatchlistButton({ contentId }: WatchlistButtonProps) {
  const [inList, setInList] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Check if content is in watchlist
    fetch("/api/watchlist")
      .then((r) => r.json())
      .then((data) => {
        const found = data.items?.some((i: any) => i.contentId === contentId);
        setInList(!!found);
      })
      .catch(() => {});
  }, [contentId]);

  const toggle = async () => {
    setLoading(true);
    // Optimistic update
    setInList((prev) => !prev);
    try {
      if (inList) {
        await fetch(`/api/watchlist?contentId=${contentId}`, { method: "DELETE" });
      } else {
        await fetch("/api/watchlist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contentId }),
        });
      }
    } catch {
      // Revert on error
      setInList((prev) => !prev);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button variant="secondary" onClick={toggle} disabled={loading}>
      {inList ? (
        <>
          <CheckIcon /> <span className="ml-2">In My List</span>
        </>
      ) : (
        <>
          <PlusIcon /> <span className="ml-2">My List</span>
        </>
      )}
    </Button>
  );
}

function PlusIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
