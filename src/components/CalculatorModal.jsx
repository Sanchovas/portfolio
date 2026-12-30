import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Copy, Send, X } from 'lucide-react';
import { TELEGRAM_URL } from '../lib/constants';
import { useApp } from '../lib/app-context';
import IconButton from './ui/IconButton';

export default function CalculatorModal({ estimate, onClose }) {
  const { t } = useApp();
  const m = t.calc.modal;
  const [copyStatus, setCopyStatus] = useState('');

  const dialogRef = useRef(null);
  const copyRef = useRef(null);
  const estimateRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    copyRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onCloseRef.current();
        return;
      }

      if (event.key !== 'Tab' || !dialogRef.current) return;

      // WebKit can skip dialog controls in its default Tab order. Move focus on every Tab.
      const controls = [...dialogRef.current.querySelectorAll('button, textarea, a[href]')];
      const current = controls.indexOf(document.activeElement);
      const next = current === -1
        ? (event.shiftKey ? controls.at(-1) : controls[0])
        : controls[(current + (event.shiftKey ? -1 : 1) + controls.length) % controls.length];

      event.preventDefault();
      next.focus();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const copyEstimate = async () => {
    try {
      await navigator.clipboard.writeText(estimate);
      setCopyStatus('copied');
    } catch {
      const field = estimateRef.current;
      field?.focus();
      field?.select();
      setCopyStatus('copyFallback');
    }
  };

  const modal = (
    <div
      className="modal-backdrop fixed inset-0 z-[80] flex items-end justify-center bg-[#141414]/60 p-3 backdrop-blur-sm sm:items-center sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="calc-modal-title"
        aria-describedby="calc-modal-intro"
        className="modal-panel relative max-h-[calc(100dvh-1.5rem)] w-full max-w-[540px] overflow-y-auto rounded-[3px] border border-line bg-paper shadow-[0_36px_80px_-32px_rgba(23,23,23,0.55)]"
      >
        <div className="flex items-center justify-between gap-3 border-b border-line bg-canvas/70 px-card-sm py-3">
          <span className="mono-label flex min-w-0 items-center gap-2 text-muted">
            <span className="h-1.5 w-1.5 shrink-0 bg-accent" aria-hidden="true" />
            <span className="truncate">{m.label}</span>
          </span>
          <IconButton
            onClick={onClose}
            label={m.close}
            className="icon-btn-plain h-8 w-8"
          >
            <X size={16} aria-hidden="true" />
          </IconButton>
        </div>

        <div className="p-card-sm">
          <h2 id="calc-modal-title" className="text-h3 text-ink">
            {m.title}
          </h2>
          <p id="calc-modal-intro" className="mt-2.5 text-small text-muted">
            {m.intro}
          </p>

          <label htmlFor="calc-estimate" className="mt-5 block text-small font-medium text-ink">
            {m.estimateLabel}
          </label>
          <textarea
            ref={estimateRef}
            id="calc-estimate"
            rows={7}
            readOnly
            value={estimate}
            className="mt-2 w-full resize-y rounded-[2px] border border-line-interactive bg-canvas px-3.5 py-3 text-small text-ink"
          />

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <button type="button" ref={copyRef} onClick={copyEstimate} className="btn btn-accent flex-1">
              <Copy size={16} aria-hidden="true" />
              {m.copy}
            </button>
            <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="btn btn-outline flex-1">
              <Send size={16} aria-hidden="true" />
              {m.telegram}
            </a>
          </div>
          <p role="status" className="mt-3 min-h-[1.25rem] text-small text-muted">
            {copyStatus && m[copyStatus]}
          </p>
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(modal, document.body) : null;
}
