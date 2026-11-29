import { Icon } from "@/components/ui/Icon";

const COVERAGE = [
  { emoji: "🔑", label: "Hardcoded Secrets and JWT Keys" },
  { emoji: "💉", label: "SQL Injection" },
  { emoji: "⚡", label: "Command and Code Injection" },
  { emoji: "📦", label: "Unsafe Deserialization" },
  { emoji: "🛡️", label: "Cross-Site Scripting (XSS)" },
  { emoji: "🔒", label: "Weak Hashing and Encryption" },
  { emoji: "🌐", label: "Insecure CORS, Cookies and TLS Settings" },
];

export function CoverageRibbon() {
  return (
    <section
      id="owasp-scope"
      aria-labelledby="coverage-title"
      className="snap-anchor w-full border-y border-glass-line/[0.08] bg-surface-container-low py-space-xl"
    >
      <div className="page-container flex flex-col items-center">
        <div className="mb-space-sm flex flex-wrap items-center justify-center gap-space-xs text-center">
          <Icon name="verified" className="text-[18px] text-primary-container" />
          <h2
            id="coverage-title"
            className="font-label-code-md text-label-code-md uppercase tracking-wider text-on-surface-variant"
          >
            Semgrep Rule Coverage
          </h2>
        </div>

        {/* Vulnerability badge matrix */}
        <div className="flex max-w-6xl flex-wrap justify-center gap-space-xs">
          {COVERAGE.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-space-3xs rounded-full bg-surface-container-high px-space-sm py-space-2xs font-label-code-sm text-label-code-sm text-primary shadow-sm transition-colors hover:bg-surface-bright"
            >
              <span aria-hidden="true">{item.emoji}</span>
              <span>{item.label}</span>
            </div>
          ))}
        </div>

        <p className="mt-space-sm max-w-3xl text-center font-body-sm text-body-sm text-outline">
          Rules are mapped to OWASP Top 10 (2021) and CWE identifiers.
        </p>
      </div>
    </section>
  );
}
