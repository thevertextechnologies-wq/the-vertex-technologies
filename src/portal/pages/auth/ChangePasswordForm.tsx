"use client";

import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, Circle, Eye, EyeOff } from "lucide-react";
import { Button } from "@portal/components/ui/primitives";

const field =
  "border border-navy-700/25 bg-silk shadow-[inset_0_1px_2px_rgba(26,31,41,0.06)] w-full rounded-2xl px-4 py-3 pr-12 text-sm outline-none transition placeholder:text-white/60 focus:border-gold-500 focus:shadow-[0_0_0_4px_rgba(241,169,52,0.15)]";

type Me = { mustChangePassword?: boolean; role?: string };

function PasswordInput({
  label,
  value,
  onChange,
  autoComplete,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete: string;
  placeholder: string;
}) {
  const [show, setShow] = useState(false);
  return (
    <label className="block text-xs font-medium text-white/70">
      {label}
      <div className="relative mt-1.5">
        <input
          className={field}
          type={show ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          maxLength={128}
          required
        />
        <button
          type="button"
          onClick={() => setShow((v) => !v)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-white/65 transition hover:text-gold-700"
          aria-label={show ? "Hide password" : "Show password"}
          aria-pressed={show}
        >
          {show ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </label>
  );
}

/** Signed-in password change. Required on first sign-in when an admin set the password. */
export function ChangePasswordForm() {
  const [me, setMe] = useState<Me | null>(null);
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    fetch("/api/v1/auth/me", { cache: "no-store" })
      .then(async (r) => {
        if (r.status === 401) {
          window.location.replace("/login?next=/change-password");
          return;
        }
        setMe(r.ok ? await r.json() : {});
      })
      .catch(() => setMe({}));
  }, []);

  const checks = [
    { label: "At least 12 characters", valid: next.length >= 12 },
    { label: "One lowercase letter", valid: /[a-z]/.test(next) },
    { label: "One uppercase letter", valid: /[A-Z]/.test(next) },
    { label: "One number", valid: /[0-9]/.test(next) },
    { label: "One special character", valid: /[^A-Za-z0-9]/.test(next) },
  ];

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (!current) return setError("Enter your current password.");
    if (!checks.every((c) => c.valid)) return setError("The new password does not meet all the requirements.");
    if (next !== confirm) return setError("The new passwords do not match.");

    setBusy(true);
    try {
      const response = await fetch("/api/v1/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword: current, newPassword: next }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        const details = data.details ? Object.values(data.details).flat().filter(Boolean).join(", ") : "";
        throw new Error(details || data.error || "Unable to change your password.");
      }
      setDone(true);
      setCurrent("");
      setNext("");
      setConfirm("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <div className="mt-8 space-y-5">
        <div className="flex gap-3 rounded-xl bg-emerald-400/10 px-4 py-4 text-sm text-emerald-300">
          <CheckCircle2 size={20} className="shrink-0" />
          <div>
            <p className="font-semibold">Password changed</p>
            <p className="mt-1 text-emerald-300/80">You are still signed in here. Other devices have been signed out.</p>
          </div>
        </div>
        <a
          href="/dashboard"
          className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-brand-red px-5 py-3 font-semibold text-silk transition hover:opacity-90"
        >
          Continue to workspace <ArrowRight size={16} />
        </a>
      </div>
    );
  }

  const required = me?.mustChangePassword;

  return (
    <form onSubmit={submit} noValidate className="mt-8 space-y-4">
      {required && (
        <p className="rounded-xl border border-gold-400/40 bg-gold-400/10 px-4 py-3 text-sm text-white/80">
          Your administrator created this password for you. Please choose your own password to continue.
        </p>
      )}

      <PasswordInput
        label={required ? "Password you were given" : "Current password"}
        value={current}
        onChange={(v) => {
          setCurrent(v);
          setError("");
        }}
        autoComplete="current-password"
        placeholder="Enter your current password"
      />

      <PasswordInput
        label="New password"
        value={next}
        onChange={(v) => {
          setNext(v);
          setError("");
        }}
        autoComplete="new-password"
        placeholder="Create a strong password"
      />

      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
        <p className="mb-2 text-xs font-medium text-white/70">Password requirements</p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {checks.map((check) => (
            <div key={check.label} className="flex items-center gap-2 text-xs">
              {check.valid ? <CheckCircle2 size={14} className="text-emerald-400" /> : <Circle size={14} className="text-white/60" />}
              <span className={check.valid ? "text-emerald-300" : "text-white/65"}>{check.label}</span>
            </div>
          ))}
        </div>
      </div>

      <PasswordInput
        label="Confirm new password"
        value={confirm}
        onChange={(v) => {
          setConfirm(v);
          setError("");
        }}
        autoComplete="new-password"
        placeholder="Enter the new password again"
      />

      {error && (
        <p role="alert" className="rounded-xl bg-red-400/10 px-3 py-2 text-sm text-red-300">
          {error}
        </p>
      )}

      <Button variant="gold" className="w-full py-3" disabled={busy}>
        {busy ? "Saving..." : "Change password"}
        <ArrowRight size={16} />
      </Button>

      <div className="border-t border-white/10 pt-5 text-center text-sm">
        {required ? (
          <button
            type="button"
            className="font-semibold text-gold-700 hover:underline"
            onClick={async () => {
              await fetch("/api/v1/auth/logout", { method: "POST" }).catch(() => undefined);
              window.location.replace("/login");
            }}
          >
            Sign out
          </button>
        ) : (
          <a href="/dashboard" className="font-semibold text-gold-700 hover:underline">
            Back to workspace
          </a>
        )}
      </div>
    </form>
  );
}
