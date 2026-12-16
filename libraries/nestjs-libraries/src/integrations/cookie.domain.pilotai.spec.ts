import { afterEach, describe, expect, it, vi } from 'vitest';
import { getCookieUrlFromDomain } from '@gitroom/helpers/subdomain/subdomain.management';

describe('getCookieUrlFromDomain', () => {
  afterEach(() => vi.unstubAllEnvs());

  it('uses COOKIE_DOMAIN when set, for hosts under a public suffix tldts does not know', () => {
    vi.stubEnv('COOKIE_DOMAIN', 'app.demo.hstgr.cloud');
    expect(getCookieUrlFromDomain('https://app.demo.hstgr.cloud')).toBe(
      'app.demo.hstgr.cloud'
    );
  });

  it('keeps the upstream behaviour when COOKIE_DOMAIN is empty', () => {
    vi.stubEnv('COOKIE_DOMAIN', '');
    expect(getCookieUrlFromDomain('https://app.alliance-digitale.fr')).toBe(
      '.alliance-digitale.fr'
    );
    expect(getCookieUrlFromDomain('http://localhost:4200')).toBe('localhost');
  });
});
