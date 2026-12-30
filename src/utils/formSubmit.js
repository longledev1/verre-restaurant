import { siteConfig } from '../data/siteConfig';

/**
 * Submit any template form (Reservations, Private Dining, Contact, Newsletter)
 * without a custom backend. Falls back cleanly to Interactive Demo Mode when
 * no provider endpoint or access key is configured.
 *
 * @param {string} formName - Descriptive form name for the email subject.
 * @param {Record<string, unknown>} payload - Form field key/value pairs.
 * @returns {Promise<{ ok: boolean, mode: 'live' | 'demo', message?: string }>}
 */
export async function submitTemplateForm(formName, payload) {
  const {
    formProvider = 'demo',
    formspreeEndpoint = '',
    web3formsAccessKey = '',
    subjectPrefix = '[VERRE]',
  } = siteConfig.integrations || {};

  const subject = `${subjectPrefix} ${formName}`;

  if (formProvider === 'formspree' && formspreeEndpoint.trim()) {
    const res = await fetch(formspreeEndpoint.trim(), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: subject,
        formType: formName,
        ...payload,
      }),
    });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      throw new Error(data.error || 'Unable to send your request. Please try again.');
    }

    return { ok: true, mode: 'live' };
  }

  if (formProvider === 'web3forms' && web3formsAccessKey.trim()) {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: web3formsAccessKey.trim(),
        subject,
        from_name: siteConfig.brand.name,
        formType: formName,
        ...payload,
      }),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.success) {
      throw new Error(data.message || 'Unable to send your request. Please try again.');
    }

    return { ok: true, mode: 'live' };
  }

  // Interactive Demo Mode when no live provider key is configured
  await new Promise((resolve) => setTimeout(resolve, 650));
  return { ok: true, mode: 'demo' };
}
