import * as React from 'react';

import { cn } from '@/lib/utils.ts';

function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        `text-white-bright placeholder:text-white-bright/60 font-source bg-background-light focus:border-primary-light aria-invalid:ring-danger/20 aria-invalid:border-danger size-full rounded-xs border-2 border-transparent px-3 py-1.5 text-sm leading-6 font-normal shadow-xs transition-[color,box-shadow] outline-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50`,
        className,
      )}
      {...props}
    />
  );
}

export { Input };
