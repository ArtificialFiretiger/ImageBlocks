import React, { useEffect, useState } from 'react';
import {
  X,
  Download,
  Copy,
  Check,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  FolderOpen,
  Tag,
} from 'lucide-react';
import { downloadDataUrlImage, triggerFileDownload } from '../services/cloudflare';
import { safeCopyToClipboard } from '../services/textUtils';

export interface ViewableImageItem {
  url: string;
  prompt?: string;
  model?: string;
  modelName?: string;
  width?: number;
  height?: number;
  seed?: number;
  durationMs?: number;
  tags?: string[];
  title?: string;
  filename?: string;
}

interface ImageViewerModalProps {
  image: ViewableImageItem | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  hasPrev?: boolean;
  hasNext?: boolean;
  onUsePromptInEditor?: (promptText: string) => void;
  onOpenFolderGallery?: () => void;
}

export const ImageViewerModal: React.FC<ImageViewerModalProps> = ({
  image,
  onClose,
  onPrev,
  onNext,
  hasPrev = false,
  hasNext = false,
  onUsePromptInEditor,
  onOpenFolderGallery,
}) => {
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  useEffect(() => {
    setCopiedPrompt(false);
  }, [image?.url]);

  useEffect(() => {
    if (!image) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && hasPrev && onPrev) {
        onPrev();
      } else if (e.key === 'ArrowRight' && hasNext && onNext) {
        onNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [image, onClose, hasPrev, hasNext, onPrev, onNext]);

  if (!image) return null;

  const handleCopyPrompt = async () => {
    if (!image.prompt) return;
    const ok = await safeCopyToClipboard(image.prompt);
    if (ok) {
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 1800);
    }
  };

  const handleDownload = () => {
    if (image.url.startsWith('data:')) {
      downloadDataUrlImage(image.url, image.modelName || image.title || 'promptforge-image');
    } else {
      triggerFileDownload(image.url, image.filename || image.title || 'reference-image.png');
    }
  };

  const heading = image.title || image.modelName || image.model || 'Generated Image';

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`View ${heading}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 z-10 p-2.5 rounded-lg bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-slate-200 hover:text-white transition-colors"
        aria-label="Close image viewer"
      >
        <X size={20} />
      </button>

      {hasPrev && onPrev && (
        <button
          type="button"
          onClick={onPrev}
          className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-lg bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-slate-200 hover:text-white transition-colors"
          aria-label="Previous image"
        >
          <ChevronLeft size={22} />
        </button>
      )}

      {hasNext && onNext && (
        <button
          type="button"
          onClick={onNext}
          className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-lg bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-slate-200 hover:text-white transition-colors"
          aria-label="Next image"
        >
          <ChevronRight size={22} />
        </button>
      )}

      <div className="w-full max-w-6xl max-h-full bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-2xl">
        <div className="lg:col-span-8 bg-[#050505] flex items-center justify-center min-h-[300px] max-h-[78vh] p-4">
          <img
            src={image.url}
            alt={image.prompt || heading}
            className="max-w-full max-h-[74vh] object-contain rounded"
          />
        </div>

        <div className="lg:col-span-4 p-6 flex flex-col gap-5 border-t lg:border-t-0 lg:border-l border-slate-800 overflow-y-auto max-h-[78vh]">
          <div className="space-y-1.5">
            <h3 className="text-sm font-bold text-white">{heading}</h3>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300 tabular-nums">
              {image.width && image.height && (
                <span>
                  {image.width}×{image.height}
                </span>
              )}
              {image.durationMs !== undefined && (
                <>
                  {image.width && image.height && <span aria-hidden="true">·</span>}
                  <span>{(image.durationMs / 1000).toFixed(1)}s</span>
                </>
              )}
              {image.seed !== undefined && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Seed {image.seed}</span>
                </>
              )}
            </div>
          </div>

          {image.prompt && (
            <div className="space-y-1.5">
              <div className="text-xs font-semibold text-slate-300">Prompt</div>
              <p className="text-xs font-mono text-slate-200 leading-relaxed whitespace-pre-wrap bg-slate-900 border border-slate-800 rounded-lg p-3">
                {image.prompt}
              </p>
            </div>
          )}

          {image.tags && image.tags.length > 0 && (
            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Tag size={13} className="text-sky-400" />
                Tags
              </div>
              <div className="flex flex-wrap gap-1.5">
                {image.tags.map((tag) => (
                  <span
                    key={tag.toLowerCase()}
                    className="px-2 py-0.5 rounded bg-sky-500/15 border border-sky-500/30 text-[11px] font-medium text-sky-200"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="mt-auto space-y-2 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={handleDownload}
              className="w-full py-2.5 px-4 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
            >
              <Download size={15} />
              Download Image
            </button>

            <div className="flex flex-wrap gap-2">
              {image.prompt && (
                <button
                  type="button"
                  onClick={handleCopyPrompt}
                  className="flex-1 py-2 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-medium text-slate-200 flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  {copiedPrompt ? (
                    <Check size={14} className="text-emerald-400" />
                  ) : (
                    <Copy size={14} />
                  )}
                  {copiedPrompt ? 'Copied' : 'Copy Prompt'}
                </button>
              )}

              {image.prompt && onUsePromptInEditor && (
                <button
                  type="button"
                  onClick={() => {
                    onUsePromptInEditor(image.prompt!);
                    onClose();
                  }}
                  className="flex-1 py-2 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-medium text-sky-300 flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <ArrowUpRight size={14} />
                  Use in Editor
                </button>
              )}

              {onOpenFolderGallery && (
                <button
                  type="button"
                  onClick={() => {
                    onOpenFolderGallery();
                    onClose();
                  }}
                  className="flex-1 py-2 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-medium text-slate-200 flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <FolderOpen size={14} />
                  Folder Gallery
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
