// Records an accepted agreement: checks the input, stamps server time and IP, builds the PDF,
// archives the PDF and record in a private Netlify Blobs store, then emails a copy.
//
// Email needs two environment variables in Netlify (without them the signature is still archived):
//   RESEND_API_KEY   API key from resend.com
//   AGREEMENT_FROM   sender on a domain verified in Resend, e.g. Wichmer Web Design <agreements@wichmerwebdesign.com>
import type { Config, Context } from '@netlify/functions';
import { getStore } from '@netlify/blobs';
import { createHash, randomBytes } from 'node:crypto';
import { buildAgreementPdf, type AgreementRecord, type Fonts } from '../lib/agreement-pdf';
import { contractText } from '../../src/data/contract-text';
import { termsVersion } from '../../src/data/terms';
import { onboarding } from '../../src/data/content';
import { site } from '../../src/config/site';

const reply = (status: number, body: object) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

const sha256 = (data: string | Uint8Array) => createHash('sha256').update(data).digest('hex');
const tidy = (v: FormDataEntryValue | null) => String(v ?? '').replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim();

async function loadFonts(origin: string): Promise<Fonts> {
  const get = async (name: string) => {
    const res = await fetch(new URL(`/fonts/${name}`, origin));
    if (!res.ok) throw new Error(`Font ${name} could not be loaded (${res.status})`);
    return new Uint8Array(await res.arrayBuffer());
  };
  const [regular, bold, italic] = await Promise.all([get('DejaVuSans.ttf'), get('DejaVuSans-Bold.ttf'), get('DejaVuSans-Oblique.ttf')]);
  return { regular, bold, italic };
}

async function emailCopy(record: AgreementRecord, pdf: Uint8Array): Promise<{ status: 'sent' | 'failed' | 'not_configured'; detail?: string }> {
  const key = process.env.RESEND_API_KEY, from = process.env.AGREEMENT_FROM;
  if (!key || !from) return { status: 'not_configured' };
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', 'Idempotency-Key': record.agreementId },
      body: JSON.stringify({
        from,
        to: [record.client.email],
        bcc: site.contactEmail ? [site.contactEmail] : undefined,
        reply_to: site.contactEmail ?? undefined,
        subject: `Your signed agreement with ${site.name} (${record.agreementId})`,
        // No text typed by the visitor goes in the email body, so the form cannot be used to send messages.
        text: [
          `Thank you. Your signed agreement with ${site.name} is attached as a PDF.`,
          `Agreement ID: ${record.agreementId}`,
          `Contract version: ${record.contractVersion}`,
          `Accepted: ${record.acceptedAtLocal}`,
          'Please keep a copy for your records. If you did not sign this agreement, reply to this email.',
        ].join('\n\n'),
        attachments: [{ filename: `${record.agreementId}.pdf`, content: Buffer.from(pdf).toString('base64') }],
      }),
    });
    return res.ok ? { status: 'sent' } : { status: 'failed', detail: `${res.status} ${(await res.text()).slice(0, 300)}` };
  } catch (err) {
    return { status: 'failed', detail: String(err).slice(0, 300) };
  }
}

export default async (req: Request, context: Context) => {
  if (req.method !== 'POST') return reply(405, { ok: false, error: 'method' });
  // Only the site's own pages may sign.
  const here = new URL(req.url);
  const origin = req.headers.get('origin');
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== here.host) return reply(403, { ok: false, error: 'origin' });
  if (Number(req.headers.get('content-length') ?? 0) > 10_000) return reply(413, { ok: false, error: 'size' });

  let form: FormData;
  try { form = await req.formData(); } catch { return reply(400, { ok: false, error: 'form' }); }
  if (tidy(form.get('bot-field'))) return reply(400, { ok: false, error: 'form' });

  const client = {
    legalName: tidy(form.get('legalName')),
    businessName: tidy(form.get('businessName')),
    positionTitle: tidy(form.get('positionTitle')),
    email: tidy(form.get('email')),
  };
  const typedSignature = tidy(form.get('signature'));
  const bad = [...Object.values(client), typedSignature].some((v) => !v || v.length > 160 || v.includes('://'))
    || !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(client.email)
    || typedSignature.toLowerCase() !== client.legalName.toLowerCase()
    || form.get('agreedToAgreement') !== 'Yes' || form.get('authorizedCharges') !== 'Yes';
  if (bad) return reply(400, { ok: false, error: 'fields' });

  // The client must have been shown the same wording this server holds.
  const contractSha256 = sha256(contractText());
  if (tidy(form.get('agreementVersion')) !== termsVersion || tidy(form.get('contractHash')) !== contractSha256) {
    return reply(409, { ok: false, error: 'outdated' });
  }

  const now = new Date();
  const day = now.toLocaleDateString('en-CA', { timeZone: 'America/Chicago' }).replaceAll('-', '');
  const referer = req.headers.get('referer');
  const record: AgreementRecord = {
    agreementId: `WWD-${day}-${randomBytes(5).toString('hex').toUpperCase()}`,
    contractVersion: termsVersion,
    contractSha256,
    acceptedAtUtc: now.toISOString(),
    acceptedAtLocal: now.toLocaleString('en-US', { timeZone: 'America/Chicago', dateStyle: 'long', timeStyle: 'long' }),
    ipAddress: context.ip,
    userAgent: tidy(req.headers.get('user-agent')).slice(0, 300),
    client,
    typedSignature,
    statements: [`${onboarding.payStep.agree} ${onboarding.payStep.agreementLink}.`, onboarding.payStep.authorize],
    buttonPressed: onboarding.payStep.cta,
    pageUrl: referer && URL.canParse(referer) ? new URL(referer).origin + new URL(referer).pathname : `${here.origin}/onboarding/`,
    provider: `Nicholas Wichmer, doing business as ${site.name}`,
  };

  // Archive first. If this fails the client is not sent on to payment.
  let pdf: Uint8Array;
  const store = getStore({ name: 'agreements', consistency: 'strong' });
  try {
    pdf = await buildAgreementPdf(record, await loadFonts(here.origin));
    const id = record.agreementId;
    await store.set(`${id}/agreement.pdf`, new Blob([pdf as BlobPart], { type: 'application/pdf' }), { onlyIfNew: true });
    await store.setJSON(`${id}/record.json`, { ...record, pdfSha256: sha256(pdf) }, { onlyIfNew: true });
  } catch (err) {
    console.error('Agreement could not be archived', err);
    return reply(500, { ok: false, error: 'archive' });
  }

  const email = await emailCopy(record, pdf);
  if (email.status !== 'sent') console.warn(`Agreement ${record.agreementId}: email ${email.status}`, email.detail ?? '');
  try { await store.setJSON(`${record.agreementId}/email.json`, { ...email, at: new Date().toISOString() }); } catch (err) { console.error(err); }

  return reply(200, { ok: true, agreementId: record.agreementId, emailed: email.status === 'sent' });
};

export const config: Config = {
  path: '/api/sign-agreement',
  rateLimit: { windowLimit: 5, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
