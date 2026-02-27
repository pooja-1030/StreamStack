"use client";

import { useState } from "react";
import Image from "next/image";
import { useProfile } from "@/providers/ProfileProvider";
import { Button } from "@/components/ui/Button";
import type { Profile } from "@/types/profile";
import { DEFAULT_AVATARS } from "@/types/profile";
import { cn } from "@/lib/utils";

interface ProfileEditorProps {
  profile: Profile | null; // null = create new
  onDone: () => void;
}

export function ProfileEditor({ profile, onDone }: ProfileEditorProps) {
  const { refreshProfiles } = useProfile();
  const isEditing = !!profile;

  const [name, setName] = useState(profile?.name ?? "");
  const [avatarUrl, setAvatarUrl] = useState(profile?.avatarUrl ?? DEFAULT_AVATARS[0]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSave = async () => {
    setError("");
    setLoading(true);
    try {
      const method = isEditing ? "PUT" : "POST";
      const body = isEditing
        ? { profileId: profile.profileId, name, avatarUrl }
        : { name, avatarUrl, isKids: false };

      const res = await fetch("/api/profile", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      await refreshProfiles();
      onDone();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!profile || !confirm("Delete this profile?")) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/profile?profileId=${profile.profileId}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error);
      }
      await refreshProfiles();
      onDone();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4">
      <h1 className="mb-8 text-3xl font-bold">
        {isEditing ? "Edit Profile" : "Add Profile"}
      </h1>

      {error && (
        <div className="mb-4 w-full max-w-sm rounded-lg bg-ss-error/10 px-4 py-3 text-sm text-ss-error">
          {error}
        </div>
      )}

      <div className="w-full max-w-sm space-y-6">
        {/* Name input */}
        <div>
          <label htmlFor="profile-name" className="mb-1 block text-sm font-medium">
            Profile Name
          </label>
          <input
            id="profile-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={30}
            className="w-full rounded-lg border border-ss-border bg-ss-bg px-4 py-2.5 text-sm text-ss-text placeholder:text-ss-text-muted focus:border-ss-primary focus:outline-none"
            placeholder="Enter name"
          />
        </div>

        {/* Avatar picker */}
        <div>
          <label className="mb-2 block text-sm font-medium">Choose Avatar</label>
          <div className="grid grid-cols-4 gap-3">
            {DEFAULT_AVATARS.map((url) => (
              <button
                key={url}
                onClick={() => setAvatarUrl(url)}
                className={cn(
                  "relative h-16 w-16 overflow-hidden rounded-lg border-2 transition-all",
                  avatarUrl === url
                    ? "border-ss-primary scale-110"
                    : "border-transparent hover:border-ss-border",
                )}
              >
                <Image src={url} alt="Avatar option" fill className="object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <Button onClick={handleSave} disabled={loading || !name.trim()} className="flex-1">
            {loading ? "Saving..." : "Save"}
          </Button>
          <Button variant="secondary" onClick={onDone}>
            Cancel
          </Button>
          {isEditing && (
            <Button variant="danger" onClick={handleDelete} disabled={loading}>
              Delete
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
