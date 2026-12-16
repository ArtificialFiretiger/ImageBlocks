/**
 * Universal text cleaning, formatting, and clipboard utilities.
 * Ensures all prompts, JSON schemas, tags, and copied text are completely free of %20, %2520,
 * and malformed URL encoding while preserving intended formatting (JSON indentation, newlines, punctuation).
 */

const UNICODE_SPACES_RE = /[\u00A0\u1680\u2000-\u200a\u202f\u205f\u3000\ufeff]/g;
const UNICODE_NEWLINES_RE = /[\u2028\u2029]/g;

/**
 * Safely decodes percent-encoded sequences (including nested %2520 -> %20 -> space)
 * without corrupting literal '%' (e.g. "100%") or '+' characters (e.g. "HDR+").
 */
export const stripPercentEncoding = (str: string | null | undefined): string => {
  if (!str) return '';
  let res = String(str)
    .replace(/\r\n?/g, '\n')
    .replace(UNICODE_NEWLINES_RE, '\n')
    .replace(UNICODE_SPACES_RE, ' ');

  // Iteratively decode valid percent-encoded chunks (up to 6 levels of nested encoding)
  for (let i = 0; i < 6; i++) {
    if (!/%[0-9a-fA-F]{2}/.test(res)) break;
    const next = res.replace(/(?:%[0-9a-fA-F]{2})+/g, (match) => {
      try {
        return decodeURIComponent(match);
      } catch {
        return match
          .replace(/(?:%25)+20/gi, ' ')
          .replace(/%20/gi, ' ')
          .replace(/%09/gi, ' ')
          .replace(/%0[ad]/gi, '\n');
      }
    });
    if (next === res) break;
    res = next;
  }

  // Final guard against any malformed or residual %20 / %2520 sequences
  return res
    .replace(/(?:%25)+20/gi, ' ')
    .replace(/%20/gi, ' ')
    .replace(/%09/gi, ' ')
    .replace(/%0[ad]/gi, '\n');
};

/**
 * Cleans single-line tokens, labels, and field inputs (collapses extra spaces and trims).
 */
export const cleanSpaces = (str: string | null | undefined): string => {
  if (!str) return '';
  return stripPercentEncoding(str)
    .replace(/[ \t]{2,}/g, ' ')
    .trim();
};

const cleanJsonValue = (val: unknown): unknown => {
  if (typeof val === 'string') {
    return cleanSpaces(val);
  }
  if (Array.isArray(val)) {
    return val.map(cleanJsonValue);
  }
  if (val !== null && typeof val === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(val as Record<string, unknown>)) {
      out[cleanSpaces(k)] = cleanJsonValue(v);
    }
    return out;
  }
  return val;
};

/**
 * Formats a prompt or JSON schema cleanly for display or clipboard copying:
 * - Removes all %20 / %2520 / percent-encoded whitespace
 * - Preserves valid JSON with clean 2-space indentation
 * - Preserves intentional newlines while normalizing spaces and comma punctuation
 */
export const formatPromptForCopy = (text: string | null | undefined): string => {
  if (!text) return '';
  const decoded = stripPercentEncoding(text).trim();
  if (!decoded) return '';

  // Preserve and normalize pretty-printed JSON (e.g. Character Persona JSON Schema)
  if (
    (decoded.startsWith('{') && decoded.endsWith('}')) ||
    (decoded.startsWith('[') && decoded.endsWith(']'))
  ) {
    try {
      const parsed = JSON.parse(decoded);
      const cleaned = cleanJsonValue(parsed);
      return JSON.stringify(cleaned, null, 2).replace(/%20/gi, ' ');
    } catch {
      // Fall through to plain-text prompt formatting if not valid JSON
    }
  }

  const lines = decoded.split('\n').map((line) => {
    return line
      .replace(/[ \t]{2,}/g, ' ')
      .replace(/\s+,/g, ',')
      .replace(/([.!?])\s*,+/g, '$1')
      .replace(/(,\s*){2,}/g, ', ')
      .replace(/,(?=[^\s\n])(?!(?<=\d,)\d{3}(?:\b|,))/g, ', ')
      .replace(/[ \t]{2,}/g, ' ')
      .trim();
  });

  return lines
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .replace(/^\s*,\s*/, '')
    .replace(/\s*,\s*$/, '')
    .replace(/%20/gi, ' ')
    .trim();
};

