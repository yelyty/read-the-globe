import { describe, expect, it } from 'vitest';

import { htmlFile, localePath, pageUrl } from './pagePath';

describe('localePath', () => {
  it('leaves English unprefixed', () => {
    expect(localePath('/', 'en')).toBe('/');
    expect(localePath('/about', 'en')).toBe('/about');
  });

  it('prefixes the other languages, with the home page ending in a slash', () => {
    expect(localePath('/', 'cs')).toBe('/cs/');
    expect(localePath('/about', 'uk')).toBe('/uk/about');
  });
});

describe('pageUrl', () => {
  it('is the full URL on the site', () => {
    expect(pageUrl('/terms', 'cs')).toBe('https://readtheglobe.app/cs/terms');
  });
});

describe('htmlFile', () => {
  it('serves a home page from index.html', () => {
    expect(htmlFile('/')).toBe('index.html');
    expect(htmlFile('/cs/')).toBe('cs/index.html');
  });

  it('serves any other page from a file named after it', () => {
    expect(htmlFile('/about')).toBe('about.html');
    expect(htmlFile('/uk/about')).toBe('uk/about.html');
  });
});
