import type { ReactNode, ElementType } from 'react';

interface TabsProps {
  children: ReactNode;
  buttons: ReactNode;
  ButtonsContainer?: ElementType;
  styles?: string;
}

export default function Tabs({
  children,
  buttons,
  ButtonsContainer = 'menu',
  styles = '',
}: TabsProps) {
  return (
    <>
      <ButtonsContainer className={`flex w-full items-center lg:w-2/5 ${styles}`}>
        {buttons}
      </ButtonsContainer>
      <div>{children}</div>
    </>
  );
}
