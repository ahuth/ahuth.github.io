'use client';

import clsx from 'clsx';
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from 'react';
import Link from '@/components/Link';
import {EMAIL, FORMSPREE_FORM_ID} from '@/config';

const interests = [
  {value: 'Technical advisory', label: 'Technical advisory'},
  {value: 'Engineering engagement', label: 'Engineering engagement'},
  {value: 'Something else', label: 'Something else'},
];

type Values = {
  name: string;
  email: string;
  interest: string;
  message: string;
};

type Field = keyof Values;
type Errors = Partial<Record<Field, string>>;
type Status = 'idle' | 'submitting' | 'success' | 'error';

const fieldOrder: Field[] = ['name', 'email', 'interest', 'message'];

const emptyValues: Values = {name: '', email: '', interest: '', message: ''};

function validate(values: Values): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  }
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address, like you@example.com.';
  }
  if (!values.interest) {
    errors.interest = 'Please choose what you’re interested in.';
  }
  if (!values.message.trim()) {
    errors.message = 'Please tell me a little about what you’re working on.';
  }
  return errors;
}

export default function ContactForm() {
  const [values, setValues] = useState<Values>(emptyValues);
  const [errors, setErrors] = useState<Errors>({});
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  // Move focus to the success message once it has rendered.
  useEffect(() => {
    if (status === 'success') {
      successRef.current?.focus();
    }
  }, [status]);

  // Without a form ID there's nowhere to send messages. The page's own email
  // link covers contact until one is configured.
  if (!FORMSPREE_FORM_ID) {
    return null;
  }

  function update(field: Field, value: string) {
    const next = {...values, [field]: value};
    setValues(next);
    // Once someone has tried to submit, keep errors in sync as they fix them.
    if (hasAttemptedSubmit) {
      setErrors(validate(next));
    }
  }

  function focusFirstError(nextErrors: Errors) {
    const first = fieldOrder.find((field) => nextErrors[field]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'submitting') {
      return;
    }

    setHasAttemptedSubmit(true);
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      focusFirstError(nextErrors);
      return;
    }

    setStatus('submitting');
    const data = new FormData(event.currentTarget);
    data.set('subject', `huth.me: ${values.interest} — ${values.name.trim()}`);

    try {
      const response = await fetch(
        `https://formspree.io/f/${FORMSPREE_FORM_ID}`,
        {
          method: 'POST',
          headers: {Accept: 'application/json'},
          body: data,
        },
      );

      if (response.ok) {
        setStatus('success');
        return;
      }

      const body = await response.json().catch(() => null);
      const serverErrors: Errors = {};
      for (const error of body?.errors ?? []) {
        if (fieldOrder.includes(error.field)) {
          serverErrors[error.field as Field] = error.message;
        }
      }
      if (Object.keys(serverErrors).length > 0) {
        setErrors(serverErrors);
        setStatus('idle');
        focusFirstError(serverErrors);
        return;
      }
      setStatus('error');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div className="border-accent border-l-2 pl-4">
        <h3 ref={successRef} tabIndex={-1} className="font-medium outline-none">
          Thanks, {values.name.trim().split(/\s+/)[0]}. Your message is on its
          way.
        </h3>
        <p className="text-muted mt-1">
          I’ll reply to <span className="text-ink">{values.email.trim()}</span>{' '}
          as soon as I can.
        </p>
      </div>
    );
  }

  const isSubmitting = status === 'submitting';

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={handleSubmit}
      aria-busy={isSubmitting}
      className="space-y-5"
    >
      <div className="grid gap-5 sm:grid-cols-2 sm:gap-4">
        <TextField
          name="name"
          label="Name"
          autoComplete="name"
          value={values.name}
          error={errors.name}
          onChange={(value) => update('name', value)}
        />
        <TextField
          name="email"
          label="Email address"
          type="email"
          autoComplete="email"
          value={values.email}
          error={errors.email}
          onChange={(value) => update('email', value)}
        />
      </div>

      <fieldset
        aria-describedby={errors.interest ? 'interest-error' : undefined}
      >
        <legend className="mb-1 font-medium">
          What are you interested in?
        </legend>
        <div className="flex flex-col gap-x-6 gap-y-1 sm:flex-row sm:flex-wrap">
          {interests.map((interest) => (
            <label
              key={interest.value}
              className="flex cursor-pointer items-center gap-2 py-0.5"
            >
              <input
                type="radio"
                name="interest"
                value={interest.value}
                checked={values.interest === interest.value}
                onChange={(event) => update('interest', event.target.value)}
                aria-describedby={
                  errors.interest ? 'interest-error' : undefined
                }
                className="accent-accent size-4"
              />
              {interest.label}
            </label>
          ))}
        </div>
        <FieldError id="interest-error">{errors.interest}</FieldError>
      </fieldset>

      <div>
        <label htmlFor="message" className="block font-medium">
          Tell me about what you’re working on and how I might help.
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={values.message}
          onChange={(event) => update('message', event.target.value)}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? 'message-error' : undefined}
          className={clsx(inputClassName, 'mt-1.5 resize-y')}
        />
        <FieldError id="message-error">{errors.message}</FieldError>
      </div>

      {/* Honeypot: Formspree silently drops submissions that fill this in. */}
      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{display: 'none'}}
      />

      {status === 'error' && (
        <p role="alert" className="border-danger text-danger border-l-2 pl-4">
          Something went wrong and your message wasn’t sent. Please try again,
          or email me at <Link href={`mailto:${EMAIL}`}>{EMAIL}</Link>.
        </p>
      )}

      <button
        type="submit"
        aria-disabled={isSubmitting}
        className={clsx(
          'bg-ink text-paper hover:bg-accent px-5 py-2 font-medium transition-colors',
          isSubmitting && 'cursor-progress opacity-70',
        )}
      >
        {isSubmitting ? 'Sending…' : 'Send message'}
      </button>
      <p aria-live="polite" className="sr-only">
        {isSubmitting ? 'Sending your message…' : ''}
      </p>
    </form>
  );
}

const inputClassName =
  'block w-full rounded-none border border-rule bg-field px-3 py-2 text-ink transition-colors hover:border-muted aria-invalid:border-danger';

type TextFieldProps = {
  name: 'name' | 'email';
  label: string;
  type?: 'text' | 'email';
  autoComplete: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
};

function TextField({
  name,
  label,
  type = 'text',
  autoComplete,
  value,
  error,
  onChange,
}: TextFieldProps) {
  const errorId = `${name}-error`;
  return (
    <div>
      <label htmlFor={name} className="block font-medium">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        spellCheck={type === 'email' ? false : undefined}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={clsx(inputClassName, 'mt-1.5')}
      />
      <FieldError id={errorId}>{error}</FieldError>
    </div>
  );
}

function FieldError({id, children}: {id: string; children?: ReactNode}) {
  if (!children) {
    return null;
  }
  return (
    <p id={id} className="text-danger mt-1.5">
      {children}
    </p>
  );
}
