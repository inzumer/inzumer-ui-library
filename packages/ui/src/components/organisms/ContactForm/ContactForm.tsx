import { Button, Dropdown, Input, RichText, Textarea } from '@components';
import { cn, idAttributes } from '@utils';
import { useId, useRef, useState, type FormEvent } from 'react';

export interface ContactFormLabels {
  title: string;
  name: string;
  namePlaceholder?: string;
  email: string;
  emailPlaceholder?: string;
  reason: string;
  reasonPlaceholder: string;
  reasonError: string;
  message: string;
  messagePlaceholder?: string;
  hint?: string;
  submit: string;
}

export interface ContactFormReason {
  value: string;
  label: string;
  email?: string;
  track?: string;
}

export interface ContactFormProps {
  labels: ContactFormLabels;
  reasons: ContactFormReason[];
  email: string;
  titleAs?: 'h2' | 'h3';
  submitId?: string;
  submitTrack?: string;
  fieldTracks?: Partial<Record<'name' | 'email' | 'reason' | 'message', string>>;
  className?: string;
  onSend?: (url: string) => void;
}

/** Contact form that opens the visitor's mail app with the message, addressed to the team of the chosen reason. */
export const ContactForm = ({
  labels,
  reasons,
  email,
  titleAs = 'h2',
  submitId,
  submitTrack,
  fieldTracks = {},
  className,
  onSend = (url) => window.location.assign(url),
}: ContactFormProps) => {
  const id = useId();
  const reasonRef = useRef<HTMLButtonElement>(null);
  const [reasonValue, setReasonValue] = useState('');
  const [reasonMissing, setReasonMissing] = useState(false);

  const chooseReason = (value: string) => {
    setReasonValue(value);
    setReasonMissing(false);
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!reasonValue) {
      setReasonMissing(true);
      reasonRef.current?.focus();

      return;
    }

    const data = new FormData(event.currentTarget);
    const field = (name: string) => String(data.get(name)).trim();
    const reason = reasons.find(({ value }) => value === field('reason'));
    const query = new URLSearchParams({
      subject: `${reason?.label ?? labels.title} · ${field('name')}`,
      body: `${field('message')}\n\n${field('name')} · ${field('email')}`,
    });

    onSend(`mailto:${reason?.email ?? email}?${query.toString().replace(/\+/g, '%20')}`);
  };

  return (
    <form
      aria-labelledby={`${id}-title`}
      onSubmit={onSubmit}
      className={cn('flex flex-col gap-4', className)}
    >
      <RichText as={titleAs} id={`${id}-title`} variant="s1" className="font-semibold">
        {labels.title}
      </RichText>
      <Input
        id={`${id}-name`}
        {...idAttributes(undefined, fieldTracks.name)}
        name="name"
        label={labels.name}
        placeholder={labels.namePlaceholder}
        autoComplete="name"
        required
      />
      <Input
        id={`${id}-email`}
        {...idAttributes(undefined, fieldTracks.email)}
        name="email"
        type="email"
        label={labels.email}
        placeholder={labels.emailPlaceholder}
        autoComplete="email"
        required
      />
      <Dropdown
        ref={reasonRef}
        id={`${id}-reason`}
        {...idAttributes(undefined, fieldTracks.reason)}
        name="reason"
        label={labels.reason}
        placeholder={labels.reasonPlaceholder}
        options={reasons.map(({ value, label, track }) => ({
          value,
          label,
          ...(track && { track }),
        }))}
        value={reasonValue}
        onChange={chooseReason}
        {...(reasonMissing ? { error: labels.reasonError } : {})}
        required
      />
      <Textarea
        id={`${id}-message`}
        {...idAttributes(undefined, fieldTracks.message)}
        name="message"
        label={labels.message}
        placeholder={labels.messagePlaceholder}
        {...(labels.hint ? { hint: labels.hint } : {})}
        rows={4}
        required
      />
      <Button
        {...idAttributes(submitId, submitTrack)}
        type="submit"
        size="lg"
        fullWidth
        className="mt-2"
      >
        {labels.submit}
      </Button>
    </form>
  );
};
