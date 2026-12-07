import { Button, Input, RichText, Select, Textarea } from '@components';
import { cn, idAttributes } from '@utils';
import { useId, type FormEvent } from 'react';

export interface ContactFormLabels {
  title: string;
  name: string;
  namePlaceholder?: string;
  email: string;
  emailPlaceholder?: string;
  reason: string;
  reasonPlaceholder: string;
  message: string;
  messagePlaceholder?: string;
  hint?: string;
  submit: string;
}

export interface ContactFormReason {
  value: string;
  label: string;
  email?: string;
}

export interface ContactFormProps {
  labels: ContactFormLabels;
  reasons: ContactFormReason[];
  email: string;
  titleAs?: 'h2' | 'h3';
  submitId?: string;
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
  className,
  onSend = (url) => window.location.assign(url),
}: ContactFormProps) => {
  const id = useId();

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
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
        name="name"
        label={labels.name}
        placeholder={labels.namePlaceholder}
        autoComplete="name"
        required
      />
      <Input
        id={`${id}-email`}
        name="email"
        type="email"
        label={labels.email}
        placeholder={labels.emailPlaceholder}
        autoComplete="email"
        required
      />
      <Select id={`${id}-reason`} name="reason" label={labels.reason} defaultValue="" required>
        <option value="" disabled>
          {labels.reasonPlaceholder}
        </option>
        {reasons.map(({ value, label }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </Select>
      <Textarea
        id={`${id}-message`}
        name="message"
        label={labels.message}
        placeholder={labels.messagePlaceholder}
        {...(labels.hint ? { hint: labels.hint } : {})}
        rows={4}
        required
      />
      <Button {...idAttributes(submitId)} type="submit" size="lg" fullWidth className="mt-2">
        {labels.submit}
      </Button>
    </form>
  );
};
