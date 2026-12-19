'use client';
import { useEffect, useRef, useState } from 'react';
import styles from './consent.module.css';
import { syncMeasurement } from '@/lib/dev-measurement';
import { observe, persist, type Choice } from '@/lib/consent';
export function CookieSettings({
  locale,
  copy: t,
}: {
  locale: 'vi' | 'en';
  copy: Record<
    | 'title'
    | 'body'
    | 'link'
    | 'record'
    | 'essential'
    | 'prefs'
    | 'analytics'
    | 'accept'
    | 'reject'
    | 'custom'
    | 'save'
    | 'close'
    | 'error',
    string
  >;
}) {
  const [choice, setChoice] = useState<Choice | null | undefined>(undefined);
  const [closed, close] = useState(false);
  const [error, setError] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  function open(from: HTMLElement) {
    opener.current = from;
    setError(false);
    dialog.current?.showModal();
  }
  function receive(c: Choice | null, failed = false) {
    setChoice(c);
    setError(failed);
    if (!failed) {
      close(false);
      dialog.current?.close();
    }
  }
  useEffect(() => {
    const trigger = document.querySelector<HTMLButtonElement>(
      '[data-cookie-settings]',
    );
    const show = () => {
      if (trigger) open(trigger);
    };
    if (trigger) {
      trigger.hidden = false;
      trigger.addEventListener('click', show);
    }
    const stop = observe((c) => {
      syncMeasurement(c);
      receive(c);
    });
    return () => {
      stop();
      trigger?.removeEventListener('click', show);
    };
  }, []);
  function save(p: boolean, a: boolean) {
    if (!persist(p, a)) setError(true);
    else dialog.current?.close();
  }
  const actions = (
    <>
      <button type="button" onClick={() => save(true, true)}>
        {t.accept}
      </button>
      <button type="button" onClick={() => save(false, false)}>
        {t.reject}
      </button>
    </>
  );
  const info = (
    <p>
      {t.body} <a href={'/' + locale + '/cookie-policy'}>{t.link}</a>
    </p>
  );
  const failure = error && <p role="alert">{t.error}</p>;
  return (
    <>
      {choice === null && !closed && (
        <section aria-label={t.title} className={styles.panel} data-consent="">
          <header>
            <h2>{t.title}</h2>
            <button aria-label={t.close} onClick={() => close(true)}>
              ×
            </button>
          </header>
          {info}
          {failure}
          <div className={styles.actions}>
            {actions}
            <button onClick={(e) => open(e.currentTarget)}>{t.custom}</button>
          </div>
        </section>
      )}
      <dialog
        ref={dialog}
        className={styles.panel}
        aria-labelledby="consent-title"
        onClose={() => {
          dialog.current?.querySelector('form')?.reset();
          opener.current?.focus();
        }}
      >
        <header>
          <h2 id="consent-title">{t.title}</h2>
          <button aria-label={t.close} onClick={() => dialog.current?.close()}>
            ×
          </button>
        </header>
        {info}
        <p className="break-words">{t.record}</p>
        <form
          key={choice?.time ?? 0}
          onSubmit={(e) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget);
            save(data.has('preferences'), data.has('analytics'));
          }}
        >
          <label>
            <input type="checkbox" checked disabled />
            {t.essential}
          </label>
          <label>
            <input
              type="checkbox"
              name="preferences"
              defaultChecked={choice?.preferences ?? false}
            />
            {t.prefs}
          </label>
          <label>
            <input
              type="checkbox"
              name="analytics"
              defaultChecked={choice?.analytics ?? false}
            />
            {t.analytics}
          </label>
          {failure}
          <div className={styles.actions}>
            {actions}
            <button type="submit">{t.save}</button>
          </div>
        </form>
      </dialog>
    </>
  );
}
