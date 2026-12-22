# Objective
Add a reusable Skeleton component and improve the email input suggestion experience.

# Scope
Create the Skeleton atom with responsive placeholder shapes, animation control, accessible loading semantics, consumer className support, stories, tests, and package exports. Increase EmailInput suggestion spacing and consolidate its interactive Storybook example under Atoms/Input.

# Affected Components
New: atoms/Skeleton. Update: atoms/Input stories, molecules/EmailInput dropdown spacing and remove its duplicate story. Update atom barrel, package subpath, tsup entry, and changeset. Calendar and Avatar are out of scope.

# API Changes
Skeleton accepts width, height, shape, animation, label, and className. EmailInput keeps its existing API; its suggestion popover is spaced 8px from the field.

# Accessibility Considerations
Skeleton exposes an optional loading status and supports decorative mode. EmailInput keeps its keyboard-operable listbox and interaction story.

# Performance Considerations
Use native React and CSS only; no new dependencies.

# Mobile/WebView Considerations
Skeleton remains responsive through consumer-controlled dimensions. EmailInput suggestions stay aligned to the field with a consistent 8px gap.

# Implementation Strategy
1. Add Skeleton atom, styles, stories, README, and colocated tests.
2. Add the public barrel, package subpath, and build entry.
3. Set EmailInput suggestion spacing and move its interactive story to Atoms/Input.
4. Add a changeset and prepare the PR description.

# Testing Strategy
A colocated Skeleton test file covers accessible status, dimensions, and decorative mode. Validate typecheck, lint, package build, and Storybook build; run tests when requested.

# Risks
Skeleton background visibility depends on the active theme's surface token. The story examples use explicit content layouts to make the loading placeholders easy to inspect.

# Rollback Strategy
Remove the Skeleton folder and its package/barrel/build entries, restore the EmailInput story and spacing, and remove the changeset.

# Definition of Done
Skeleton compiles, is exported from root and subpath entrypoints, includes visible stories/docs/tests, EmailInput has one interactive story under Input, and Storybook builds for review.
