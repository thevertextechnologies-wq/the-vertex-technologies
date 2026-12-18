
"use client";

import Link from "@portal/shims/next-link";
import { usePathname, useRouter } from "@portal/shims/next-navigation";
import { Building2, LogOut } from "lucide-react";
import { brand } from "@portal/config/brand";
import { navigation } from "@portal/config/navigation";
import { featureForPath } from "@portal/config/features";
import { useFeatureFlags } from "./FeatureFlags";
import { Logo } from "@portal/components/brand/Logo";
import { cn } from "@portal/lib/utils";
import { NavIcon } from "./icons";

type CompanyMembership = {
  membershipId: string;
  companyId: string;
  companyName: string;
  role: string;
  isActive: boolean;
};

export function Sidebar({
  open,
  onNavigate,
}: {
  open: boolean;
  onNavigate: () => void;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { isOn, hasRole } = useFeatureFlags();
  // Only what this user may open: modules that are switched on, and manager-only
  // pages once we know the user is at least a manager.
  const groups = navigation
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => isOn(featureForPath(item.href)) && (!item.managerOnly || hasRole("MANAGER"))),
    }))
    .filter((group) => group.items.length > 0);

  const logout = async () => {
    await fetch("/api/v1/auth/logout", { method: "POST" });
    router.push("/login");
  };

  return (
    <aside
      className={cn(
        "fixed inset-y-3 left-3 z-40 flex w-[248px] flex-col rounded-[var(--radius-glass)] bg-[linear-gradient(180deg,#232a36,#12161d)] p-4 text-white shadow-[0_24px_60px_-20px_rgba(15,19,26,0.7)] ring-1 ring-white/10 [--color-white:#fffdf9] transition-transform duration-300 lg:translate-x-0 animate-reveal",
        open ? "translate-x-0" : "-translate-x-[110%]",
      )}
    >
      <Logo className="px-1 pb-5 pt-1" />

      {/* Single workspace: The Vertex Technologies (no company switching). */}
      <div className="mb-5 flex w-full items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.04] p-3 text-left">
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-gold-400/15 text-gold-300">
          <Building2 size={17} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-white/60">
            Workspace
          </span>
          <span className="block truncate text-sm font-semibold text-white">{brand.company}</span>
        </span>
      </div>

      <nav className="scroll-dark flex-1 space-y-5 overflow-y-auto pr-1">
        {groups.map((group, gi) => (
          <div key={gi}>
            {group.title && (
              <div className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/60">
                {group.title}
              </div>
            )}

            <ul className="space-y-1">
              {group.items.map((item, ii) => {
                const active =
                  pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);

                return (
                  <li
                    key={item.href}
                    className="animate-reveal"
                    style={{
                      animationDelay: `${150 + (gi * 4 + ii) * 40}ms`,
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      className={cn(
                        "group flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition",
                        active
                          ? "bg-white/15 text-white shadow-[inset_3px_0_0_0_var(--color-gold-400)]"
                          : "text-white/75 hover:bg-white/10 hover:text-white",
                      )}
                    >
                      <span
                        className={cn(
                          "grid size-7 place-items-center rounded-full transition",
                          active
                            ? "bg-gold-400 text-navy-900 shadow-[0_0_18px_rgba(241,169,52,0.6)]"
                            : "bg-white/10 group-hover:text-gold-300",
                        )}
                      >
                        <NavIcon name={item.icon} size={15} />
                      </span>
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <button
        onClick={logout}
        className="mt-4 flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm text-white/70 transition hover:bg-white/[0.06] hover:text-white"
      >
        <span className="grid size-7 place-items-center rounded-full bg-white/[0.06]">
          <LogOut size={15} />
        </span>
        Log out
      </button>
    </aside>
  );
}
