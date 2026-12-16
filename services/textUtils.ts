/**
 * Universal text cleaning and clipboard utilities
 * Ensures all prompts, tags, and copied tokens are completely free of %20, %2520, and malformed URL encoding.
 */

export const cleanSpaces = (str: string | null | undefined): string => {
  if (!str) return '';
  let res = String(str);

  // Iteratively decode percent-encoded sequences (up to 4 levels of nested encoding, e.g. %252520 -> %2520 -> %20 -> ' ')
  for (let i = 0; i < 4; i++) {
    if (!/%[0-9a-fA-F]{2}/.test(res)) break;
    try {
      const decoded = decodeURIComponent(res);
      if (decoded === res) break;
      res = decoded;
    } catch {
      // If decodeURIComponent fails on solitary percent signs or malformed sequences, manually replace %2520 and %20
      res = res.replace(/%2520/gi, ' ').replace(/%20/gi, ' ');
      break;
    }
  }

  // Explicitly strip any remaining %2520, %20, +, Unicode non-breaking/whitespace variants
  return res
    .replace(/%2520/gi, ' ')
    .replace(/%20/gi, ' ')
    .replace(/\+/g, ' ')
    .replace(/[\u00A0\u1680\u2000-\u200a\u2028\u2029\u202f\u205f\u3000\ufeff]/g, ' ')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();
};

/**
 * Universal safe copy to clipboard with fallback for sandboxed iframes.
 * Guarantees that copied text is decoded and cleansed of any '%20' characters.
 */
export const safeCopyToClipboard = async (text: string): Promise<boolean> => {
  if (!text) return false;
  const clean = cleanSpaces(text);

  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(clean);
      return true;
    } catch (err) {
      console.warn('navigator.clipboard failed, attempting execCommand fallback', err);
    }
  }

  // Fallback using textarea for iframe sandbox environments
  try {
    const textarea = document.createElement('textarea');
    textarea.value = clean;
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    textarea.style.top = '0';
    textarea.style.opacity = '0';
    textarea.setAttribute('readonly', '');
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const successful = document.execCommand('copy');
    document.body.removeChild(textarea);
    return successful;
  } catch (err) {
    console.error('execCommand copy failed', err);
    return false;
  }
};
