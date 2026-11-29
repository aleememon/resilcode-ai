import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";

const CARD_CLASS =
  "group relative flex flex-col justify-between overflow-hidden rounded-xl border border-glass-line/[0.08] bg-surface-container-low p-space-xl shadow-lg transition-all duration-300 hover:border-primary-container/30 hover:bg-surface-container hover:shadow-photon glass-sheen";

export function FeatureGrid() {
  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="snap-anchor page-container w-full py-space-2xl"
    >
      <SectionHeading
        eyebrow="System Capabilities"
        title="Architected for Speed. Calibrated for Safety."
        description="Static scanning, plain-English findings, and a dashboard for reviewing results."
        id="features-title"
      />

      <div className="grid grid-cols-1 gap-space-lg md:grid-cols-2">
        {/* Feature 1 — AI-Assisted Fixes (in development) */}
        <article className={CARD_CLASS}>
          <div
            aria-hidden="true"
            data-glow className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary-container/10 blur-3xl transition-all group-hover:bg-primary-container/20"
          />
          <div>
            <div className="mb-space-md flex h-12 w-12 items-center justify-center rounded-lg bg-surface-container-high text-primary-container shadow-[0_0_16px_rgba(0,240,255,0.2)]">
              <Icon name="auto_fix_high" className="text-[26px]" />
            </div>
            <h3 className="mb-space-xs font-headline-lg text-headline-lg text-on-surface">
              AI-Assisted Fixes (in development)
            </h3>
            <p className="mb-space-lg font-body-md text-body-md leading-relaxed text-on-surface-variant">
              In the next phase, several AI models will propose patches, and a Semgrep
              re-scan plus a judge model will pick the best one.
            </p>
          </div>

          <div className="flex flex-col gap-1 rounded-lg bg-surface-container-lowest p-space-md text-left font-label-code-md text-label-code-md">
            <div className="mb-space-2xs flex flex-wrap items-center justify-between gap-space-2xs border-b border-glass-line/[0.08] pb-space-xs">
              <span className="font-label-code-sm text-outline">Example diff (planned)</span>
              <span className="flex items-center gap-1 font-label-code-sm text-tertiary-fixed">
                <span className="h-1.5 w-1.5 rounded-full bg-tertiary-container" />
                Planned
              </span>
            </div>
            <div className="text-error opacity-75 line-through">
              {`- app.use(cors({ origin: '*' }))`}
            </div>
            <div className="font-medium text-tertiary">
              {`+ app.use(cors({ origin: process.env.ALLOWED_ORIGIN, credentials: true }))`}
            </div>
          </div>
        </article>

        {/* Feature 2 — Static Analysis First */}
        <article className={CARD_CLASS}>
          <div
            aria-hidden="true"
            data-glow className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-secondary-container/15 blur-3xl transition-all group-hover:bg-secondary-container/25"
          />
          <div>
            <div className="mb-space-md flex h-12 w-12 items-center justify-center rounded-lg bg-surface-container-high text-secondary shadow-[0_0_16px_rgba(112,0,255,0.3)]">
              <Icon name="memory" className="text-[26px]" />
            </div>
            <h3 className="mb-space-xs font-headline-lg text-headline-lg text-on-surface">
              Static Analysis First
            </h3>
            <p className="mb-space-lg font-body-md text-body-md leading-relaxed text-on-surface-variant">
              Deterministic Semgrep rules find the vulnerabilities. In the next phase, AI
              models will propose fixes that are re-scanned before you see them.
            </p>
          </div>

          <div className="flex flex-col gap-space-xs rounded-lg bg-surface-container-lowest p-space-md">
            <div className="flex flex-wrap items-center justify-between gap-space-2xs font-label-code-sm text-label-code-sm">
              <span className="text-on-surface-variant">Custom Semgrep rules</span>
              <span className="font-bold text-primary-fixed-dim">34 rules</span>
            </div>
            <svg
              aria-hidden="true"
              className="h-12 w-full text-primary-container"
              fill="none"
              viewBox="0 0 300 60"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0 45 L40 40 L80 48 L120 30 L160 25 L200 15 L240 18 L280 8 L300 5"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="2.5"
              />
              <path
                d="M0 45 L40 40 L80 48 L120 30 L160 25 L200 15 L240 18 L280 8 L300 5 V60 H0 Z"
                fill="currentColor"
                fillOpacity="0.08"
              />
            </svg>
          </div>
        </article>

        {/* Feature 3 — Plain-English Explanations */}
        <article className={CARD_CLASS}>
          <div
            aria-hidden="true"
            data-glow className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary-container/10 blur-3xl transition-all group-hover:bg-primary-container/20"
          />
          <div>
            <div className="mb-space-md flex h-12 w-12 items-center justify-center rounded-lg bg-surface-container-high text-primary-fixed shadow-[0_0_16px_rgba(0,240,255,0.2)]">
              <Icon name="chat" className="text-[26px]" />
            </div>
            <h3 className="mb-space-xs font-headline-lg text-headline-lg text-on-surface">
              Plain-English Explanations
            </h3>
            <p className="mb-space-lg font-body-md text-body-md leading-relaxed text-on-surface-variant">
              Each finding includes a plain-English message, its CWE and OWASP category,
              severity, and the code excerpt. No cryptic alerts.
            </p>
          </div>

          <div className="flex items-start gap-space-sm rounded-lg bg-surface-container-lowest p-space-md text-left">
            <div className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-surface-container-high">
              <Icon name="psychology" className="text-[14px] text-primary-container" />
            </div>
            <div className="font-body-sm text-body-sm text-on-surface-variant">
              <span className="font-semibold text-primary">Example explanation:</span> The user
              parameter{" "}
              <code className="rounded bg-surface-container px-1 py-0.5 font-label-code-sm text-on-surface">
                params.role
              </code>{" "}
              bypasses authorization middleware, allowing privilege escalation to{" "}
              <code className="rounded bg-surface-container px-1 py-0.5 font-label-code-sm text-error">
                isAdmin
              </code>
              .
            </div>
          </div>
        </article>

        {/* Feature 4 — Scan Findings Dashboard */}
        <article className={CARD_CLASS}>
          <div
            aria-hidden="true"
            data-glow className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-tertiary-container/10 blur-3xl transition-all group-hover:bg-tertiary-container/20"
          />
          <div>
            <div className="mb-space-md flex h-12 w-12 items-center justify-center rounded-lg bg-surface-container-high text-tertiary-fixed shadow-[0_0_16px_rgba(0,249,130,0.25)]">
              <Icon name="shield_with_heart" className="text-[26px]" />
            </div>
            <h3 className="mb-space-xs font-headline-lg text-headline-lg text-on-surface">
              Scan Findings Dashboard
            </h3>
            <p className="mb-space-lg font-body-md text-body-md leading-relaxed text-on-surface-variant">
              Filter findings by category and severity, inspect the code excerpt, and see
              how many files were analysed.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-space-sm rounded-lg bg-surface-container-lowest p-space-md">
            <div className="text-left">
              <p className="font-headline-sm text-headline-sm text-tertiary-fixed">
                Findings dashboard
              </p>
              <p className="font-label-code-sm text-label-code-sm text-outline">
                Filters for category and severity
              </p>
            </div>
            <span className="rounded bg-tertiary-container/15 px-space-xs py-space-3xs font-label-code-sm text-label-code-sm text-tertiary-fixed">
              CWE + OWASP
            </span>
          </div>
        </article>
      </div>
    </section>
  );
}
