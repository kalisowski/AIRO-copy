import AiroLogoSmall from '@/assets/airo-logo-small.svg?react';
import { GreetingDialogData } from '@/data/GreetingDialogData.ts';
import SectionHeading from '@/shared/components/ui/SectionHeading.tsx';
import { Button } from '@/shared/components/ui/button/button.tsx';
import { DialogClose } from '@radix-ui/react-dialog';

export function GreetingDialog() {
  return (
    <>
      <div>
        <AiroLogoSmall className="h-5 w-auto" />
      </div>

      <div className="flex flex-col items-center gap-y-8 p-7 lg:p-16">
        <SectionHeading heading={GreetingDialogData.heading} />

        <div className="font-source text-white-1 space-y-3 text-base leading-6 font-normal">
          {GreetingDialogData.text.map(({ id, text }) => (
            <p key={id}>{text}</p>
          ))}
        </div>

        <DialogClose asChild>
          <Button className="w-full lg:w-3/5" variant="default" type="button">
            {GreetingDialogData.buttonText}
          </Button>
        </DialogClose>
      </div>
    </>
  );
}