const nativeTextareaCopy = (
  text: string,
  sourceTextarea?: HTMLTextAreaElement | null
): boolean => {
  if (typeof document === 'undefined') return false;

  const previousActive = document.activeElement as HTMLElement | null;

  // Prefer the real visible textarea (e.g. PromptCanvas) when provided so copy behaves identically to manual highlight + Ctrl/Cmd+C
  if (sourceTextarea && document.body.contains(sourceTextarea)) {
    const prevStart = sourceTextarea.selectionStart;
    const prevEnd = sourceTextarea.selectionEnd;
    const prevValue = sourceTextarea.value;
    try {
      if (sourceTextarea.value !== text) {
        sourceTextarea.value = text;
      }
      sourceTextarea.focus({ preventScroll: true });
      sourceTextarea.select();
      sourceTextarea.setSelectionRange(0, text.length);
      const ok = document.execCommand('copy');
      // Restore selection/value cleanly
      if (sourceTextarea.value !== prevValue) {
        sourceTextarea.value = prevValue;
      }
      if (prevStart !== null && prevEnd !== null) {
        sourceTextarea.setSelectionRange(prevStart, prevEnd);
      }
      if (previousActive && previousActive !== sourceTextarea && typeof previousActive.focus === 'function') {
        previousActive.focus({ preventScroll: true });
      }
      if (ok) return true;
    } catch (err) {
      console.warn('Direct textarea execCommand copy failed:', err);
    }
  }

  // Otherwise mount a full-sized, non-transparent temporary textarea clipped from view
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('aria-hidden', 'true');
  textarea.style.position = 'fixed';
  textarea.style.top = '0';
  textarea.style.left = '0';
  textarea.style.width = '200px';
  textarea.style.height = '80px';
  textarea.style.padding = '0';
  textarea.style.margin = '0';
  textarea.style.border = '0';
  textarea.style.fontSize = '16px';
  textarea.style.clipPath = 'inset(50%)';
  textarea.style.overflow = 'hidden';
  textarea.style.whiteSpace = 'pre-wrap';

  document.body.appendChild(textarea);

  let successful = false;
  try {
    textarea.focus({ preventScroll: true });
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    successful = document.execCommand('copy');
  } catch (err) {
    console.warn('Temporary textarea execCommand copy failed:', err);
    successful = false;
  } finally {
    if (textarea.parentNode) {
      textarea.parentNode.removeChild(textarea);
    }
    if (previousActive && typeof previousActive.focus === 'function') {
      try {
        previousActive.focus({ preventScroll: true });
      } catch {
        // Ignore focus restore errors
      }
    }
  }

  return successful;
};

/**
 * Universal safe copy to clipboard.
 * Uses native textarea selection + execCommand first (preserving synchronous user gesture in iframes),
 * then falls back to navigator.clipboard.writeText, then to an auto-selected manual copy dialog.
 */
export const safeCopyToClipboard = async (
  text: string,
  sourceTextarea?: HTMLTextAreaElement | null
): Promise<boolean> => {
  const formatted = formatPromptForCopy(text);
  if (!formatted) return false;

  // 1. Native synchronous copy via real textarea selection
  if (nativeTextareaCopy(formatted, sourceTextarea)) {
    return true;
  }

  // 2. Async Clipboard API fallback
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(formatted);
      return true;
    } catch (err) {
      console.warn('navigator.clipboard.writeText failed:', err);
    }
  }

  // 3. Last-resort manual copy dialog when all programmatic clipboard writes are blocked
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('promptforge-copy-fallback', { detail: formatted }));
  }
  return false;
};

