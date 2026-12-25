import { Button, buttonStyles } from '@components';
import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

describe('Button', () => {
  it('should render with default props', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByRole('button', { name: 'Click me' })).toBeInTheDocument();
  });

  it('should be disabled when the disabled prop is set', () => {
    render(<Button disabled>Disabled</Button>);
    expect(screen.getByRole('button')).toBeDisabled();
    expect(screen.getByRole('button')).toHaveClass('pointer-events-none', 'disabled-state');
  });

  it('should call onClick when clicked', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Click</Button>);
    await user.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('should not call onClick when disabled', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Click
      </Button>,
    );
    await user.click(screen.getByRole('button'));
    expect(onClick).not.toHaveBeenCalled();
  });

  it('should render the secondary variant', () => {
    render(<Button variant="secondary">Secondary</Button>);
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('should render every variant without throwing', () => {
    const variants = ['primary', 'secondary', 'ghost', 'destructive'] as const;
    for (const variant of variants) {
      const { unmount } = render(<Button variant={variant}>{variant}</Button>);
      expect(screen.getByRole('button', { name: variant })).toBeInTheDocument();
      unmount();
    }
  });

  it('should apply a custom className alongside its own classes', () => {
    render(<Button className="custom-class">Click me</Button>);
    expect(screen.getByRole('button')).toHaveClass('custom-class', 'inline-center');
  });

  it('should export buttonStyles for styling other elements', () => {
    expect(buttonStyles()).toBe(buttonStyles({ variant: 'primary', size: 'md' }));
  });

  it('should swap the corners when rounded', () => {
    const classes = buttonStyles({ rounded: true }).split(' ');
    expect(classes).toContain('rounded-full');
    expect(classes).not.toContain('rounded-md');
  });

  it('should line its text up with the edge it sits on', () => {
    const { rerender } = render(<Button edge="end">Remove</Button>);
    expect(screen.getByRole('button')).toHaveClass('-me-4', 'pe-4');

    rerender(<Button edge="start">Back</Button>);
    expect(screen.getByRole('button')).toHaveClass('-ms-4', 'ps-4');
    expect(screen.getByRole('button')).not.toHaveClass('-me-4');
  });

  it('should give every variant the same padding', () => {
    const paddingOf = (variant: 'primary' | 'secondary' | 'ghost' | 'destructive') =>
      buttonStyles({ variant, size: 'lg' })
        .split(' ')
        .filter((name) => /^(h|p[xytrblse]?)-/.test(name));
    expect(paddingOf('ghost')).toEqual(paddingOf('primary'));
    expect(paddingOf('ghost')).toEqual(paddingOf('secondary'));
    expect(paddingOf('ghost')).toEqual(paddingOf('destructive'));
  });

  it('should stretch when fullWidth is set', () => {
    render(<Button fullWidth>Wide</Button>);
    expect(screen.getByRole('button')).toHaveClass('w-full');
  });

  it('should let className win over its own classes', () => {
    render(<Button className="h-20">Tall</Button>);
    expect(screen.getByRole('button')).toHaveClass('h-20');
    expect(screen.getByRole('button')).not.toHaveClass('h-10');
  });

  it('should be busy, disabled and pulsing while loading', async () => {
    const onClick = vi.fn();
    render(
      <Button loading onClick={onClick}>
        Save
      </Button>,
    );
    const button = screen.getByRole('button', { name: 'Save' });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
    expect(button).not.toHaveClass('disabled-state');
    expect(button).toHaveClass('loading-state', 'opacity-80');
    await userEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });
});
