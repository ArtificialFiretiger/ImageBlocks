import React, { useEffect, useState } from 'react';
import { Lock, X, Loader2, AlertCircle } from 'lucide-react';

interface ImageGenGateModalProps {
  isOpen: boolean;
  hasPassword: boolean;
  onClose: () => void;
  onSubmitPassword: (password: string, isSetup: boolean) => Promise<void>;
}

export const ImageGenGateModal: React.FC<ImageGenGateModalProps> = ({
  isOpen,
  hasPassword,
  onClose,
  onSubmitPassword,
}) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setPassword('');
      setError(null);
      setIsSubmitting(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isSubmitting) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, isSubmitting, onClose]);

  if (!isOpen) return null;

  const isSetup = !hasPassword;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = password.trim();
    if (!trimmed) {
      setError('Please enter a password.');
      return;
    }
    if (isSetup && trimmed.length < 4) {
      setError('Password must be at least 4 characters.');
      return;
    }

    setIsSubmitting(true);
    setError(null);
    try {
      await onSubmitPassword(trimmed, isSetup);
      setPassword('');
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to enable image generation.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="imagegen-gate-title"
    >
      <div className="bg-slate-900 border border-slate-700 w-full max-w-md rounded-xl shadow-2xl overflow-hidden">
        <div className="p-5 border-b border-slate-800 flex items-center justify-between">
          <h2 id="imagegen-gate-title" className="text-sm font-bold text-white flex items-center gap-2">
            <Lock size={16} className="text-sky-400" />
            {isSetup ? 'Set Image Generation Password' : 'Enable Image Generation'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="text-slate-400 hover:text-white transition-colors disabled:opacity-40"
            aria-label="Close password dialog"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <p className="text-xs text-slate-300 leading-relaxed">
            {isSetup
              ? 'First-time setup: create a password to protect and enable Cloudflare image generation on this server.'
              : 'Enter the password to reveal Cloudflare image generation controls and the saved Folder Gallery.'}
          </p>

          <div className="space-y-1.5">
            <label htmlFor="imagegen-password-input" className="block text-xs font-medium text-slate-300">
              {isSetup ? 'New Password' : 'Password'}
            </label>
            <input
              id="imagegen-password-input"
              type="password"
              autoFocus
              autoComplete={isSetup ? 'new-password' : 'current-password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={isSetup ? 'Choose a password (min 4 characters)' : 'Enter password'}
              className="w-full bg-slate-950 border border-slate-700 focus:border-sky-500 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none transition-colors"
            />
          </div>

          {error && (
            <div className="flex items-start gap-2 p-3 rounded-lg bg-red-950/40 border border-red-500/40 text-red-200 text-xs">
              <AlertCircle size={15} className="shrink-0 mt-0.5 text-red-400" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-4 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-2 rounded-lg text-xs font-semibold text-white bg-sky-600 hover:bg-sky-500 disabled:opacity-50 transition-colors flex items-center gap-2 whitespace-nowrap"
            >
              {isSubmitting && <Loader2 size={14} className="animate-spin" />}
              {isSetup ? 'Save & Enable' : 'Enable Image Generation'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
