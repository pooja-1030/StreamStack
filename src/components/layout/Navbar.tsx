"use client";

import Link from "next/link";
import { useState } from "react";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Sidebar } from "./Sidebar";

export function Navbar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 z-50 w-full border-b border-ss-border/50 bg-ss-bg/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
          {/* Left: Hamburger + Logo */}
          <div className="flex items-center gap-4">
            {/* Mobile hamburger */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              <MenuIcon />
            </Button>

            {/* Logo */}
            <Link href="/" className="flex items-center gap-1 text-xl font-bold tracking-tight">
              <span className="text-ss-primary">Stream</span>
              <span className="text-ss-accent">Stack</span>
            </Link>

            {/* Desktop nav links */}
            <div className="hidden items-center gap-6 pl-8 md:flex">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-ss-text-muted transition-colors hover:text-ss-text"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Right: Search + Notifications + Profile */}
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" aria-label="Search">
              <SearchIcon />
            </Button>

            <Button variant="ghost" size="icon" aria-label="Notifications" className="relative">
              <BellIcon />
              {/* Unread dot — controlled by NotificationProvider later */}
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-ss-error" />
            </Button>

            <Avatar fallback="U" size="sm" className="ml-1 cursor-pointer" />
          </div>
        </div>
      </nav>

      {/* Mobile sidebar */}
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Spacer so content doesn't hide behind fixed navbar */}
      <div className="h-16" />
    </>
  );
}

// ─── Inline SVG Icons (avoids an icon library dependency) ───

function MenuIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  );
}
