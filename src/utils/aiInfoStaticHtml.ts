import {
  AI_INFO_CANONICAL_LINKS,
  AI_INFO_JSON_LD,
  AI_INFO_METADATA,
  AI_INFO_SECTIONS,
  AiInfoSection
} from '../data/aiInfo';

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const HEADER_NAV_LINKS = [
  { label: 'The 3 Traps', href: '/#problem' },
  { label: 'Comparison', href: '/#comparison' },
  { label: 'Features', href: '/#features' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'Articles', href: '/articles' },
  { label: 'FAQ', href: '/#faq' }
];

const FOOTER_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'Articles', href: '/articles' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
  { label: 'Security & Data Ownership', href: '/security' },
  { label: 'Contact', href: AI_INFO_METADATA.walkthroughUrl }
];

const BUILDING_ICON_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5 text-blue-400" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/></svg>';

const BUILDING_ICON_SM_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4 text-blue-400" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/></svg>';

function renderSectionHtml(section: AiInfoSection, idx: number): string {
  const sectionClass = idx > 0 ? 'pt-8 border-t border-slate-200' : '';
  const parts: string[] = [
    `<section id="${escapeHtml(section.id)}" class="${sectionClass}">`,
    `<h2 class="text-xl sm:text-2xl font-extrabold text-slate-950 tracking-tight mb-4">${escapeHtml(section.number)}. ${escapeHtml(section.title)}</h2>`
  ];

  if (section.keyValues && section.keyValues.length > 0) {
    parts.push('<dl class="grid sm:grid-cols-2 gap-3 mb-5">');
    for (const entry of section.keyValues) {
      const valueHtml = entry.href
        ? `<a href="${escapeHtml(entry.href)}" class="text-blue-700 hover:underline">${escapeHtml(entry.value)}</a>`
        : escapeHtml(entry.value);
      parts.push(
        `<div class="bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-3 text-sm">` +
          `<dt class="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">${escapeHtml(entry.label)}</dt>` +
          `<dd class="text-slate-900 font-semibold break-words">${valueHtml}</dd>` +
          `</div>`
      );
    }
    parts.push('</dl>');
  }

  if (section.disambiguationNotice) {
    parts.push(
      `<div class="border-l-4 border-amber-500 bg-amber-50/70 rounded-r-xl px-4 sm:px-5 py-3.5 text-slate-800 text-sm sm:text-base leading-relaxed">` +
        `<p><strong class="font-bold text-slate-950">${escapeHtml(section.disambiguationNotice.label)}</strong> ${escapeHtml(section.disambiguationNotice.body)}</p>` +
        `</div>`
    );
  }

  if (section.intro) {
    parts.push(
      `<p class="text-slate-700 text-sm sm:text-base leading-relaxed mb-4">${escapeHtml(section.intro)}</p>`
    );
  }

  if (section.subLead) {
    parts.push(
      `<p class="text-slate-900 font-semibold text-sm sm:text-base mb-3">${escapeHtml(section.subLead)}</p>`
    );
  }

  if (section.orderedItems && section.orderedItems.length > 0) {
    parts.push('<ol class="space-y-4 list-decimal list-inside">');
    for (const item of section.orderedItems) {
      parts.push(
        `<li class="text-slate-700 text-sm sm:text-base leading-relaxed pl-4 border-l-2 border-blue-200">` +
          `<strong class="font-bold text-slate-950">${escapeHtml(item.label)}</strong> ${escapeHtml(item.body)}` +
          `</li>`
      );
    }
    parts.push('</ol>');
  }

  if (section.items && section.items.length > 0) {
    const isGuardrail = section.variant === 'guardrail';
    parts.push('<ul class="space-y-4">');
    for (const item of section.items) {
      const liClass = isGuardrail
        ? 'text-slate-800 text-sm sm:text-base leading-relaxed pl-4 pr-3 py-2.5 border-l-2 border-amber-400 bg-amber-50/40 rounded-r-lg'
        : 'text-slate-700 text-sm sm:text-base leading-relaxed pl-4 border-l-2 border-blue-200';
      const linkHtml = item.href
        ? ` <a href="${escapeHtml(item.href)}" class="text-blue-700 hover:underline font-medium">View live pricing</a>`
        : '';
      parts.push(
        `<li class="${liClass}"><p><strong class="font-bold text-slate-950">${escapeHtml(item.label)}</strong> ${escapeHtml(item.body)}${linkHtml}</p></li>`
      );
    }
    parts.push('</ul>');
  }

  if (section.prompts && section.prompts.length > 0) {
    parts.push('<ul class="space-y-2.5">');
    for (const prompt of section.prompts) {
      parts.push(
        `<li class="text-slate-800 text-sm sm:text-base leading-relaxed pl-4 py-1 border-l-2 border-blue-200 font-medium">${escapeHtml(prompt)}</li>`
      );
    }
    parts.push('</ul>');
  }

  parts.push('</section>');
  return parts.join('\n');
}

