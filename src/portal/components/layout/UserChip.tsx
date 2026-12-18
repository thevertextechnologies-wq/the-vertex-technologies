"use client";

import { useEffect, useState } from "react";
import { ProfileMenu } from "./ProfileMenu";

type Me = { name: string; company: string; role: string; avatarUrl: string | null };

/** Signed-in user's name/company, loaded from /api/v1/auth/me (was a server component in opsora). */
export function UserChip() {
  const [me, setMe] = useState<Me | null | undefined>(undefined);

  useEffect(() => {
    let alive = true;
    fetch("/api/v1/auth/me", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: Me | null) => alive && setMe(data))
      .catch(() => alive && setMe(null));
    return () => {
      alive = false;
    };
  }, []);

  if (me === undefined) return <UserChipSkeleton />;

  if (!me) {
    return (
      <div className="glass-strong flex h-11 items-center gap-2.5 rounded-full pl-1.5 pr-4">
        <span className="grid size-8 place-items-center rounded-full bg-gradient-to-br from-gold-300 to-gold-500 text-xs font-bold text-navy-900">G</span>
        <span className="hidden text-[11px] text-white/65 sm:block">Not signed in</span>
      </div>
    );
  }
  return <ProfileMenu name={me.name} company={me.company} role={me.role} avatarUrl={me.avatarUrl} />;
}

export function UserChipSkeleton() {
  return <div className="glass-strong skeleton h-11 w-44 rounded-full" />;
}
