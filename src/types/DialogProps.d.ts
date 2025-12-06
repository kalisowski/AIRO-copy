import * as DialogPrimitive from '@radix-ui/react-dialog';
import { ReactNode } from 'react';

export type DialogSize = 'medium' | 'large' | 'auto';

export type BaseContentProps = ComponentProps<typeof DialogPrimitive.Content>;

export interface DialogContentSize extends BaseContentProps {
  size?: DialogSize;
}

interface BaseProps {
  children: ReactNode;
  title: ReactNode;
  size?: DialogSize;
  trigger?: ReactNode;
}

interface ControlledProps extends BaseProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultOpen?: never;
}

interface UncontrolledProps extends BaseProps {
  open?: never;
  onOpenChange?: never;
  defaultOpen?: boolean;
}

export type DialogPopupProps = ControlledProps | UncontrolledProps;
