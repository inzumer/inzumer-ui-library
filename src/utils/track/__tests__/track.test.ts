import { describe, expect, it } from 'vitest';
import { isTrackPart, pageFromPath, trackerFor, trackName } from '../track';

const routes = {
  '/': 'home',
  '/plans': 'plans',
  '/legal/privacy': 'legal-privacy',
  '/history/:id': 'history-detail',
};

const options = { routes, locales: ['es', 'en', 'it'] };

describe('isTrackPart', () => {
  it('accepts lowercase kebab case only', () => {
    expect(isTrackPart('descarga-android')).toBe(true);
    expect(isTrackPart('step2')).toBe(true);
    expect(isTrackPart('Descarga')).toBe(false);
    expect(isTrackPart('two words')).toBe(false);
    expect(isTrackPart('a.b')).toBe(false);
    expect(isTrackPart('-start')).toBe(false);
    expect(isTrackPart('')).toBe(false);
  });
});

describe('trackName', () => {
  it('joins page, section, component and action with dots', () => {
    expect(trackName('home', 'hero', 'button', 'descarga-android')).toBe(
      'home.hero.button.descarga-android',
    );
  });

  it('throws naming the wrong part, without echoing its value', () => {
    expect(() => trackName('home', 'Hero', 'button', 'x')).toThrow('Invalid tracking section');
    expect(() => trackName('home', 'hero', 'button', 'ana@mail.com')).toThrow(
      /^Invalid tracking action: use lowercase kebab case/,
    );
  });
});

describe('pageFromPath', () => {
  it('reads the page from the route map', () => {
    expect(pageFromPath('/', options)).toBe('home');
    expect(pageFromPath('/plans', options)).toBe('plans');
    expect(pageFromPath('/legal/privacy', options)).toBe('legal-privacy');
  });

  it('ignores the locale prefix, trailing slash, query, hash and .html', () => {
    expect(pageFromPath('/en/', options)).toBe('home');
    expect(pageFromPath('/en/plans/', options)).toBe('plans');
    expect(pageFromPath('/it/plans?ref=mail#top', options)).toBe('plans');
    expect(pageFromPath('/plans.html', options)).toBe('plans');
    expect(pageFromPath('/es/plans/index.html', options)).toBe('plans');
    expect(pageFromPath('https://notedoc.example/EN/Plans', options)).toBe('plans');
  });

  it('matches dynamic segments without exposing them', () => {
    expect(pageFromPath('/history/3f2a-9b', options)).toBe('history-detail');
  });

  it('gives the fallback for unknown paths', () => {
    expect(pageFromPath('/nope', options)).toBe('unknown');
    expect(pageFromPath('/plans/extra', options)).toBe('unknown');
    expect(pageFromPath('/nope', { ...options, fallback: 'not-found' })).toBe('not-found');
  });

  it('treats a path without known locales as is', () => {
    expect(pageFromPath('/en/plans', { routes })).toBe('unknown');
  });

  it('throws when the route map gives an invalid page name', () => {
    expect(() => pageFromPath('/', { routes: { '/': 'Home Page' } })).toThrow(
      'Invalid tracking page',
    );
  });
});

describe('trackerFor', () => {
  it('builds names for the page of the path', () => {
    const track = trackerFor('/en/plans', options);

    expect(track('nav', 'link', 'contact')).toBe('plans.nav.link.contact');
    expect(track('cookies', 'button', 'accept')).toBe('plans.cookies.button.accept');
    expect(() => track('nav', 'link', 'Contact')).toThrow('Invalid tracking action');
  });
});
