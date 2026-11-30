import { describe, expect, it } from 'vitest';

import { alternateLinks, canonicalUrl, escapeHtml, headTags } from './head';
import type { PageMeta } from './site';

const landing: PageMeta = {
  title: 'Read The Globe: a reading tracker',
  description: 'Log a novel & see the map.',
  translated: true,
};

const about: PageMeta = {
  title: 'About · Read The Globe',
  description: 'What it is.',
  translated: false,
};

describe('escapeHtml', () => {
  it('escapes what could end a tag or an attribute', () => {
    expect(escapeHtml('a "b" <c> & d')).toBe(
      'a &quot;b&quot; &lt;c&gt; &amp; d'
    );
  });
});

describe('canonicalUrl', () => {
  it('points a translated page to itself', () => {
    expect(canonicalUrl('/', 'cs', landing)).toBe(
      'https://readtheglobe.app/cs/'
    );
  });

  it('points every language of an English-only page to the English one', () => {
    expect(canonicalUrl('/about', 'uk', about)).toBe(
      'https://readtheglobe.app/about'
    );
  });
});

describe('alternateLinks', () => {
  it('lists every language and x-default for a translated page', () => {
    expect(alternateLinks('/', landing)).toEqual([
      { hreflang: 'en', href: 'https://readtheglobe.app/' },
      { hreflang: 'cs', href: 'https://readtheglobe.app/cs/' },
      { hreflang: 'uk', href: 'https://readtheglobe.app/uk/' },
      { hreflang: 'x-default', href: 'https://readtheglobe.app/' },
    ]);
  });

  it('lists none for an English-only page', () => {
    expect(alternateLinks('/about', about)).toEqual([]);
  });
});

describe('headTags', () => {
  it('writes the title, the description, the canonical and the hreflang links, escaped', () => {
    const tags = headTags('/', 'uk', landing);

    expect(tags).toContain('<title>Read The Globe: a reading tracker</title>');
    expect(tags).toContain('content="Log a novel &amp; see the map."');

    expect(tags).toContain(
      '<link rel="canonical" href="https://readtheglobe.app/uk/" />'
    );

    expect(tags).toContain(
      '<link rel="alternate" hreflang="x-default" href="https://readtheglobe.app/" />'
    );

    expect(tags).toContain(
      '<meta property="og:url" content="https://readtheglobe.app/uk/" />'
    );
  });

  it('shows the share picture, large, with its size and a description in the language', () => {
    const tags = headTags('/about', 'cs', about);

    expect(tags).toContain(
      '<meta property="og:image" content="https://readtheglobe.app/og-image.jpg" />'
    );

    expect(tags).toContain('<meta property="og:image:width" content="1200" />');

    expect(tags).toContain(
      '<meta name="twitter:card" content="summary_large_image" />'
    );

    expect(tags).toMatch(/og:image:alt" content="Read The Globe v prohlížeči/);
  });

  it('adds the structured data to the home page only', () => {
    expect(headTags('/', 'en', landing)).toContain('application/ld+json');

    expect(headTags('/about', 'en', about)).not.toContain(
      'application/ld+json'
    );
  });

  it('writes no hreflang links for an English-only page', () => {
    expect(headTags('/about', 'cs', about)).not.toContain('hreflang');
  });
});
