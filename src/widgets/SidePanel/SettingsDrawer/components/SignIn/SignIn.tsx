import { signInWithGoogle } from '@/features/authentication/utils/google';
import { Button } from '@/shared/components/ui/button/button';
import SignInIcon from '@/assets/signin-icon.svg?react';
import CloseIcon from '@/assets/plus-icon.svg?react';
import NotificationIcon from '@/assets/notification-bell.svg?react';
import ArrowIcon from '@/assets/arrow-icon.svg?react';
import SectionHeading from '@/shared/components/ui/SectionHeading';
import { useDialog } from '@/components/greetingDialog/hooks/useDialog.ts';
import { useSidePanel } from '@/shared/hooks/useSidePanel';
import { SidePanelData } from '@/data/SidePanelData';

function SignIn() {
  const { setIsOpen } = useDialog();
  const { closeSidePanel } = useSidePanel();

  return (
    <div className="flex h-full w-full flex-col p-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-5">
          <ArrowIcon className="h-3 w-auto cursor-pointer sm:hidden" onClick={closeSidePanel} />
          <SectionHeading heading="Settings" />
        </div>
        <CloseIcon className="hidden h-8 w-auto cursor-pointer sm:block" onClick={closeSidePanel} />
        <NotificationIcon className="block h-5 w-auto cursor-pointer sm:hidden" />
      </div>
      <SignInIcon className="mt-24 h-24 w-auto" />
      <div className="px-5">
        <p className="mt-10 text-center text-white">{SidePanelData.signInInformation}</p>
        <Button className="mt-20" onClick={signInWithGoogle}>
          {SidePanelData.signInButtonText}
        </Button>
        <Button
          variant="dark"
          className="mt-5"
          onClick={() => {
            setIsOpen(true);
          }}
        >
          {SidePanelData.aboutButtonText} &rarr;
        </Button>
      </div>
    </div>
  );
}

export default SignIn;
