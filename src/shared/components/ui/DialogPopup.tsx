import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from '@/shared/components/ui/shadcn-components/dialog.tsx';
import { DialogPopupProps } from '@/types/DialogProps';

export default function DialogPopup(props: DialogPopupProps) {
  const { size = 'medium', trigger, title, children, ...dialogProps } = props;
  return (
    <Dialog {...dialogProps}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent size={size}>
        <DialogTitle className="pb-5 lg:pb-8">{title}</DialogTitle>
        <DialogDescription className="hidden" />
        {children}
      </DialogContent>
    </Dialog>
  );
}
