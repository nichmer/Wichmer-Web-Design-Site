// Draws the accepted agreement, followed by the signature and audit trail page.
import { PDFDocument, rgb, type PDFFont, type PDFPage } from 'pdf-lib';
import fontkit from '@pdf-lib/fontkit';
import { termsTitle, termsIntro, termsSections, type Block } from '../../src/data/terms';

export interface AgreementRecord {
  agreementId: string;
  contractVersion: string;
  contractSha256: string;
  acceptedAtUtc: string;
  acceptedAtLocal: string;
  ipAddress: string;
  userAgent: string;
  client: { legalName: string; businessName: string; positionTitle: string; email: string };
  typedSignature: string;
  statements: string[];
  buttonPressed: string;
  pageUrl: string;
  provider: string;
}

export interface Fonts { regular: Uint8Array; bold: Uint8Array; italic: Uint8Array }

const W = 612, H = 792, M = 64, BOTTOM = 72;
const INK = rgb(0.09, 0.1, 0.09), FOREST = rgb(0.08, 0.23, 0.18), MUTE = rgb(0.4, 0.42, 0.4), RULE = rgb(0.82, 0.8, 0.74);

export async function buildAgreementPdf(record: AgreementRecord, fonts: Fonts): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  doc.registerFontkit(fontkit);
  const regular = await doc.embedFont(fonts.regular, { subset: true });
  const bold = await doc.embedFont(fonts.bold, { subset: true });
  const italic = await doc.embedFont(fonts.italic, { subset: true });

  const when = new Date(record.acceptedAtUtc);
  doc.setTitle(`${termsTitle} (${record.agreementId})`);
  doc.setAuthor(record.provider);
  doc.setCreationDate(when);
  doc.setModificationDate(when);

  let page: PDFPage = doc.addPage([W, H]);
  let y = H - M;
  const newPage = () => { page = doc.addPage([W, H]); y = H - M; };
  const room = (h: number) => { if (y - h < BOTTOM) newPage(); };

  const wrap = (text: string, font: PDFFont, size: number, width: number) => {
    const lines: string[] = [];
    let line = '';
    for (let word of text.split(/\s+/).filter(Boolean)) {
      const next = line ? `${line} ${word}` : word;
      if (font.widthOfTextAtSize(next, size) <= width) { line = next; continue; }
      if (line) lines.push(line);
      // A single word wider than the column (long email or browser string) is split across lines.
      while (font.widthOfTextAtSize(word, size) > width) {
        let n = word.length - 1;
        while (n > 1 && font.widthOfTextAtSize(word.slice(0, n), size) > width) n--;
        lines.push(word.slice(0, n));
        word = word.slice(n);
      }
      line = word;
    }
    if (line) lines.push(line);
    return lines;
  };

  const write = (text: string, o: { font?: PDFFont; size?: number; color?: typeof INK; x?: number; after?: number; keep?: number } = {}) => {
    const { font = regular, size = 10, color = INK, x = M, after = 7, keep = 0 } = o;
    const lh = size * 1.45;
    const lines = wrap(text, font, size, W - M - x);
    if (keep) room(lines.length * lh + keep);
    for (const l of lines) {
      room(lh);
      y -= lh;
      page.drawText(l, { x, y: y + size * 0.3, size, font, color });
    }
    y -= after;
  };
  const blocks = (list: Block[]) => {
    for (const b of list) {
      if (typeof b === 'string') { write(b); continue; }
      for (const item of b.list) {
        room(15);
        page.drawText('•', { x: M + 6, y: y - 11.5, size: 10, font: regular, color: INK });
        write(item, { x: M + 20, after: 3 });
      }
      y -= 4;
    }
  };

  write(termsTitle, { font: bold, size: 18, color: FOREST, after: 4 });
  write(`Contract version: ${record.contractVersion}   |   Agreement ID: ${record.agreementId}`, { size: 8.5, color: MUTE, after: 14 });
  for (const p of termsIntro) write(p);
  for (const s of termsSections) {
    y -= 8;
    write(`${s.id}. ${s.title}`.toUpperCase(), { font: bold, size: 11.5, color: FOREST, keep: 60 });
    if (s.blocks) blocks(s.blocks);
    for (const c of s.clauses ?? []) {
      write(`${c.id} ${c.title}`, { font: bold, size: 10, keep: 40, after: 3 });
      blocks(c.blocks);
    }
  }

  // Signature and audit trail, always starting on its own page.
  newPage();
  write('Electronic Signature and Audit Trail', { font: bold, size: 18, color: FOREST, after: 4 });
  write('This page is part of the signed record. Time and IP address were recorded by the server, not supplied by the client.', { size: 8.5, color: MUTE, after: 16 });

  const rule = () => { room(14); page.drawLine({ start: { x: M, y }, end: { x: W - M, y }, thickness: 0.7, color: RULE }); y -= 10; };
  // Label on the left, value on the right, so the whole trail fits on one page.
  const row = (label: string, value: string) => {
    const lines = wrap(value || 'Not available', regular, 9.5, W - 2 * M - 150);
    room(lines.length * 14 + 4);
    page.drawText(label, { x: M, y: y - 11, size: 8, font: bold, color: MUTE });
    for (const l of lines) {
      y -= 14;
      page.drawText(l, { x: M + 150, y: y + 3, size: 9.5, font: regular, color: INK });
    }
    y -= 4;
  };
  const heading = (t: string) => { rule(); write(t, { font: bold, size: 11.5, color: FOREST, keep: 60 }); };

  heading('Client');
  row('Full legal name', record.client.legalName);
  row('Legal business name', record.client.businessName);
  row('Position or title', record.client.positionTitle);
  row('Email address', record.client.email);

  heading('Signature');
  write(record.typedSignature, { font: italic, size: 22, after: 2, keep: 30 });
  write('Typed by the client as their electronic signature', { size: 8.5, color: MUTE, after: 10 });
  for (const s of record.statements) write(`[x]  ${s}`, { size: 9.5, after: 4 });
  row('Button pressed', record.buttonPressed);
  row('Service provider', record.provider);

  heading('Audit trail');
  row('Agreement ID', record.agreementId);
  row('Server time (UTC)', record.acceptedAtUtc);
  row('Central time', record.acceptedAtLocal);
  row('IP address', record.ipAddress);
  row('Browser', record.userAgent);
  row('Signed on page', record.pageUrl);
  row('Contract version', record.contractVersion);
  row('Contract text SHA-256', record.contractSha256);

  const pages = doc.getPages();
  pages.forEach((p, i) => {
    p.drawText(`Agreement ID ${record.agreementId}`, { x: M, y: 36, size: 7.5, font: regular, color: MUTE });
    const n = `Page ${i + 1} of ${pages.length}`;
    p.drawText(n, { x: W - M - regular.widthOfTextAtSize(n, 7.5), y: 36, size: 7.5, font: regular, color: MUTE });
  });
  return doc.save();
}
