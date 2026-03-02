import React, { useEffect } from 'react';
import { cn } from '@/lib/utils';
import { X } from 'lucide-react';

interface DialogProps {
  open: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: React.ReactNode;
}

export const Dialog: React.FC<DialogProps> = ({ open, onOpenChange, children }) => {
  const handleBackdropClick = () => {
    onOpenChange?.(false);
  };

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={handleBackdropClick}>
      <div onClick={(e) => e.stopPropagation()}>{children}</div>
    </div>
  );
};

Dialog.displayName = 'Dialog';

interface DialogContentProps extends React.HTMLAttributes<HTMLDivElement> {}

export const DialogContent = React.forwardRef<HTMLDivElement, DialogContentProps>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-lg bg-white p-6 shadow-lg', className)} {...props} />
));

DialogContent.displayName = 'DialogContent';

interface DialogHeaderProps extends React.HTMLAttributes<HTMLDivElement> {}

export const DialogHeader = React.forwardRef<HTMLDivElement, DialogHeaderProps>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('mb-4 flex items-center justify-between', className)} {...props} />
));

DialogHeader.displayName = 'DialogHeader';

interface DialogTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {}

export const DialogTitle = React.forwardRef<HTMLHeadingElement, DialogTitleProps>(({ className, ...props }, ref) => (
  <h2 ref={ref} className={cn('text-xl font-bold text-gray-900', className)} {...props} />
));

DialogTitle.displayName = 'DialogTitle';

interface DialogCloseProps extends React.HTMLAttributes<HTMLButtonElement> {
  onClose: () => void;
}

export const DialogClose = React.forwardRef<HTMLButtonElement, DialogCloseProps>(({ onClose, ...props }, ref) => (
  <button
    ref={ref}
    onClick={onClose}
    className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-gray-100 focus:outline-none"
    {...props}
  >
    <X size={20} />
  </button>
));

DialogClose.displayName = 'DialogClose';

interface DialogFooterProps extends React.HTMLAttributes<HTMLDivElement> {}

export const DialogFooter = React.forwardRef<HTMLDivElement, DialogFooterProps>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('mt-6 flex justify-end gap-3', className)} {...props} />
));

DialogFooter.displayName = 'DialogFooter';
