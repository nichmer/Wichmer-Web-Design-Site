// The agreement as one plain string. The page and the signing server both hash this, so a signature is
// only accepted for the exact wording the client was shown.
import { termsTitle, termsVersion, termsIntro, termsSections, type Block } from './terms';

const block = (b: Block) => (typeof b === 'string' ? b : b.list.map((i) => `- ${i}`).join('\n'));

export const contractText = () => [
  termsTitle,
  `Version ${termsVersion}`,
  ...termsIntro,
  ...termsSections.flatMap((s) => [
    `${s.id}. ${s.title}`,
    ...(s.blocks ?? []).map(block),
    ...(s.clauses ?? []).flatMap((c) => [`${c.id} ${c.title}`, ...c.blocks.map(block)]),
  ]),
].join('\n');
