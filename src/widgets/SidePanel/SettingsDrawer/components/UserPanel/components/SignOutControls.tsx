import { Button } from '@/shared/components/ui/button/button';
import SignOutIcon from '@/assets/signout-icon.svg?react';
import PrivacyIcon from '@/assets/privacy-icon.svg?react';
import { signOut } from '@/features/authentication/utils/auth';
import { SidePanelData } from '@/data/SidePanelData';

function handlePrivacyButtonClick() {
  window.open('https://gdpr-info.eu');
}

function SignOutControls() {
  return (
    <section className="bg-primary absolute right-5 bottom-5 left-5 flex justify-around sm:static sm:mt-10">
      <Button className="w-1/2 gap-3 p-5" onClick={handlePrivacyButtonClick}>
        <PrivacyIcon className="h-20 w-auto" />
        {SidePanelData.privacyButtonText}
      </Button>
      <Button className="w-1/2 gap-3 p-5" onClick={signOut}>
        <SignOutIcon className="h-5 w-auto" />
        {SidePanelData.signOutButtonText}
      </Button>
    </section>
  );
}

export default SignOutControls;
