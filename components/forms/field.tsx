import type { ReactNode } from "react";

export const inputClass =
  "mt-1 w-full rounded-lg border border-input bg-background px-4 py-2 sm:py-2.5 transition-colors duration-200 focus:border-terra text-foreground placeholder:text-muted-foreground aria-invalid:border-destructive";

/** Rótulo, campo e mensagem de erro ligados por id (`<id>-erro`). */
export function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-erro`} className="mt-2 text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}
