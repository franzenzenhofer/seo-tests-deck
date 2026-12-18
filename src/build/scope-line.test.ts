import { describe, expect, it } from 'vitest';
import { SCOPE_URL_MAX_CHARS, scopeUrlText } from './slides.js';

describe('scopeUrlText', () => {
  it('keeps a short URL as it is', () => {
    const url = 'https://www.example.com/category/';
    expect(scopeUrlText(url)).toBe(url);
  });

  it('shortens a long URL to one SCOPE line, ending in an ellipsis', () => {
    const url = 'https://www.example.com/story/3000000347895/a-very-long-article-slug-that-wraps-the-scope-box';
    const text = scopeUrlText(url);
    expect(text).toHaveLength(SCOPE_URL_MAX_CHARS);
    expect(text.endsWith('…')).toBe(true);
    expect(url.startsWith(text.slice(0, -1))).toBe(true);
  });
});