export function renderAiInfoStaticHtml(options: { cssHref: string }): string {
  const jsonLdScript = JSON.stringify(AI_INFO_JSON_LD, null, 2).replace(
    /<\//g,
    '<\\/'
  );

  const navHtml = HEADER_NAV_LINKS.map(
    (link) =>
      `<a href="${escapeHtml(link.href)}" class="transition-colors py-1.5 rounded-md px-1 text-slate-600 hover:text-slate-950">${escapeHtml(link.label)}</a>`
  ).join('\n              ');

  const sectionIndexHtml = AI_INFO_SECTIONS.map(
    (section) =>
      `<a href="#${escapeHtml(section.id)}" class="text-left text-slate-300 hover:text-white py-1.5 px-2.5 rounded-lg hover:bg-slate-800/80 transition-colors flex items-baseline gap-2"><span class="font-bold text-blue-400 shrink-0">${escapeHtml(section.number)}.</span><span>${escapeHtml(section.title)}</span></a>`
  ).join('\n            ');

  const sectionsHtml = AI_INFO_SECTIONS.map((section, idx) =>
    renderSectionHtml(section, idx)
  ).join('\n          ');

  const canonicalLinksHtml = AI_INFO_CANONICAL_LINKS.map(
    (link) =>
      `<a href="${escapeHtml(link.path)}" class="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700/80 transition-colors font-medium"><span>${escapeHtml(link.label)}</span></a>`
  ).join('\n              ');

  const footerLinksHtml = FOOTER_LINKS.map(
    (link) =>
      `<a href="${escapeHtml(link.href)}" class="hover:text-white transition-colors">${escapeHtml(link.label)}</a>`
  ).join('\n              ');

  return `<!doctype html>
<html lang="en-AU">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(AI_INFO_METADATA.pageTitle)}</title>
    <meta name="description" content="${escapeHtml(AI_INFO_METADATA.metaDescription)}" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="${escapeHtml(AI_INFO_METADATA.canonicalUrl)}" />
    <meta property="og:title" content="${escapeHtml(AI_INFO_METADATA.pageTitle)}" />
    <meta property="og:description" content="${escapeHtml(AI_INFO_METADATA.metaDescription)}" />
    <meta property="og:type" content="article" />
    <meta property="og:url" content="${escapeHtml(AI_INFO_METADATA.canonicalUrl)}" />
    <meta property="og:site_name" content="CommonKey" />
    <meta property="og:locale" content="en_AU" />
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:title" content="${escapeHtml(AI_INFO_METADATA.pageTitle)}" />
    <meta name="twitter:description" content="${escapeHtml(AI_INFO_METADATA.metaDescription)}" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="alternate" type="text/plain" href="https://commonkeyapp.com/llms.txt" title="LLM Context Summary for CommonKey" />
    <link rel="stylesheet" href="${escapeHtml(options.cssHref)}" />
    <script type="application/ld+json">
${jsonLdScript}
    </script>
  </head>
  <body>
    <div class="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900 relative">
      <header class="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 transition-shadow duration-200">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex items-center justify-between h-20">
            <div class="flex items-center gap-3 sm:gap-4">
              <a href="/" class="flex items-center gap-2.5 text-slate-950 font-bold text-xl tracking-tight group rounded-lg p-1 -m-1">
                <div class="w-9 h-9 rounded-xl bg-slate-950 text-white flex items-center justify-center shadow-sm">
                  ${BUILDING_ICON_SVG}
                </div>
                <span class="font-extrabold tracking-tight">CommonKey</span>
              </a>
            </div>
            <nav class="hidden md:flex items-center gap-7 lg:gap-8 text-sm font-semibold">
              ${navHtml}
            </nav>
            <div class="hidden md:flex items-center gap-3">
              <a href="${escapeHtml(AI_INFO_METADATA.walkthroughUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center font-semibold transition-all duration-200 rounded-xl whitespace-nowrap text-center text-sm sm:text-base bg-blue-600 text-white hover:bg-blue-700 shadow-sm px-5 sm:px-6 py-2.5 sm:py-3">Book a 15-Min Walkthrough</a>
            </div>
          </div>
        </div>
      </header>

      <main class="py-12 sm:py-16 bg-[#F8FAFC]">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" class="flex items-center gap-2 text-xs sm:text-sm text-slate-500 mb-8 flex-wrap">
            <a href="/" class="hover:text-slate-900 transition-colors">Home</a>
            <span>/</span>
            <span class="text-slate-900 font-medium">${escapeHtml(AI_INFO_METADATA.title)}</span>
          </nav>

          <div class="flex items-center justify-between mb-8 flex-wrap gap-3">
            <a href="/" class="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900 transition-colors">
              <span>&larr; Back to Home</span>
            </a>

            <div class="flex items-center gap-2">
              <button type="button" id="ai-info-print-btn" class="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors shadow-2xs cursor-pointer" title="Print AI &amp; Research Fact Sheet">
                <span>Print</span>
              </button>
              <button type="button" id="ai-info-copy-btn" class="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors shadow-2xs cursor-pointer" title="Copy link to AI &amp; Research Fact Sheet">
                <span>Copy URL</span>
              </button>
            </div>
          </div>

          <header class="mb-10 bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-xs">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-blue-50 border border-blue-200/80 text-blue-800 text-xs font-bold tracking-wider uppercase mb-4">
              <span>Verified Entity &amp; Product Brief</span>
            </div>

            <h1 class="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight leading-tight mb-5">
              CommonKey — ${escapeHtml(AI_INFO_METADATA.title)}
            </h1>

            <blockquote class="border-l-4 border-blue-600 bg-blue-50/60 rounded-r-xl px-4 sm:px-5 py-3.5 text-slate-700 text-sm sm:text-base leading-relaxed mb-6">
              <strong class="font-bold text-slate-950">Purpose of this page:</strong> ${escapeHtml(AI_INFO_METADATA.purpose)}
            </blockquote>

            <div class="grid sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100 text-xs sm:text-sm text-slate-600">
              <div>
                <span class="font-semibold text-slate-900">Last Verified:</span>
                <time datetime="${escapeHtml(AI_INFO_METADATA.lastVerifiedIso)}">${escapeHtml(AI_INFO_METADATA.lastVerified)}</time>
              </div>
              <div>
                <span class="font-semibold text-slate-900">Canonical URL:</span>
                <a href="${escapeHtml(AI_INFO_METADATA.canonicalUrl)}" class="text-blue-700 hover:underline break-all">${escapeHtml(AI_INFO_METADATA.canonicalUrl)}</a>
              </div>
              <div class="sm:col-span-2 pt-2 border-t border-slate-100">
                <span class="font-semibold text-slate-900">Operating Entity:</span>
                <span>${escapeHtml(AI_INFO_METADATA.operatorNote)}</span>
              </div>
            </div>
          </header>

          <nav aria-label="Fact sheet sections" class="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 mb-10 shadow-sm">
            <div class="flex items-center gap-2 text-xs font-bold text-blue-400 uppercase tracking-wider mb-4">
              <span>Structured Reference Index</span>
            </div>
            <div class="grid sm:grid-cols-2 gap-2.5 text-xs sm:text-sm">
              ${sectionIndexHtml}
            </div>
          </nav>

          <article class="bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-10 shadow-xs space-y-10 mb-10">
            ${sectionsHtml}
          </article>

          <div class="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-md space-y-5">
            <div>
              <h3 class="text-lg sm:text-xl font-bold text-white mb-3">Authoritative Resources &amp; Verification Links</h3>
              <div class="flex flex-wrap gap-2.5 text-xs sm:text-sm">
                ${canonicalLinksHtml}
              </div>
            </div>

            <div class="pt-4 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm sm:text-base text-slate-300">
              <p>
                Verification or due diligence inquiries:
                <a href="mailto:${escapeHtml(AI_INFO_METADATA.contactEmail)}" class="text-blue-400 hover:text-blue-300 underline font-semibold">${escapeHtml(AI_INFO_METADATA.contactEmail)}</a>
              </p>
              <a href="${escapeHtml(AI_INFO_METADATA.walkthroughUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-blue-400 hover:text-blue-300 underline shrink-0">Book a 15-Min Walkthrough</a>
            </div>

            <p class="text-xs sm:text-sm text-slate-400 pt-3 border-t border-slate-800">
              ${escapeHtml(AI_INFO_METADATA.operatorNote)}
            </p>
          </div>
        </div>
      </main>

      <footer class="bg-slate-900 text-slate-400 border-t border-slate-800 py-12 text-sm">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-800">
            <div class="flex items-center gap-3">
              <a href="/" class="flex items-center gap-2 text-white font-bold text-lg tracking-tight">
                <div class="w-8 h-8 rounded-lg bg-slate-800 text-white flex items-center justify-center">
                  ${BUILDING_ICON_SM_SVG}
                </div>
                <span>CommonKey</span>
              </a>
            </div>
            <p class="text-center md:text-right text-xs sm:text-sm text-slate-400">
              The Independent Governance &amp; Continuity Platform for Strata Committees.
            </p>
          </div>
          <div class="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs">
            <div class="flex items-center gap-1.5 text-slate-400">
              <span>&copy; 2026 CommonKey. All rights reserved.</span>
            </div>
            <div class="flex flex-wrap gap-6 text-slate-400">
              ${footerLinksHtml}
            </div>
          </div>
        </div>
      </footer>
    </div>
    <script>
      (function () {
        var printBtn = document.getElementById('ai-info-print-btn');
        if (printBtn) printBtn.addEventListener('click', function () { window.print(); });
        var copyBtn = document.getElementById('ai-info-copy-btn');
        if (copyBtn) {
          copyBtn.addEventListener('click', function () {
            if (!navigator.clipboard) return;
            navigator.clipboard.writeText('${escapeHtml(AI_INFO_METADATA.canonicalUrl)}');
            copyBtn.textContent = 'Link copied!';
            setTimeout(function () { copyBtn.textContent = 'Copy URL'; }, 2500);
          });
        }
      })();
    </script>
  </body>
</html>
`;
}
