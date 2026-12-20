'use client';

import React, { useRef, useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { DEVELOPMENTS, SITE_CONTENT } from '@/utils/data-content';
import { submitEnquiry, type EnquiryResult } from '@/app/actions';
import { Button, type ButtonState } from '@/components/ui/Button';
import { TLink } from '@/components/motion/Transition';
import { VisitCalendar } from './VisitCalendar';
import styles from './Forms.module.css';

const SETTLE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function digitsOf(raw: string) {
  return raw.replace(/^\s*\+91[\s-]*/, '').replace(/[\s-]/g, '');
}

function validate(field: string, value: string | boolean): string | null {
  switch (field) {
    case 'name':
      return String(value).trim() ? null : 'Enter your full name';
    case 'phone':
      return /^\d{10}$/.test(digitsOf(String(value))) ? null : 'Enter a 10-digit mobile number';
    case 'email': {
      const v = String(value).trim();
      return !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? null : 'Add the part after @, like example.com';
    }
    case 'development':
      return String(value) ? null : 'Choose a development';
    case 'slot':
      return String(value) ? null : 'Choose a visit time';
    case 'consent':
      return value ? null : 'Needed so we can reply to you';
    default:
      return null;
  }
}

interface FieldProps {
  id: string;
  name: string;
  label: string;
  type?: string;
  value: string;
  error?: string;
  hint?: string;
  autoComplete?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>['inputMode'];
  onChange: (v: string) => void;
  onBlur: () => void;
}

function Field({ id, name, label, type = 'text', value, error, hint, autoComplete, inputMode, onChange, onBlur }: FieldProps) {
  const describedBy = [error ? `${id}-err` : '', hint ? `${id}-hint` : ''].filter(Boolean).join(' ') || undefined;
  return (
    <div className={`${styles.field} ${value ? styles.filled : ''} ${error ? styles.invalid : ''}`}>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        placeholder=" "
        autoComplete={autoComplete}
        inputMode={inputMode}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={styles.input}
      />
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      <span className={styles.underline} aria-hidden="true" />
      {/* One fixed message line per field, so validation never shifts the layout. */}
      <span className={styles.msg}>
        {error ? (
          <span id={`${id}-err`} className={styles.error}>
            {error}
          </span>
        ) : hint ? (
          <span id={`${id}-hint`} className={styles.hint}>
            {hint}
          </span>
        ) : null}
      </span>
    </div>
  );
}

export function EnquiryForm({
  showCalendar = false,
  defaultDevelopment = '',
  idPrefix = 'enq',
}: {
  showCalendar?: boolean;
  defaultDevelopment?: string;
  idPrefix?: string;
}) {
  const { enquiry, brand } = SITE_CONTENT;
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  // Accepts a slug or a name; the form submits the name.
  const [development, setDevelopment] = useState(
    () => DEVELOPMENTS.find((d) => d.slug === defaultDevelopment || d.name === defaultDevelopment)?.name ?? '',
  );
  const [slot, setSlot] = useState('');
  const [dateLabel, setDateLabel] = useState('');
  const [note, setNote] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  // The summary lists what was wrong at the last submit; fixed items are struck through, not removed.
  const [submitted, setSubmitted] = useState<Record<string, string>>({});
  const [state, setState] = useState<ButtonState>('idle');
  const [success, setSuccess] = useState<EnquiryResult['summary'] | null>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const id = (f: string) => `${idPrefix}-${f}`;

  const check = (field: string, value: string | boolean) => {
    const msg = validate(field, value);
    setErrors((prev) => {
      const next = { ...prev };
      if (msg) next[field] = msg;
      else delete next[field];
      return next;
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const all: Record<string, string> = {};
    (
      [
        ['name', name],
        ['phone', phone],
        ['email', email],
        ['development', development],
        ['slot', slot],
        ['consent', consent],
      ] as Array<[string, string | boolean]>
    ).forEach(([f, v]) => {
      const msg = validate(f, v);
      if (msg) all[f] = msg;
    });
    if (Object.keys(all).length) {
      setErrors(all);
      setSubmitted(all);
      setState('error');
      window.setTimeout(() => {
        summaryRef.current?.focus();
        setState('idle');
      }, 50);
      return;
    }

    setState('loading');
    const fd = new FormData(e.currentTarget);
    fd.set('development', development);
    fd.set('slot', slot);
    fd.set('dateLabel', dateLabel);
    const res = await submitEnquiry(fd);
    if (!res.ok) {
      setErrors(res.errors ?? {});
      setSubmitted(res.errors ?? {});
      setState('error');
      window.setTimeout(() => {
        summaryRef.current?.focus();
        setState('idle');
      }, 50);
      return;
    }
    setErrors({});
    setSubmitted({});
    setState('success');
    window.setTimeout(() => {
      setSuccess(res.summary ?? null);
      window.setTimeout(() => successRef.current?.focus(), 60);
    }, 500);
  };

  const errorEntries = Object.entries(submitted);
  const openCount = errorEntries.filter(([k]) => errors[k]).length;
  const selectedDev = DEVELOPMENTS.find((d) => d.name === success?.development);

  return (
    <AnimatePresence mode="wait" initial={false}>
      {success ? (
        <m.div
          key="success"
          ref={successRef}
          tabIndex={-1}
          className={styles.success}
          role="status"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: SETTLE }}
        >
          <span className="t-meta accent">Request received</span>
          <h3 className={`t-h3 ${styles.successTitle}`}>
            Thank you, {success.name}. We will call to confirm your visit to {success.development}
            {success.dateLabel ? `, ${success.dateLabel}` : ''} at {success.slot}.
          </h3>
          <p className="t-body muted">{enquiry.replyNote} No follow-up beyond this visit confirmation.</p>
          <div className={styles.successActions}>
            <Button variant="outline" onClick={() => setSuccess(null)} arrow={false}>
              Send another request
            </Button>
            {selectedDev ? (
              <Button href={`/developments/${selectedDev.slug}`} variant="text">
                Read about {selectedDev.name}
              </Button>
            ) : null}
          </div>
        </m.div>
      ) : (
        <m.form
          key="form"
          className={styles.form}
          onSubmit={handleSubmit}
          noValidate
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.3 } }}
          aria-describedby={errorEntries.length ? id('summary') : undefined}
        >
          <AnimatePresence>
            {errorEntries.length > 0 ? (
              <m.div
                ref={summaryRef}
                id={id('summary')}
                tabIndex={-1}
                role="alert"
                className={styles.summary}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4, ease: SETTLE }}
              >
                <span className={styles.summaryTitle}>
                  {openCount === 0
                    ? 'All details look right — send when ready'
                    : openCount === 1
                      ? 'One detail needs attention'
                      : `${openCount} details need attention`}
                </span>
                <ul>
                  {errorEntries.map(([k, msg]) => (
                    <li key={k} className={errors[k] ? undefined : styles.resolved}>
                      <a href={`#${id(k)}`} className="u-link-static">
                        {msg}
                      </a>
                    </li>
                  ))}
                </ul>
              </m.div>
            ) : null}
          </AnimatePresence>

          <fieldset className={styles.group} id={id('development')} tabIndex={-1}>
            <legend className={styles.legend}>
              <span className="t-mono accent">01</span> Which building would you like to see?
            </legend>
            <div className={styles.devGrid}>
              {DEVELOPMENTS.map((d) => (
                <label key={d.slug} className={`${styles.devTile} ${development === d.name ? styles.devTileOn : ''}`}>
                  <input
                    type="radio"
                    name="development"
                    value={d.name}
                    checked={development === d.name}
                    onChange={() => {
                      setDevelopment(d.name);
                      check('development', d.name);
                    }}
                    className="sr-only"
                  />
                  <span className={styles.devName}>{d.name}</span>
                  <span className={styles.devCity}>{d.city}</span>
                </label>
              ))}
            </div>
            {errors.development ? <span className={styles.error}>{errors.development}</span> : null}
          </fieldset>

          <fieldset className={styles.group} id={id('slot')} tabIndex={-1}>
            <legend className={styles.legend}>
              <span className="t-mono accent">02</span> When suits you?
            </legend>
            {showCalendar ? <VisitCalendar value={dateLabel} onChange={setDateLabel} /> : null}
            <div className={styles.slotRow} role="radiogroup" aria-label={enquiry.slotsLabel}>
              <span className={styles.slotLabel}>{enquiry.slotsLabel}</span>
              {enquiry.slots.map((s) => (
                <button
                  key={s}
                  type="button"
                  role="radio"
                  aria-checked={slot === s}
                  className={`${styles.slot} ${slot === s ? styles.slotOn : ''}`}
                  onClick={() => {
                    setSlot(s);
                    check('slot', s);
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
            {errors.slot ? <span className={styles.error}>{errors.slot}</span> : null}
          </fieldset>

          <fieldset className={styles.group}>
            <legend className={styles.legend}>
              <span className="t-mono accent">03</span> How should we reach you?
            </legend>
            <div className={styles.rowTwo}>
              <Field id={id('name')} name="name" label="Full name" value={name} error={errors.name} autoComplete="name" onChange={setName} onBlur={() => check('name', name)} />
              <Field
                id={id('phone')}
                name="phone"
                type="tel"
                label="Mobile number"
                hint="+91, ten digits"
                value={phone}
                error={errors.phone}
                autoComplete="tel"
                inputMode="tel"
                onChange={setPhone}
                onBlur={() => check('phone', phone)}
              />
            </div>
            <div className={styles.rowTwo}>
              <Field id={id('email')} name="email" type="email" label="Email (optional)" value={email} error={errors.email} autoComplete="email" onChange={setEmail} onBlur={() => check('email', email)} />
              <Field id={id('note')} name="note" label={enquiry.notePlaceholder} value={note} onChange={setNote} onBlur={() => {}} />
            </div>
          </fieldset>

          <div className={styles.consentRow} id={id('consent')}>
            <label className={styles.consent}>
              <input
                type="checkbox"
                name="consent"
                checked={consent}
                onChange={(e) => {
                  setConsent(e.target.checked);
                  check('consent', e.target.checked);
                }}
                className={styles.checkbox}
                aria-invalid={Boolean(errors.consent)}
              />
              <span>
                {enquiry.consentLabel}{' '}
                <TLink href="/privacy" className="u-link-static">
                  Privacy notice
                </TLink>
              </span>
            </label>
            {errors.consent ? <span className={styles.error}>{errors.consent}</span> : null}
          </div>

          <div className={styles.submitRow}>
            <Button type="submit" variant="solid" state={state}>
              {enquiry.submitLabel}
            </Button>
            <span className="t-small muted">{enquiry.replyNote}</span>
          </div>

          <a href={`tel:${brand.phoneShort}`} className={styles.call}>
            Prefer to talk? Call {brand.phone}
          </a>
        </m.form>
      )}
    </AnimatePresence>
  );
}
