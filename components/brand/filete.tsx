import { cn } from "@/lib/utils";

/** Filete do Brand Book: linha fina dourada com losango no centro. Decorativo. */
export function Filete({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("flex items-center gap-3 text-gold", className)}>
      <span className="h-px flex-1 bg-current opacity-70" />
      <span className="size-1.5 rotate-45 bg-current" />
      <span className="h-px flex-1 bg-current opacity-70" />
    </div>
  );
}
