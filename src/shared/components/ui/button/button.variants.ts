import { cva, type VariantProps } from 'class-variance-authority';

export const buttonVariants = cva(
  "flex items-center justify-center whitespace-nowrap rounded-xs font-source text-base font-semibold text-white-bright cursor-pointer transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default:
          'bg-primary shadow-xs hover:bg-primary-light active:bg-primary-dark border border-primary font-source text-sm',
        ghost: 'border border-white-bright bg-transparent hover:bg-white/10 active:bg-white/15',
        dark: 'bg-background-default hover:bg-background-light active:bg-background-light/10',
        tabs: 'bg-background-light hover:bg-primary-dark text-white-bright/50 font-source text-sm leading-6 font-normal',
      },
      size: {
        default: 'py-2.5 w-full',
        lg: 'py-5 w-full',
        icon: 'size-9',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;
