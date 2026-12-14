/**
 * Answer-First SEO & GEO Article Auditor (Core-Update Safe)
 * Replaces the legacy random-numbered spam generator for Sentra Alat Berat.
 *
 * Usage:
 *   bun scripts/generate-daily-articles.mjs --audit
 */
import { INITIAL_SEO_ARTICLES } from '../src/data/articlesData';

let warnings = 0;
console.log(`Auditing ${INITIAL_SEO_ARTICLES.length} pillar articles in src/data/articlesData.ts...\n`);

for (const art of INITIAL_SEO_ARTICLES) {
  const issues = [];
  if (/-\d{4}$/.test(art.slug)) {
    issues.push('random-numbered spam slug (-XXXX)');
  }
  if (!/\b(sewa|harga|jual|rental|beli|jasa|supplier|tarif|biaya|service|overhaul)\b/i.test(art.title)) {
    issues.push('missing buying keyword in title');
  }
  if (!art.metaDescription || art.metaDescription.length < 100 || art.metaDescription.length > 165) {
    issues.push(`metaDescription length ${art.metaDescription?.length || 0} (target 120-155)`);
  }
  const hasAnswerFirst = art.sections.some((s) => /^Jawaban Singkat/i.test(s.heading));
  if (!hasAnswerFirst) {
    issues.push('missing Answer-First section (Jawaban Singkat)');
  }
  if (!art.faqs || art.faqs.length < 2) {
    issues.push('fewer than 2 FAQs');
  }
  if (issues.length > 0) {
    warnings += issues.length;
    console.log(`WARN ${art.slug}:`);
    for (const issue of issues) console.log(`  - ${issue}`);
  }
}

console.log(`\nAudit complete: ${INITIAL_SEO_ARTICLES.length} articles checked, ${warnings} warning(s).`);
if (warnings > 0) process.exitCode = 1;
