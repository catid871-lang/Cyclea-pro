import { AlertTriangle, X } from 'lucide-react';
import { GlassButton } from '../ui/GlassButton';
import { GlassCard } from '../ui/GlassCard';
import { IconBadge } from '../ui/IconBadge';

interface SettingsConfirmDialogProps {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function SettingsConfirmDialog({
  open,
  title,
  message,
  confirmLabel = 'Confirmer',
  cancelLabel = 'Annuler',
  loading = false,
  onConfirm,
  onCancel,
}: SettingsConfirmDialogProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-[#20212B]/45 backdrop-blur-sm"
    >
      <div className="w-full max-w-md">
        <GlassCard className="p-6 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <IconBadge size="sm" tone="rose">
                <AlertTriangle className="h-4.5 w-4.5 opacity-100" aria-hidden="true" />
              </IconBadge>
              <h2
                id="confirm-dialog-title"
                className="font-secondary text-lg font-semibold text-[#20212B] dark:text-[#F8F7FC]"
              >
                {title}
              </h2>
            </div>

            <button
              type="button"
              onClick={onCancel}
              aria-label="Fermer"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F8F7FC] border border-[#DCE2EC] text-[#20212B] cursor-pointer"
            >
              <X className="h-4 w-4 opacity-100" />
            </button>
          </div>

          <p className="text-sm leading-relaxed text-[#4C5066] dark:text-[#DCE2EC]">{message}</p>

          <div className="flex flex-col-reverse sm:flex-row gap-2.5 pt-2">
            <GlassButton
              type="button"
              variant="secondary"
              fullWidth
              onClick={onCancel}
              disabled={loading}
            >
              {cancelLabel}
            </GlassButton>
            <GlassButton
              type="button"
              fullWidth
              loading={loading}
              onClick={onConfirm}
            >
              {confirmLabel}
            </GlassButton>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
