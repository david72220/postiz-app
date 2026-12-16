import { parse } from 'tldts';

export function getCookieUrlFromDomain(domain: string) {
  // The suffix list bundled with tldts can lag behind browsers (hstgr.cloud added
  // in May 2026): a cookie set on a public suffix is silently rejected.
  if (process.env.COOKIE_DOMAIN) {
    return process.env.COOKIE_DOMAIN;
  }
  const url = parse(domain);
  return url.domain! ? '.' + url.domain! : url.hostname!;
}
