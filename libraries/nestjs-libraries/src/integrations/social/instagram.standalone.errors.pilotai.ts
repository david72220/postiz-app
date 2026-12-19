// pilotai fork: upstream ignored Meta's answers during the Instagram login, so any
// failure surfaced as a misleading "Invalid API key". This reads Meta's error (or the
// missing field) and logs only error codes and key names, never a value.
const mask = (text: unknown) =>
  String(text ?? '').replace(/[A-Za-z0-9_\-|.]{40,}/g, '[masqué]').slice(0, 300);

export function metaFailure(step: string, json: any, field: string): string | null {
  if (json && typeof json === 'object' && !json.error && !json.error_message && json[field]) {
    return null;
  }
  const err = json?.error && typeof json.error === 'object' ? json.error : json ?? {};
  const type = mask(err.type ?? err.error_type ?? json?.error_type ?? '');
  const code = [err.code ?? json?.code, err.error_subcode].filter((c) => c != null).join('/');
  const message = mask(err.message ?? err.error_message ?? json?.error_message ?? '');
  console.log('instagram-standalone authentication failed', {
    step,
    type,
    code,
    message,
    keys: json && typeof json === 'object' ? Object.keys(json) : typeof json,
  });
  const detail = [type, code].filter(Boolean).join(' ');
  return (
    `Instagram : étape « ${step} » refusée par Meta` +
    (detail ? ` (${detail})` : '') +
    (message ? ` : ${message}` : ` : réponse sans ${field}`)
  );
}
