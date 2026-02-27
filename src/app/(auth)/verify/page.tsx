"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/providers/AuthProvider";
import { Button } from "@/components/ui/Button";

function VerifyForm() {
  const { verify } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const emailParam = searchParams.get("email") ?? "";

  const [email] = useState(emailParam);
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await verify(email, code);
      router.push("/login");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-xl border border-ss-border bg-ss-surface p-8">
      <h1 className="text-2xl font-bold">Verify Email</h1>
      <p className="mt-1 text-sm text-ss-text-muted">
        Enter the 6-digit code sent to <span className="text-ss-text">{email}</span>
      </p>

      {error && (
        <div className="mt-4 rounded-lg bg-ss-error/10 px-4 py-3 text-sm text-ss-error">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label htmlFor="code" className="mb-1 block text-sm font-medium">
            Verification Code
          </label>
          <input
            id="code"
            type="text"
            required
            maxLength={6}
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
            className="w-full rounded-lg border border-ss-border bg-ss-bg px-4 py-2.5 text-center text-2xl tracking-[0.5em] text-ss-text placeholder:text-ss-text-muted focus:border-ss-primary focus:outline-none"
            placeholder="000000"
          />
        </div>

        <Button type="submit" className="w-full" disabled={loading || code.length !== 6}>
          {loading ? "Verifying..." : "Verify"}
        </Button>
      </form>
    </div>
  );
}

export default function VerifyPage() {
  return (
    <Suspense>
      <VerifyForm />
    </Suspense>
  );
}
