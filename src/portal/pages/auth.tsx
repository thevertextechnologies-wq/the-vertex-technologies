/** Sign-in, password and invitation screens (opsora-next app/(auth)/*). */
import { brand } from "@portal/config/brand";
import { Logo } from "@portal/components/brand/Logo";
import { LoginForm } from "./auth/LoginForm";
import { ForgotPasswordForm } from "./auth/ForgotPasswordForm";
import { ResetPasswordForm } from "./auth/ResetPasswordForm";
import { ChangePasswordForm } from "./auth/ChangePasswordForm";
import { VerifyEmailClient } from "./auth/VerifyEmailClient";
import { AcceptInvitationClient } from "./auth/AcceptInvitationClient";

export function LoginPage() {
  return (
    <main className="grid min-h-dvh place-items-center p-4">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-[2rem] shadow-[0_40px_90px_-30px_rgba(26,31,41,0.6)] lg:grid-cols-[1.1fr_1fr]">
        <section className="relative hidden flex-col justify-between gap-10 overflow-hidden rounded-l-[2rem] bg-[linear-gradient(160deg,#232a36,#0f131a)] p-10 text-white [--color-white:#fffdf9] lg:flex animate-reveal">
          <Logo light />
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">{brand.tagline}</p>
            <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight">
              {brand.shortName} <span className="text-gradient-gold">Workspace</span>
            </h1>
            <p className="mt-4 max-w-sm text-lg text-white/80">{brand.heroLine}</p>
            <ul className="mt-8 grid grid-cols-2 gap-2 text-sm text-white/80">
              {["Shifts & attendance", "HR & people", "Insights", "Academy", "Connect", "Pulse"].map((m, i) => (
                <li key={m} className="rounded-xl bg-white/10 px-3 py-2 ring-1 ring-white/15 animate-reveal" style={{ animationDelay: `${300 + i * 70}ms` }}>
                  <span className="mr-2 inline-block size-1.5 rounded-full bg-brand-red align-middle" />
                  {m}
                </li>
              ))}
            </ul>
          </div>
          <a href="/" className="text-sm text-gold-300 hover:underline">
            ← Back to thevertextechnologies.com
          </a>
        </section>
        <section className="glass-strong rounded-[2rem] p-8 sm:p-10 lg:rounded-l-none animate-reveal [animation-delay:150ms]">
          <div className="lg:hidden">
            <Logo className="mb-8" />
          </div>
          <h2 className="text-2xl font-bold">Sign in</h2>
          <p className="mt-1 text-sm text-white/70">Welcome back to {brand.product}</p>
          <LoginForm />
        </section>
      </div>
    </main>
  );
}

export function ForgotPasswordPage() {
  return (
    <main className="grid min-h-dvh place-items-center p-4">
      <section className="glass-strong w-full max-w-lg rounded-[2rem] p-8 sm:p-10 animate-reveal">
        <Logo className="mb-8" />
        <h1 className="text-2xl font-bold">Forgot your password?</h1>
        <p className="mt-2 text-sm leading-6 text-white/70">
          Enter the email address associated with your {brand.product} account. We&apos;ll send you a link to reset your password.
        </p>
        <ForgotPasswordForm />
      </section>
    </main>
  );
}

export function ResetPasswordPage() {
  return (
    <main className="grid min-h-dvh place-items-center p-4">
      <section className="glass-strong w-full max-w-lg rounded-[2rem] p-8 sm:p-10 animate-reveal">
        <Logo className="mb-8" />
        <h1 className="text-2xl font-bold">Create a new password</h1>
        <p className="mt-2 text-sm leading-6 text-white/70">Choose a strong password to secure your {brand.product} account.</p>
        <ResetPasswordForm />
      </section>
    </main>
  );
}

export function VerifyEmailPage() {
  return (
    <main className="grid min-h-dvh place-items-center p-4">
      <section className="glass-strong w-full max-w-lg rounded-[2rem] p-8 text-center sm:p-10 animate-reveal">
        <VerifyEmailClient />
      </section>
    </main>
  );
}

export function AcceptInvitationPage() {
  return (
    <main className="grid min-h-dvh place-items-center p-4">
      <section className="glass-strong w-full max-w-lg rounded-[2rem] p-8 sm:p-10 animate-reveal">
        <AcceptInvitationClient />
      </section>
    </main>
  );
}

export function ChangePasswordPage() {
  return (
    <main className="grid min-h-dvh place-items-center p-4">
      <section className="glass-strong w-full max-w-lg rounded-[2rem] p-8 sm:p-10 animate-reveal">
        <Logo className="mb-8" />
        <h1 className="text-2xl font-bold">Change your password</h1>
        <p className="mt-2 text-sm leading-6 text-white/70">Choose a strong password to secure your {brand.product} account.</p>
        <ChangePasswordForm />
      </section>
    </main>
  );
}
