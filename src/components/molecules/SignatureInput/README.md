# SignatureInput

A signature drawn with the finger, a pen or the mouse, or taken from a photo. The value is a PNG with
a transparent background, cropped to the ink, ready to place over a document.

## Usage

```tsx
import { SignatureInput } from '@inzumer/ui-library';

const [signature, setSignature] = useState<string | null>(null);

<SignatureInput
  label="Your signature"
  hint="Sign inside the box or upload a photo of your signature on white paper."
  labels={{
    empty: 'Sign here',
    signed: 'signature loaded',
    upload: 'Upload a photo',
    clear: 'Clear',
    unreadable: 'We could not find a signature in that image.',
  }}
  value={signature}
  onChange={setSignature}
/>;
```

## How it works

- `value` is a PNG data URL, or `null` without a signature. The parent owns it, so a saved signature
  shows by passing it back.
- `onChange` runs at the end of each stroke, with the whole signature.
- From a photo it keeps only the ink: the paper becomes transparent and the ink takes the text color.
  Works best with dark ink on plain white paper.
- The image is read in the browser. The component uploads nothing.
- The pad is always light, also in dark mode, because the signature ends on white paper.

## Accessibility

- Drawing needs a pointer, so **Upload a photo** gives the same result with the keyboard.
- The pad says if it is empty or signed. After clearing, the focus goes to the upload button.
- The page does not scroll while signing. Around the pad it does.

## Not a digital signature

It is only the drawing of a signature. It does not prove who signed or that the document did not
change, and by itself it has none of the legal effects of an electronic or digital signature.
