import { afterEach, describe, expect, it, vi } from 'vitest';
import { metaFailure } from '@gitroom/nestjs-libraries/integrations/social/instagram.standalone.errors.pilotai';

const TOKEN = 'IGAAT' + 'x'.repeat(120);

describe('metaFailure', () => {
  afterEach(() => vi.restoreAllMocks());

  it('returns null and logs nothing for a healthy response', () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => undefined);
    expect(metaFailure('profil', { user_id: '1784', username: 'demo' }, 'user_id')).toBeNull();
    expect(log).not.toHaveBeenCalled();
  });

  it('names the step and the Graph error (type, code, subcode, message)', () => {
    vi.spyOn(console, 'log').mockImplementation(() => undefined);
    const msg = metaFailure(
      'jeton long',
      { error: { message: 'Unsupported request', type: 'IGApiException', code: 100, error_subcode: 33 } },
      'access_token'
    );
    expect(msg).toContain('Instagram');
    expect(msg).toContain('jeton long');
    expect(msg).toContain('IGApiException');
    expect(msg).toContain('100/33');
    expect(msg).toContain('Unsupported request');
  });

  it('reads the OAuth error shape of api.instagram.com', () => {
    vi.spyOn(console, 'log').mockImplementation(() => undefined);
    const msg = metaFailure(
      'jeton court',
      { error_type: 'OAuthException', code: 400, error_message: 'Invalid platform app' },
      'access_token'
    );
    expect(msg).toContain('OAuthException');
    expect(msg).toContain('400');
    expect(msg).toContain('Invalid platform app');
  });

  it('fails when the expected field is missing, without leaking any value', () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => undefined);
    const msg = metaFailure('profil', { access_token: TOKEN, username: 'demo' }, 'user_id');
    expect(msg).toContain('user_id');
    const logged = JSON.stringify(log.mock.calls);
    expect(logged).toContain('access_token');
    expect(logged).toContain('profil');
    expect(logged).not.toContain(TOKEN);
    expect(msg).not.toContain(TOKEN);
  });

  it('masks a token-like string echoed in the Meta message', () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => undefined);
    const msg = metaFailure(
      'profil',
      { error: { message: `Invalid OAuth access token ${TOKEN}`, type: 'OAuthException', code: 190 } },
      'user_id'
    );
    expect(msg).not.toContain(TOKEN);
    expect(JSON.stringify(log.mock.calls)).not.toContain(TOKEN);
    expect(msg).toContain('190');
  });

  it('handles an unreadable response', () => {
    vi.spyOn(console, 'log').mockImplementation(() => undefined);
    expect(metaFailure('jeton long', null, 'access_token')).toContain('jeton long');
  });
});
