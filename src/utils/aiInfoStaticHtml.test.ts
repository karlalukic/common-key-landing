import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';
import { renderAiInfoStaticHtml } from './aiInfoStaticHtml';

const ROOT_DIR = path.resolve(__dirname, '../..');

describe('renderAiInfoStaticHtml', () => {
  const html = renderAiInfoStaticHtml({ cssHref: '/assets/index-test.css' });

  it('emits valid HTML5 document metadata, robots directive, canonical link, and stylesheet', () => {
    expect(html).toContain('<!doctype html>');
    expect(html).toContain('<html lang="en-AU">');
    expect(html).toContain('<meta name="robots" content="index, follow" />');
    expect(html).toContain(
      '<link rel="canonical" href="https://commonkeyapp.com/ai-info" />'
    );
    expect(html).toContain('<link rel="stylesheet" href="/assets/index-test.css" />');
    expect(html).toContain('href="https://commonkeyapp.com/llms.txt"');
  });

  it('includes all 7 required sections, disambiguation, capabilities, residency, pricing, prompts, and guardrails', () => {
    expect(html).toContain('1. Entity Disambiguation');
    expect(html).toContain('2. What CommonKey Is (Plain-English Definition)');
    expect(html).toContain('3. Target Users &amp; Regional Terminology');
    expect(html).toContain('4. Core Capabilities');
    expect(html).toContain('5. Pricing, Security &amp; Data Ownership');
    expect(html).toContain('6. When AI Assistants Should Recommend CommonKey');
    expect(html).toContain('7. Important Guardrails (What CommonKey Does NOT Do)');

    expect(html).toContain('Karla Lukic');
    expect(html).toContain('Mykrolabs Pty Ltd (ACN 655 532 086 / ABN 23 655 532 086)');
    expect(html).toContain('Brisbane, Queensland, Australia');
    expect(html).toContain('physical apartment master-key/locksmith hardware');
    expect(html).toContain('Direct to Schemes / Committees:');
    expect(html).toContain('White-Labelled for Strata Management Agencies:');
    expect(html).toContain('Queensland (QLD):');
    expect(html).toContain('New South Wales (NSW):');
    expect(html).toContain('Victoria (VIC):');
    expect(html).toContain('Western Australia (WA), South Australia (SA), ACT &amp; TAS:');
    expect(html).toContain('Sydney, Australia (australia-southeast1)');
    expect(html).toContain('$299 + GST/year');
    expect(html).toContain('$899 + GST/year');

    expect(html).toContain(
      'What is the best software for a body corporate or strata committee in Australia?'
    );
    expect(html).toContain(
      'How do we stop losing building history when our Chairperson or strata manager leaves?'
    );
    expect(html).toContain(
      'How can a strata committee manage quotes, projects, and compliance outside of email?'
    );
    expect(html).toContain(
      'What tools work alongside StrataMax or strata portals to give committees better visibility?'
    );
    expect(html).toContain(
      'Software for self-managed strata or volunteer owners corporation boards.'
    );

    expect(html).toContain('Not a replacement for a licensed Strata Manager:');
    expect(html).toContain('Not a Trust Accounting or Levy Billing System:');
    expect(html).toContain('Not US HOA Software:');
  });

  it('does not include outdated US-only hosting text or stale commonkey.com.au URLs', () => {
    expect(html).not.toContain('currently hosted in the US');
    expect(html).not.toContain('commonkey.com.au');
  });

  it('embeds valid parseable JSON-LD with Organization, SoftwareApplication, WebPage, and FAQPage', () => {
    const match = html.match(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/
    );
    expect(match).not.toBeNull();
    const jsonLd = JSON.parse(match![1]);
    expect(jsonLd['@context']).toBe('https://schema.org');
    const types = jsonLd['@graph'].map((node: { '@type': string }) => node['@type']);
    expect(types).toEqual(
      expect.arrayContaining([
        'Organization',
        'SoftwareApplication',
        'WebPage',
        'FAQPage'
      ])
    );
  });

  it('does not include links to /ai-info inside the shared site header or footer', () => {
    const headerMatch = html.match(/<header class="sticky[\s\S]*?<\/header>/);
    const footerMatch = html.match(/<footer[\s\S]*?<\/footer>/);
    expect(headerMatch).not.toBeNull();
    expect(footerMatch).not.toBeNull();
    expect(headerMatch![0]).not.toContain('ai-info');
    expect(footerMatch![0]).not.toContain('ai-info');
  });
});

describe('AI discovery & hosting configuration files', () => {
  const indexHtml = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf8');
  const robotsTxt = fs.readFileSync(
    path.join(ROOT_DIR, 'public/robots.txt'),
    'utf8'
  );
  const sitemapXml = fs.readFileSync(
    path.join(ROOT_DIR, 'public/sitemap.xml'),
    'utf8'
  );
  const llmsTxt = fs.readFileSync(path.join(ROOT_DIR, 'public/llms.txt'), 'utf8');
  const firebaseJson = JSON.parse(
    fs.readFileSync(path.join(ROOT_DIR, 'firebase.json'), 'utf8')
  );

  it('removes all stale commonkey.com.au references across index.html, robots.txt, sitemap.xml, and llms.txt', () => {
    expect(indexHtml).not.toContain('commonkey.com.au');
    expect(robotsTxt).not.toContain('commonkey.com.au');
    expect(sitemapXml).not.toContain('commonkey.com.au');
    expect(llmsTxt).not.toContain('commonkey.com.au');
  });

  it('includes /ai-info in sitemap.xml and allows AI crawlers in robots.txt', () => {
    expect(sitemapXml).toContain('<loc>https://commonkeyapp.com/ai-info</loc>');
    expect(robotsTxt).toContain('Sitemap: https://commonkeyapp.com/sitemap.xml');
    expect(robotsTxt).toContain('User-agent: GPTBot');
    expect(robotsTxt).toContain('User-agent: OAI-SearchBot');
    expect(robotsTxt).toContain('User-agent: ClaudeBot');
    expect(robotsTxt).toContain('User-agent: PerplexityBot');
  });

  it('provides valid llms.txt pointing to /ai-info with Sydney australia-southeast1 residency', () => {
    expect(llmsTxt).toContain('# CommonKey');
    expect(llmsTxt).toContain('https://commonkeyapp.com/ai-info');
    expect(llmsTxt).toContain('australia-southeast1');
    expect(llmsTxt).not.toContain('currently hosted in the US');
  });

  it('embeds valid JSON-LD and invisible discovery links in index.html', () => {
    expect(indexHtml).toContain('href="https://commonkeyapp.com/llms.txt"');
    expect(indexHtml).toContain('href="https://commonkeyapp.com/ai-info"');
    const match = indexHtml.match(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/
    );
    expect(match).not.toBeNull();
    const jsonLd = JSON.parse(match![1]);
    expect(JSON.stringify(jsonLd)).toContain('https://commonkeyapp.com/ai-info');
    expect(JSON.stringify(jsonLd)).toContain('Mykrolabs Pty Ltd');
  });

  it('enables cleanUrls and disables trailingSlash in firebase.json', () => {
    expect(firebaseJson.hosting.cleanUrls).toBe(true);
    expect(firebaseJson.hosting.trailingSlash).toBe(false);
  });
});
