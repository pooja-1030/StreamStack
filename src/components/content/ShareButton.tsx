"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { SITE_URL } from "@/lib/constants";

interface ShareButtonProps {
  contentId: string;
  title: string;
}

export function ShareButton({ contentId, title }: ShareButtonProps) {
  const [showMenu, setShowMenu] = useState(false);

  const url = `${SITE_URL}/content/${contentId}`;
  const text = `Check out "${title}" on StreamStack!`;

  const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(`${text} ${url}`)}`;
  const telegramUrl = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;

  return (
    <div className="relative">
      <Button variant="ghost" size="icon" onClick={() => setShowMenu(!showMenu)} aria-label="Share">
        <ShareIcon />
      </Button>

      {showMenu && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setShowMenu(false)} />
          <div className="absolute right-0 top-full z-50 mt-2 w-48 rounded-lg border border-ss-border bg-ss-surface p-2 shadow-lg">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-ss-text-muted hover:bg-ss-card hover:text-ss-text"
              onClick={() => setShowMenu(false)}
            >
              <span className="text-green-500">W</span> WhatsApp
            </a>
            <a
              href={telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-ss-text-muted hover:bg-ss-card hover:text-ss-text"
              onClick={() => setShowMenu(false)}
            >
              <span className="text-blue-400">T</span> Telegram
            </a>
            <button
              onClick={() => {
                navigator.clipboard.writeText(url);
                setShowMenu(false);
              }}
              className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-ss-text-muted hover:bg-ss-card hover:text-ss-text"
            >
              <span className="text-ss-accent">L</span> Copy Link
            </button>
          </div>
        </>
      )}
    </div>
  );
}

function ShareIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
    </svg>
  );
}
