"use client";

import { createContext, useContext, useState, useCallback, useEffect } from "react";
import type { Profile } from "@/types/profile";

interface ProfileContextValue {
  profiles: Profile[];
  activeProfile: Profile | null;
  setActiveProfile: (profile: Profile) => void;
  refreshProfiles: () => Promise<void>;
  loading: boolean;
}

const ProfileContext = createContext<ProfileContextValue | undefined>(undefined);

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [activeProfile, setActiveProfileState] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshProfiles = useCallback(async () => {
    try {
      const res = await fetch("/api/profile");
      if (res.ok) {
        const data = await res.json();
        setProfiles(data.profiles);
      }
    } catch {
      // Silently fail — user might not be logged in
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshProfiles();
  }, [refreshProfiles]);

  // Restore active profile from cookie
  useEffect(() => {
    const saved = document.cookie
      .split("; ")
      .find((c) => c.startsWith("ss-profile="))
      ?.split("=")[1];
    if (saved && profiles.length > 0) {
      const found = profiles.find((p) => p.profileId === saved);
      if (found) setActiveProfileState(found);
    }
  }, [profiles]);

  const setActiveProfile = (profile: Profile) => {
    setActiveProfileState(profile);
    document.cookie = `ss-profile=${profile.profileId}; path=/; max-age=${60 * 60 * 24 * 365}`;
  };

  return (
    <ProfileContext.Provider value={{ profiles, activeProfile, setActiveProfile, refreshProfiles, loading }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error("useProfile must be used within ProfileProvider");
  return ctx;
}
