import { describe, expect, it } from 'vitest';

import { structuredData, structuredDataTag } from './structuredData';

describe('structuredData', () => {
  const graph = structuredData('cs', 'Čtenářský deník.')['@graph'];
  const app = graph.find((node) => node['@type'] === 'WebApplication');

  it('describes the site, its maker and the free app', () => {
    expect(graph.map((node) => node['@type'])).toEqual([
      'Organization',
      'WebSite',
      'WebApplication',
    ]);

    expect(app).toMatchObject({
      url: 'https://readtheglobe.app/cs/',
      description: 'Čtenářský deník.',
      offers: { price: '0' },
    });
  });

  it('names the same maker in every language', () => {
    expect(graph[0].url).toBe('https://readtheglobe.app/');
  });

  it('points the site and the app to the same maker', () => {
    const maker = graph[0]['@id'];

    expect(graph[1]).toMatchObject({ publisher: { '@id': maker } });
    expect(app).toMatchObject({ publisher: { '@id': maker } });
  });
});

describe('structuredDataTag', () => {
  it('escapes "<" so a description cannot close the script tag', () => {
    const tag = structuredDataTag('en', '</script><b>');

    expect(tag).not.toContain('</script><b>');
    expect(tag).toContain('\\u003c/script>\\u003cb>');
  });

  it('still parses as JSON', () => {
    const json = structuredDataTag('en', 'a < b')
      .replace('<script type="application/ld+json">', '')
      .replace('</script>', '');

    const parsed = JSON.parse(json) as ReturnType<typeof structuredData>;

    expect(parsed['@graph'][2].description).toBe('a < b');
  });
});
