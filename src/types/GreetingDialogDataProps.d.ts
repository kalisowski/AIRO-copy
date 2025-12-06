interface GreetingParagraph {
  id: string;
  text: string;
}

export interface GreetingDialogDataProps {
  heading: string;
  text: GreetingParagraph[];
  buttonText: string;
}
