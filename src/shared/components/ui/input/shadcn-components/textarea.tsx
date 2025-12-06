import * as React from 'react';

import { cn } from '@/lib/utils.ts';

function Textarea({ className, ...props }: React.ComponentProps<'textarea'>) {
  return (
    <textarea
      data-slot="textarea"
      rows={5}
      className={cn(
        `text-white-bright placeholder:text-white-bright/60 placeholder:font-source bg-background-light focus:border-primary-light dark:aria-invalid:ring-destructive/40 aria-invalid:border-danger w-full resize-none rounded-xs border-2 border-transparent px-3 py-1.5 text-sm shadow-xs transition-[color,box-shadow] outline-none placeholder:text-sm placeholder:leading-6 placeholder:font-normal disabled:cursor-not-allowed disabled:opacity-50`,
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
