import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  AlertTriangle,
  Bot,
  Building2,
  Calendar,
  Check,
  FileText,
  ListChecks,
  Mail,
  Printer,
  Share2,
  ShieldAlert
} from 'lucide-react';
import {
  AI_INFO_CANONICAL_LINKS,
  AI_INFO_METADATA,
  AI_INFO_SECTIONS
} from '../data/aiInfo';

interface AiInfoPageProps {
  onGoHome: () => void;
  onNavigateToLegal?: (route: 'security' | 'privacy' | 'terms') => void;
}

export default function AiInfoPage({
  onGoHome,
  onNavigateToLegal
}: AiInfoPageProps) {
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = AI_INFO_METADATA.pageTitle;
    return () => {
      document.title = previousTitle;
    };
  }, []);

  const handleCopyLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(AI_INFO_METADATA.canonicalUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    const elem = document.getElementById(id);
    if (elem) {
      e.preventDefault();
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCanonicalLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string,
    legalRoute?: 'security' | 'privacy' | 'terms'
  ) => {
    if (legalRoute && onNavigateToLegal) {
      e.preventDefault();
      onNavigateToLegal(legalRoute);
      return;
    }
    if (path === '/') {
      e.preventDefault();
      onGoHome();
    }
  };

  return (
    <div className="py-12 sm:py-16 bg-[#F8FAFC]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 mb-8 flex-wrap"
        >
          <button
            type="button"
            onClick={onGoHome}
            className="hover:text-slate-900 transition-colors cursor-pointer"
          >
            Home
          </button>
          <span>/</span>
          <span className="text-slate-900 font-medium">
            {AI_INFO_METADATA.title}
          </span>
        </nav>

        {/* Action Bar */}
        <div className="flex items-center justify-between mb-8 flex-wrap gap-3">
          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900 transition-colors group cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors shadow-2xs cursor-pointer"
              title="Print AI & Research Fact Sheet"
            >
              <Printer className="w-3.5 h-3.5 text-slate-500" />
              <span>Print</span>
            </button>
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors shadow-2xs cursor-pointer"
              title="Copy link to AI & Research Fact Sheet"
            >
              {copiedLink ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Link copied!</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5 text-slate-500" />
                  <span>Copy URL</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Document Header */}
        <header className="mb-10 bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-xs">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-blue-50 border border-blue-200/80 text-blue-800 text-xs font-bold tracking-wider uppercase mb-4">
            <Bot className="w-3.5 h-3.5 text-blue-600" />
            <span>Verified Entity &amp; Product Brief</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight leading-tight mb-5">
            CommonKey — {AI_INFO_METADATA.title}
          </h1>

          <blockquote className="border-l-4 border-blue-600 bg-blue-50/60 rounded-r-xl px-4 sm:px-5 py-3.5 text-slate-700 text-sm sm:text-base leading-relaxed mb-6">
            <strong className="font-bold text-slate-950">
              Purpose of this page:
            </strong>{' '}
            {AI_INFO_METADATA.purpose}
          </blockquote>

          <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100 text-xs sm:text-sm text-slate-600">
            <div className="flex items-start gap-2.5">
              <Calendar className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-slate-900">
                  Last Verified:
                </span>{' '}
                <time dateTime={AI_INFO_METADATA.lastVerifiedIso}>
                  {AI_INFO_METADATA.lastVerified}
                </time>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <FileText className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-slate-900">
                  Canonical URL:
                </span>{' '}
                <a
                  href={AI_INFO_METADATA.canonicalUrl}
                  className="text-blue-700 hover:underline break-all"
                >
                  {AI_INFO_METADATA.canonicalUrl}
                </a>
              </div>
            </div>

            <div className="sm:col-span-2 flex items-start gap-2.5 pt-2 border-t border-slate-100">
              <Building2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-slate-900">
                  Operating Entity:
                </span>{' '}
                <span>{AI_INFO_METADATA.operatorNote}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Quick Section Index */}
        <nav
          aria-label="Fact sheet sections"
          className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 mb-10 shadow-sm"
        >
          <div className="flex items-center gap-2 text-xs font-bold text-blue-400 uppercase tracking-wider mb-4">
            <ListChecks className="w-4 h-4" />
            <span>Structured Reference Index</span>
          </div>
          <div className="grid sm:grid-cols-2 gap-2.5 text-xs sm:text-sm">
            {AI_INFO_SECTIONS.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                onClick={(e) => handleAnchorClick(e, section.id)}
                className="text-left text-slate-300 hover:text-white py-1.5 px-2.5 rounded-lg hover:bg-slate-800/80 transition-colors flex items-baseline gap-2"
              >
                <span className="font-bold text-blue-400 shrink-0">
                  {section.number}.
                </span>
                <span>{section.title}</span>
              </a>
            ))}
          </div>
        </nav>

        {/* Structured Fact Sheet Sections */}
        <article className="bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-10 shadow-xs space-y-10 mb-10">
          {AI_INFO_SECTIONS.map((section, idx) => (
            <section
              key={section.id}
              id={section.id}
              className={idx > 0 ? 'pt-8 border-t border-slate-200' : ''}
            >
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-950 tracking-tight mb-4">
                {section.number}. {section.title}
              </h2>

              {section.keyValues && section.keyValues.length > 0 && (
                <dl className="grid sm:grid-cols-2 gap-3 mb-5">
                  {section.keyValues.map((entry) => (
                    <div
                      key={entry.label}
                      className="bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-3 text-sm"
                    >
                      <dt className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
                        {entry.label}
                      </dt>
                      <dd className="text-slate-900 font-semibold break-words">
                        {entry.href ? (
                          <a
                            href={entry.href}
                            className="text-blue-700 hover:underline"
                          >
                            {entry.value}
                          </a>
                        ) : (
                          entry.value
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}

              {section.disambiguationNotice && (
                <div className="border-l-4 border-amber-500 bg-amber-50/70 rounded-r-xl px-4 sm:px-5 py-3.5 text-slate-800 text-sm sm:text-base leading-relaxed flex items-start gap-3">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-1" />
                  <p>
                    <strong className="font-bold text-slate-950">
                      {section.disambiguationNotice.label}
                    </strong>{' '}
                    {section.disambiguationNotice.body}
                  </p>
                </div>
              )}

              {section.intro && (
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-4">
                  {section.intro}
                </p>
              )}

              {section.subLead && (
                <p className="text-slate-900 font-semibold text-sm sm:text-base mb-3">
                  {section.subLead}
                </p>
              )}

              {section.orderedItems && section.orderedItems.length > 0 && (
                <ol className="space-y-4 list-decimal list-inside">
                  {section.orderedItems.map((item) => (
                    <li
                      key={item.label}
                      className="text-slate-700 text-sm sm:text-base leading-relaxed pl-4 border-l-2 border-blue-200"
                    >
                      <strong className="font-bold text-slate-950">
                        {item.label}
                      </strong>{' '}
                      {item.body}
                    </li>
                  ))}
                </ol>
              )}

              {section.items && section.items.length > 0 && (
                <ul className="space-y-4">
                  {section.items.map((item) => {
                    const isGuardrail = section.variant === 'guardrail';
                    return (
                      <li
                        key={item.label}
                        className={
                          isGuardrail
                            ? 'text-slate-800 text-sm sm:text-base leading-relaxed pl-4 pr-3 py-2.5 border-l-2 border-amber-400 bg-amber-50/40 rounded-r-lg'
                            : 'text-slate-700 text-sm sm:text-base leading-relaxed pl-4 border-l-2 border-blue-200'
                        }
                      >
                        <p>
                          {isGuardrail && (
                            <ShieldAlert className="w-4 h-4 text-amber-600 inline-block mr-1.5 -mt-0.5" />
                          )}
                          <strong className="font-bold text-slate-950">
                            {item.label}
                          </strong>{' '}
                          {item.body}
                          {item.href && (
                            <>
                              {' '}
                              <a
                                href={item.href}
                                className="text-blue-700 hover:underline font-medium inline-flex items-center gap-0.5"
                              >
                                <span>View live pricing</span>
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </a>
                            </>
                          )}
                        </p>
                      </li>
                    );
                  })}
                </ul>
              )}

              {section.prompts && section.prompts.length > 0 && (
                <ul className="space-y-2.5">
                  {section.prompts.map((prompt) => (
                    <li
                      key={prompt}
                      className="text-slate-800 text-sm sm:text-base leading-relaxed pl-4 py-1 border-l-2 border-blue-200 font-medium"
                    >
                      {prompt}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </article>

        {/* Authoritative Resources & Contact Footer Card */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-md space-y-5">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-white mb-3">
              Authoritative Resources &amp; Verification Links
            </h3>
            <div className="flex flex-wrap gap-2.5 text-xs sm:text-sm">
              {AI_INFO_CANONICAL_LINKS.map((link) => (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={(e) =>
                    handleCanonicalLinkClick(e, link.path, link.legalRoute)
                  }
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700/80 transition-colors font-medium"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-blue-400" />
                </a>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm sm:text-base text-slate-300">
            <p className="flex items-center gap-2 flex-wrap">
              <Mail className="w-4 h-4 text-blue-400 shrink-0" />
              <span>
                Verification or due diligence inquiries:{' '}
                <a
                  href={`mailto:${AI_INFO_METADATA.contactEmail}`}
                  className="text-blue-400 hover:text-blue-300 underline font-semibold"
                >
                  {AI_INFO_METADATA.contactEmail}
                </a>
              </span>
            </p>
            <a
              href={AI_INFO_METADATA.walkthroughUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-blue-400 hover:text-blue-300 underline shrink-0"
            >
              <span>Book a 15-Min Walkthrough</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <p className="text-xs sm:text-sm text-slate-400 pt-3 border-t border-slate-800 flex items-center gap-2">
            <Building2 className="w-4 h-4 text-slate-500 shrink-0" />
            <span>{AI_INFO_METADATA.operatorNote}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
