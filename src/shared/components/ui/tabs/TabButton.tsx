import { ButtonHTMLAttributes, ReactNode } from 'react';
import { Button } from '@/shared/components/ui/button/button.tsx';

interface TabButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  isSelected: boolean;
  children: ReactNode;
}

export default function TabButton({ children, isSelected, ...props }: TabButtonProps) {
  return (
    <li className="w-full">
      <Button variant={isSelected ? 'default' : 'tabs'} {...props}>
        {children}
      </Button>
    </li>
  );
}
