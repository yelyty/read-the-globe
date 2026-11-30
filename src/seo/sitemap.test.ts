import { describe, expect, it } from 'vitest';

import { sitemapXml } from './sitemap';

const count = (text: string, part: string) => text.split(part).length - 1;

describe('sitemapXml', () => {
  const xml = sitemapXml([
    {
      path: '/',
      meta: { title: 'Home', description: 'Home', translated: true },
    },
    {
      path: '/about',
      meta: { title: 'About', description: 'About', translated: false },
    },
  ]);

  it('lists a translated page once per language, each with every hreflang link', () => {
    expect(xml).toContain('<loc>https://readtheglobe.app/</loc>');
    expect(xml).toContain('<loc>https://readtheglobe.app/cs/</loc>');
    expect(xml).toContain('<loc>https://readtheglobe.app/uk/</loc>');
    expect(count(xml, 'hreflang="x-default"')).toBe(3);
  });

  it('lists an English-only page once, with no hreflang links', () => {
    expect(xml).toContain('<loc>https://readtheglobe.app/about</loc>');
    expect(xml).not.toContain('/cs/about');
    expect(count(xml, '<url>')).toBe(4);
  });

  it('declares the xhtml namespace the hreflang links need', () => {
    expect(xml).toContain('xmlns:xhtml="http://www.w3.org/1999/xhtml"');
  });
});
