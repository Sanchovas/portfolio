import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Send, X } from 'lucide-react';
import { TELEGRAM_URL } from '../lib/constants';
import { useApp } from '../lib/app-context';

const fieldClass =
  'mt-2 w-full rounded-[2px] border border-line bg-canvas px-3.5 py-3 text-[14px] text-ink placeholder:text-muted-light transition-colors duration-300 focus:border-accent';

export default function CalculatorModal({ initialComment, onClose }) {
  const { t } = useApp();
  const m = t.calc.modal;
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [comment, setComment] = useState(initialComment);
  const [error, setError] = useState('');

  const dialogRef = useRef(null);
  const nameRef = useRef(null);
  const contactRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    nameRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onCloseRef.current();
        return;
      }

      if (event.key !== 'Tab' || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll(
        'button, input, textarea, a[href], [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const telegramHref = `${TELEGRAM_URL}?text=${encodeURIComponent(
    m.message(name.trim(), contact.trim(), comment.trim()),
  )}`;

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedContact = contact.trim();

    if (!trimmedName || !trimmedContact) {
      setError(m.required);
      if (!trimmedName) nameRef.current?.focus();
      else contactRef.current?.focus();
      return;
    }

    setError('');
    window.open(telegramHref, '_blank', 'noopener,noreferrer');
  };

  const modal = (
    <div
      className="modal-backdrop fixed inset-0 z-[80] flex items-end justify-center bg-[#1c1b1a]/60 p-3 backdrop-blur-sm sm:items-center sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="calc-modal-title"
        className="modal-panel relative max-h-[calc(100dvh-1.5rem)] w-full max-w-[540px] overflow-y-auto rounded-[3px] border border-line bg-paper shadow-[0_36px_80px_-32px_rgba(28,27,26,0.55)]"
      >
        <div className="flex items-center justify-between gap-3 border-b border-line bg-canvas/70 px-5 py-3 sm:px-6">
          <span className="flex min-w-0 items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-muted sm:text-[10px]">
            <span className="h-1.5 w-1.5 shrink-0 bg-accent" aria-hidden="true" />
            <span className="truncate">{m.label}</span>
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label={m.close}
            className="grid h-8 w-8 shrink-0 place-items-center border border-line-strong text-ink transition-colors duration-300 hover:border-ink hover:bg-paper"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 sm:p-7" noValidate>
          <h2
            id="calc-modal-title"
            className="text-[clamp(1.65rem,4vw,2rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-ink"
          >
            {m.title}
          </h2>
          <p className="mt-2.5 text-[14.5px] leading-[1.6] text-muted">{m.intro}</p>

          <div className="mt-5 grid gap-4">
            <div>
              <label htmlFor="calc-name" className="text-[13px] font-medium text-ink">
                {m.nameLabel}
              </label>
              <input
                ref={nameRef}
                id="calc-name"
                name="name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder={m.namePlaceholder}
                className={fieldClass}
              />
            </div>

            <div>
              <label htmlFor="calc-contact" className="text-[13px] font-medium text-ink">
                {m.contactLabel}
              </label>
              <input
                ref={contactRef}
                id="calc-contact"
                name="contact"
                type="text"
                autoComplete="tel"
                value={contact}
                onChange={(event) => setContact(event.target.value)}
                placeholder={m.contactPlaceholder}
                className={fieldClass}
              />
            </div>

            <div>
              <label htmlFor="calc-comment" className="text-[13px] font-medium text-ink">
                {m.commentLabel}
              </label>
              <textarea
                id="calc-comment"
                name="comment"
                rows={8}
                value={comment}
                onChange={(event) => setComment(event.target.value)}
                className={`${fieldClass} resize-y text-[13.5px] leading-[1.6]`}
              />
            </div>
          </div>

          {error ? (
            <p role="alert" className="mt-4 text-[13px] font-medium leading-snug text-accent-dark">
              {error}
            </p>
          ) : null}

          <button type="submit" className="btn btn-accent group mt-5 w-full">
            <Send
              size={16}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
            {m.send}
          </button>

          <p className="mt-3 text-center font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.12em] text-muted">
            {m.sendNote}
          </p>
        </form>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(modal, document.body) : null;
}
