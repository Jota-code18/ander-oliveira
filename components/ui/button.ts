import { cva } from "class-variance-authority";

/**
 * Estilo único dos botões e links com cara de botão.
 * Bordas arredondadas (pílula), retorno ao toque e foco visível.
 */
export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-[transform,background-color,border-color,box-shadow,opacity] duration-200 ease-out-soft active:scale-[0.97] disabled:pointer-events-none disabled:opacity-70",
  {
    variants: {
      variant: {
        gold: "bg-gold text-charcoal shadow-sm hover:-translate-y-0.5 hover:shadow-lg",
        primary:
          "bg-primary text-primary-foreground shadow-sm hover:-translate-y-0.5 hover:shadow-lg",
        outline: "border border-current/40 hover:border-current hover:bg-surface-dark-foreground/5",
      },
      size: {
        md: "px-6 py-3",
        lg: "px-7 py-4",
      },
    },
    defaultVariants: { variant: "gold", size: "lg" },
  },
);
