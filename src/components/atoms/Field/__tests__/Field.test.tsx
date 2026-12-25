import { Field, fieldAria, formFieldsStyles } from '@components';
import { render, screen } from '@testing-library/react';
import { cn } from '@utils';
import { describe, expect, it } from 'vitest';

describe('Field', () => {
  it('labels the control and shows the hint', () => {
    render(
      <Field id="name" label="Name" hint="As on your ID">
        <input id="name" {...fieldAria('name', { hint: 'As on your ID' })} />
      </Field>,
    );
    const input = screen.getByLabelText('Name');
    expect(input).toHaveAttribute('aria-describedby', 'name-hint');
    expect(input).not.toHaveAttribute('aria-invalid');
    expect(screen.getByText('As on your ID')).toHaveAttribute('id', 'name-hint');
  });

  it('shows the error instead of the hint', () => {
    render(
      <Field id="name" label="Name" hint="Hint" error="Required">
        <input id="name" {...fieldAria('name', { hint: 'Hint', error: 'Required' })} />
      </Field>,
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Required');
    expect(screen.queryByText('Hint')).not.toBeInTheDocument();
    expect(screen.getByLabelText('Name')).toHaveAttribute('aria-invalid', 'true');
  });

  it('can give the label an id for controls named with it', () => {
    render(
      <Field id="city" label="City" labelId="city-label">
        <button type="button" aria-labelledby="city-label">
          Madrid
        </button>
      </Field>,
    );
    expect(screen.getByRole('button', { name: 'City' })).toBeInTheDocument();
    expect(screen.getByText('City').closest('label')).toHaveAttribute('for', 'city');
  });

  it('keeps the space between fields when they go side by side', () => {
    const classes = cn(formFieldsStyles, 'grid grid-cols-2').split(' ');
    expect(classes).toEqual(expect.arrayContaining(['gap-5', 'grid', 'grid-cols-2']));
    expect(classes).not.toContain('flex');
  });

  it('leaves no gap between the label and its control, so both are one touch target', () => {
    render(
      <Field id="name" label="Name">
        <input id="name" />
      </Field>,
    );
    expect(screen.getByText('Name').closest('label')).toHaveClass('flex', '-mb-1.5', 'pb-1.5');
  });
});
