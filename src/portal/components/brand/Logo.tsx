import Image from "@portal/shims/next-image";
import { brand } from "@portal/config/brand";
import { cn } from "@portal/lib/utils";

/** Vertex Workspace wordmark with the Vertex puzzle mark ("by The Vertex Technologies"). */
export function Logo({ compact = false, light = false, className }: { compact?: boolean; light?: boolean; className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <span className="relative grid size-10 shrink-0 place-items-center rounded-full bg-silk p-1 shadow-[0_0_0_2px_rgba(218,72,56,0.55),0_8px_24px_-6px_rgba(218,72,56,0.4)]">
        <Image src={brand.logo} alt="The Vertex Technologies" width={40} height={40} className="rounded-full" priority />
      </span>
      {!compact && (
        <span className="leading-none">
          <span className="block font-display text-lg font-bold tracking-tight">
            {brand.shortName} <span className="text-gradient-gold">Workspace</span>
          </span>
          <span className={cn("mt-1 block whitespace-nowrap text-[9.5px] font-medium uppercase tracking-[0.12em]", light ? "text-silk/60" : "text-white/65")}>by The Vertex Technologies</span>
        </span>
      )}
    </div>
  );
}
