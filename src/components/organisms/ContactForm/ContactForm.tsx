import { cn, idAttributes } from '@utils';
import { useId, useRef, useState, type FormEvent } from 'react';
import { Button } from '@components/atoms/Button';
import { formFieldsStyles } from '@components/atoms/Field';
import { Input } from '@components/atoms/Input';
import { RichText } from '@components/atoms/RichText';
import { Textarea } from '@components/atoms/Textarea';
import { Dropdown } from '@components/molecules/Dropdown';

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

export interface ContactFormCategoryOption {
  value: string;
  label: string;
  track?: string;
}

export interface ContactFormCategory {
  label: string;
  placeholder: string;
  error: string;
  options: ContactFormCategoryOption[];
}

export interface ContactFormProps {
  labels: ContactFormLabels;
  reasons: ContactFormReason[];
  category?: ContactFormCategory;
  email: string;
  titleAs?: 'h2' | 'h3';
  submitId?: string;
  submitTrack?: string;
  fieldTracks?: Partial<Record<'name' | 'email' | 'category' | 'reason' | 'message', string>>;
  className?: string;
  onSend?: (url: string) => void;
}

export const ContactForm = ({
  labels,
  reasons,
  category,
  email,
  titleAs = 'h2',
  submitId,
  submitTrack,
  fieldTracks = {},
  className,
  onSend = (url) => window.location.assign(url),
}: ContactFormProps) => {
  const id = useId();
  const categoryRef = useRef<HTMLButtonElement>(null);
  const reasonRef = useRef<HTMLButtonElement>(null);
  const [categoryValue, setCategoryValue] = useState('');
  const [categoryMissing, setCategoryMissing] = useState(false);
  const [reasonValue, setReasonValue] = useState('');
  const [reasonMissing, setReasonMissing] = useState(false);

  const chooseCategory = (value: string) => {
    setCategoryValue(value);
    setCategoryMissing(false);
  };

  const chooseReason = (value: string) => {
    setReasonValue(value);
    setReasonMissing(false);
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const missingCategory = Boolean(category) && !categoryValue;
    const missingReason = !reasonValue;

    setCategoryMissing(missingCategory);
    setReasonMissing(missingReason);
    if (missingCategory || missingReason) {
      (missingCategory ? categoryRef : reasonRef).current?.focus();

      return;
    }

    const data = new FormData(event.currentTarget);
    const field = (name: string) => String(data.get(name)).trim();
    const reason = reasons.find(({ value }) => value === field('reason'));
    const categoryLabel = category?.options.find(({ value }) => value === categoryValue)?.label;
    const query = new URLSearchParams({
      subject: [reason?.label ?? labels.title, categoryLabel, field('name')]
        .filter(Boolean)
        .join(' · '),
      body: `${field('message')}\n\n${field('name')} · ${field('email')}`,
    });

    onSend(`mailto:${reason?.email ?? email}?${query.toString().replace(/\+/g, '%20')}`);
  };

  return (
    <form
      aria-labelledby={`${id}-title`}
      onSubmit={onSubmit}
      className={cn(formFieldsStyles, className)}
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
      {category && (
        <Dropdown
          ref={categoryRef}
          id={`${id}-category`}
          {...idAttributes(undefined, fieldTracks.category)}
          name="category"
          label={category.label}
          placeholder={category.placeholder}
          options={category.options.map(({ value, label, track }) => ({
            value,
            label,
            ...(track && { track }),
          }))}
          value={categoryValue}
          onChange={chooseCategory}
          {...(categoryMissing ? { error: category.error } : {})}
          required
        />
      )}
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
