"use client";

import { useState } from "react";
import Image from "next/image";
import { useProfile } from "@/providers/ProfileProvider";
import { Button } from "@/components/ui/Button";
import { ProfileEditor } from "./ProfileEditor";
import type { Profile } from "@/types/profile";
import { cn } from "@/lib/utils";

export function ProfileSelector() {
  const { profiles, setActiveProfile } = useProfile();
  const [showEditor, setShowEditor] = useState(false);
  const [editingProfile, setEditingProfile] = useState<Profile | null>(null);

  const canAddMore = profiles.length < 5;

  if (showEditor) {
    return (
      <ProfileEditor
        profile={editingProfile}
        onDone={() => {
          setShowEditor(false);
          setEditingProfile(null);
        }}
      />
    );
  }

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4">
      <h1 className="mb-8 text-3xl font-bold">Who&apos;s watching?</h1>

      <div className="flex flex-wrap justify-center gap-6">
        {profiles.map((profile) => (
          <ProfileCard
            key={profile.profileId}
            profile={profile}
            onClick={() => setActiveProfile(profile)}
            onEdit={() => {
              setEditingProfile(profile);
              setShowEditor(true);
            }}
          />
        ))}

        {/* Add Profile button */}
        {canAddMore && (
          <button
            onClick={() => setShowEditor(true)}
            className="flex h-[140px] w-[120px] flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-ss-border transition-colors hover:border-ss-primary"
          >
            <PlusIcon />
            <span className="text-xs text-ss-text-muted">Add Profile</span>
          </button>
        )}
      </div>
    </div>
  );
}

function ProfileCard({
  profile,
  onClick,
  onEdit,
}: {
  profile: Profile;
  onClick: () => void;
  onEdit: () => void;
}) {
  return (
    <div className="group flex flex-col items-center gap-2">
      <button
        onClick={onClick}
        className="relative h-[120px] w-[120px] overflow-hidden rounded-lg border-2 border-transparent transition-all hover:border-ss-primary"
      >
        <Image
          src={profile.avatarUrl || "/avatars/avatar-1.svg"}
          alt={profile.name}
          fill
          className="object-cover"
        />
      </button>
      <span className="text-sm text-ss-text-muted group-hover:text-ss-text">
        {profile.name}
      </span>
      <button
        onClick={onEdit}
        className="text-xs text-ss-text-muted opacity-0 transition-opacity hover:text-ss-primary group-hover:opacity-100"
      >
        Edit
      </button>
    </div>
  );
}

function PlusIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="text-ss-text-muted">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}
