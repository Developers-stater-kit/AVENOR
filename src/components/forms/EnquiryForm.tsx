'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { DEVELOPMENTS, SITE_CONTENT } from '@/utils/data-content';
import { submitEnquiry, type EnquiryResult } from '@/app/actions';
import { Button, type ButtonState } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { VisitCalendar } from './VisitCalendar';
import styles from './Forms.module.css';

interface EnquiryFormProps {
  surface?: 'light' | 'dark';
  showCalendar?: boolean;
  defaultDevelopment?: string;
}

export function EnquiryForm({
  surface = 'dark',
  showCalendar = false,
  defaultDevelopment = 'Antara',
}: EnquiryFormProps) {
  const { enquiry, brand } = SITE_CONTENT;
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [development, setDevelopment] = useState(defaultDevelopment);
  const [slot, setSlot] = useState('11:30');
  const [dateLabel, setDateLabel] = useState('9 January 2027');
  const [note, setNote] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [btnState, setBtnState] = useState<ButtonState>('idle');
  const [success, setSuccess] = useState<EnquiryResult['summary'] | null>(null);
  const [mobileStep, setMobileStep] = useState<1 | 2>(1);
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const validateField = (field: string, value: string | boolean) => {
    const next = { ...errors };
    if (field === 'name') {
      if (!String(value).trim()) next.name = 'Enter your full name';
      else delete next.name;
    }
    if (field === 'phone') {
      const digits = String(value).replace(/^\s*\+91[\s-]*/, '').replace(/[\s-]/g, '');
      if (!/^\d{10}$/.test(digits)) next.phone = 'Enter a 10-digit mobile number';
      else delete next.phone;
    }
    if (field === 'email') {
      const val = String(value).trim();
      if (val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        next.email = 'Add the part after @, like example.com';
      } else delete next.email;
    }
    if (field === 'development') {
      if (!String(value)) next.development = 'Choose a development';
      else delete next.development;
    }
    if (field === 'slot') {
      if (!String(value)) next.slot = 'Choose a visit time';
      else delete next.slot;
    }
    if (field === 'consent') {
      if (!value) next.consent = 'Needed to reply to you';
      else delete next.consent;
    }
    setErrors(next);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setBtnState('loading');
    const fd = new FormData(e.currentTarget);
    fd.set('slot', slot);
    fd.set('dateLabel', dateLabel);

    const res = await submitEnquiry(fd);
    if (!res.ok) {
      setErrors(res.errors ?? {});
      setBtnState('error');
      window.setTimeout(() => {
        summaryRef.current?.focus();
        setBtnState('idle');
      }, 60);
      return;
    }

    setErrors({});
    setBtnState('success');
    window.setTimeout(() => {
      setSuccess(res.summary ?? null);
      successRef.current?.focus();
    }, 350);
  };

  if (success) {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        aria-live="polite"
        className={styles.successPanel}
      >
        <span className={styles.successKicker}>
          <Icon name="check" size={16} />
          <span>Request received</span>
        </span>
        <h3 className={styles.successTitle}>
          Thank you, {success.name}. We will call on Friday to confirm {success.dateLabel} at{' '}
          {success.slot}.
        </h3>
        <p className="t-body" style={{ color: 'var(--color-travertine)' }}>
          Enquiry noted for {success.development}. No follow-up beyond this visit confirmation.
        </p>
        <div className={styles.successActions}>
          <Button variant="secondary" surface="dark" onClick={() => setSuccess(null)}>
            Submit another request
          </Button>
          <Button href="/developments/antara#location" variant="text" surface="dark">
            Directions to Antara
          </Button>
        </div>
      </div>
    );
  }

  const errorEntries = Object.entries(errors);

  return (
    <form
      className={`${styles.form} ${surface === 'dark' ? styles.dark : ''}`.trim()}
      onSubmit={handleSubmit}
      noValidate
    >
      {errorEntries.length > 0 ? (
        <div ref={summaryRef} tabIndex={-1} className={styles.errorSummary} role="alert">
          <div className={styles.errorSummaryTitle}>
            <Icon name="alert" size={16} />
            <span>
              {errorEntries.length === 1
                ? 'One field needs attention'
                : `${errorEntries.length} fields need attention`}
            </span>
          </div>
          <ul className={styles.errorSummaryList}>
            {errorEntries.map(([key, msg]) => (
              <li key={key}>
                <a href={`#field-${key}`}>{msg}</a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className={styles.rowTwo}>
        <div className={styles.field}>
          <label htmlFor="field-name" className={styles.label}>
            Full name
          </label>
          <input
            id="field-name"
            name="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onBlur={() => validateField('name', name)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'err-name' : undefined}
            className={`${styles.input} ${errors.name ? styles.inputError : ''}`.trim()}
          />
          {errors.name ? (
            <span id="err-name" className={styles.errorMsg}>
              <Icon name="alert" size={14} /> {errors.name}
            </span>
          ) : null}
        </div>

        <div className={styles.field}>
          <label htmlFor="field-phone" className={styles.label}>
            Mobile number
          </label>
          <input
            id="field-phone"
            name="phone"
            type="tel"
            placeholder="+91 98000 00000"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            onBlur={() => validateField('phone', phone)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'err-phone' : undefined}
            className={`${styles.input} ${errors.phone ? styles.inputError : ''}`.trim()}
          />
          {errors.phone ? (
            <span id="err-phone" className={styles.errorMsg}>
              <Icon name="alert" size={14} /> {errors.phone}
            </span>
          ) : null}
        </div>
      </div>

      <div className={styles.rowTwo}>
        <div className={styles.field}>
          <label htmlFor="field-email" className={styles.label}>
            Email (optional)
          </label>
          <input
            id="field-email"
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => validateField('email', email)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'err-email' : undefined}
            className={`${styles.input} ${errors.email ? styles.inputError : ''}`.trim()}
          />
          {errors.email ? (
            <span id="err-email" className={styles.errorMsg}>
              <Icon name="alert" size={14} /> {errors.email}
            </span>
          ) : null}
        </div>

        <div className={styles.field}>
          <label htmlFor="field-development" className={styles.label}>
            Development
          </label>
          <select
            id="field-development"
            name="development"
            value={development}
            onChange={(e) => setDevelopment(e.target.value)}
            onBlur={() => validateField('development', development)}
            className={styles.select}
          >
            {DEVELOPMENTS.map((d) => (
              <option key={d.slug} value={d.name}>
                {d.name} · {d.city}
              </option>
            ))}
          </select>
        </div>
      </div>

      {showCalendar ? (
        <VisitCalendar value={dateLabel} onChange={setDateLabel} />
      ) : null}

      <div className={styles.slotGroup} id="field-slot">
        <span className={styles.label}>
          {showCalendar ? 'Select a time (IST)' : enquiry.slotsLabel}
        </span>
        <div className={styles.slotRow}>
          {enquiry.slots.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={slot === s}
              className={`${styles.slotBtn} ${slot === s ? styles.slotSelected : ''}`.trim()}
              onClick={() => {
                setSlot(s);
                validateField('slot', s);
              }}
            >
              {s}
            </button>
          ))}
        </div>
        {errors.slot ? (
          <span className={styles.errorMsg}>
            <Icon name="alert" size={14} /> {errors.slot}
          </span>
        ) : null}
      </div>

      <div className={styles.field}>
        <label htmlFor="field-note" className={styles.label}>
          {enquiry.notePlaceholder}
        </label>
        <input
          id="field-note"
          name="note"
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className={styles.input}
        />
      </div>

      <div className={styles.field} id="field-consent">
        <label className={styles.consentLabel}>
          <input
            type="checkbox"
            name="consent"
            checked={consent}
            onChange={(e) => {
              setConsent(e.target.checked);
              validateField('consent', e.target.checked);
            }}
            className={`${styles.checkbox} ${errors.consent ? styles.checkboxError : ''}`.trim()}
          />
          <span>
            {enquiry.consentLabel}{' '}
            <Link
              href="/privacy"
              style={{ textDecoration: 'underline', textUnderlineOffset: 3 }}
            >
              Privacy notice
            </Link>
          </span>
        </label>
        {errors.consent ? (
          <span className={styles.errorMsg}>
            <Icon name="alert" size={14} /> {errors.consent}
          </span>
        ) : null}
      </div>

      <div className={styles.submitRow}>
        <Button
          type="submit"
          variant="primary"
          surface={surface}
          state={btnState}
        >
          {enquiry.submitLabel}
        </Button>
        <span className={styles.replyNote}>{enquiry.replyNote}</span>
      </div>

      <a href={`tel:${brand.phoneShort}`} className={styles.mobileCallBtn} onClick={() => setMobileStep(mobileStep === 1 ? 2 : 1)}>
        <Icon name="phone" size={16} />
        <span>Call {brand.phoneShort}</span>
      </a>
    </form>
  );
}
