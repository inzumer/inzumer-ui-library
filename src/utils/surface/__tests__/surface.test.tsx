import {
  Accordion,
  Badge,
  Banner,
  Card,
  Chip,
  ListItem,
  Showcase,
  Table,
  type FrameProps,
  type SurfaceProps,
} from '@/index';
import { render } from '@testing-library/react';
import type { ReactElement } from 'react';
import { describe, expect, it } from 'vitest';
import { surfaceStyles } from '../surface';

const FRAME: FrameProps = { border: 'strong', elevation: 'overlay', radius: 'sm' };
const SURFACE: SurfaceProps = { ...FRAME, background: 'tertiary' };
const FRAME_CLASSES = ['border', 'border-(--border-strong)', 'elevation-overlay', 'rounded-sm'];
const BARE: FrameProps = { border: 'none', elevation: 'none', radius: 'none' };

const framed: [string, (props: FrameProps) => ReactElement][] = [
  ['Accordion', (props) => <Accordion summary="Title" {...props} />],
  ['Badge', (props) => <Badge {...props}>New</Badge>],
  ['Banner', (props) => <Banner title="Title" {...props} />],
  ['Card', (props) => <Card {...props} />],
  ['Chip', (props) => <Chip {...props}>Sweet</Chip>],
  ['ListItem', (props) => <ListItem title="Title" {...props} />],
  ['Showcase', (props) => <Showcase title="Title" {...props} />],
  ['Table', (props) => <Table {...props} />],
];

const surfaces: [string, (props: SurfaceProps) => ReactElement][] = [
  ['Accordion', (props) => <Accordion summary="Title" {...props} />],
  ['Card', (props) => <Card {...props} />],
  ['ListItem', (props) => <ListItem title="Title" {...props} />],
  ['Table', (props) => <Table {...props} />],
];

describe('surfaceStyles', () => {
  it('should add nothing without props', () => {
    expect(surfaceStyles({})).toBe('');
  });

  it.each(framed)('should set the frame of %s', (_name, build) => {
    const { container } = render(build(FRAME));

    expect(container.firstChild).toHaveClass(...FRAME_CLASSES);
    expect(container.firstChild).not.toHaveAttribute('border');
  });

  it.each(framed)('should remove the frame of %s', (_name, build) => {
    const { container } = render(build(BARE));

    expect(container.firstChild).toHaveClass('border-0', 'shadow-none', 'rounded-none');
    expect(container.firstChild).not.toHaveClass('elevation-card');
  });

  it.each(surfaces)('should set the background of %s', (_name, build) => {
    const { container } = render(build(SURFACE));

    expect(container.firstChild).toHaveClass('bg-(--surface-tertiary)');
  });
});
