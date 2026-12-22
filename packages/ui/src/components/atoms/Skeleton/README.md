# Skeleton

A token-based placeholder for text, profile images, cards, and larger loading regions.

```tsx
<Skeleton shape="text" width="70%" className="max-w-sm bg-slate-200" />
<Skeleton width="100%" height={220} label="Loading article" />
```

Choose `shape` (`text`, `circle`, or `rectangle`), dimensions, and `animation`. Pass one or more utility classes through `className` to customize the appearance; consumer classes are merged after the default styles. Set `label` to an accessible loading status; omit it for decorative skeletons. Consumers control the placeholder layout.
