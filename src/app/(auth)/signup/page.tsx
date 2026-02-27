"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/providers/AuthProvider";
import { Button } from "@/components/ui/Button";

export default function SignupPage() {
  const { signup } = useAuth();
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await signup(email, password, name);
      router.push(`/verify?email=${encodeURIComponent(email)}`);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-xl border border-ss-border bg-ss-surface p-8">
      <h1 className="text-2xl font-bold">Create Account</h1>
      <p className="mt-1 text-sm text-ss-text-muted">
        Join{" "}
        <span className="text-ss-primary">Stream</span>
        <span className="text-ss-accent">Stack</span>{" "}
        and start streaming
      </p>

      {error && (
        <div className="mt-4 rounded-lg bg-ss-error/10 px-4 py-3 text-sm text-ss-error">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label htmlFor="name" className="mb-1 block text-sm font-medium">
            Full Name
          </label>
          <input
            id="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-lg border border-ss-border bg-ss-bg px-4 py-2.5 text-sm text-ss-text placeholder:text-ss-text-muted focus:border-ss-primary focus:outline-none"
            placeholder="John Doe"
          />
        </div>

        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-ss-border bg-ss-bg px-4 py-2.5 text-sm text-ss-text placeholder:text-ss-text-muted focus:border-ss-primary focus:outline-none"
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label htmlFor="password" className="mb-1 block text-sm font-medium">
            Password
          </label>
          <input
            id="password"
            type="password"
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-lg border border-ss-border bg-ss-bg px-4 py-2.5 text-sm text-ss-text placeholder:text-ss-text-muted focus:border-ss-primary focus:outline-none"
            placeholder="Min 8 characters"
          />
        </div>

        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Creating account..." : "Sign Up"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-ss-text-muted">
        Already have an account?{" "}
        <Link href="/login" className="text-ss-primary hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
