# SpecialtyIcon

Line icons for medical specialties, drawn for Notedoc: general practice, cardiology, pediatrics,
gynecology, urology, dentistry, vaccines and allergies. They use a 20×20 grid with a 1.25 stroke,
take the current text color and are hidden from assistive tech: name the element that holds them.

## Usage

```tsx
import { SpecialtyIcon } from '@inzumer/ui-library';

<SpecialtyIcon specialty="cardiology" className="size-5 text-(--text-link)" />;
```

## Props

- `specialty` — one of `SPECIALTIES` (`general-practice`, `cardiology`, `pediatrics`, `gynecology`,
  `urology`, `dentistry`, `vaccines`, `allergies`)
- Any SVG prop (`width`, `height`, `className`, `style`)

## Notes

- For interface icons use `Icon` with the Material ids; these are only for specialties.
