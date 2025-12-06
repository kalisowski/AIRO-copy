import { GreetingDialogDataProps } from '@/types/GreetingDialogDataProps';

export const GreetingDialogData: GreetingDialogDataProps = {
  heading: 'Hi there!',
  text: [
    {
      id: 'intro',
      text: 'Let us introduce the AIRO – the application’s ready to share with you the overall and parametrical information about the air condition in the selected area.',
    },
    {
      id: 'collab',
      text: 'It is the platform for collaboration. Users could add their own devices to share air condition statistics in their areas with other people.',
    },
    {
      id: 'purpose',
      text: 'The goal of the application is to highlight the condition of our common environment and think about where we are now and what we would bring to new generations.',
    },
  ],
  buttonText: 'Ok, got it!',
};
