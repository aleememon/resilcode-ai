import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";

const CARD_CLASS =
  "group flex flex-col justify-between rounded-xl border border-glass-line/[0.08] bg-surface-container-low p-space-lg shadow-md transition-all duration-300 hover:border-primary-container/30 hover:bg-surface-container hover:shadow-photon";

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-title"
      className="snap-anchor page-container w-full py-space-3xl"
    >
      <SectionHeading
        eyebrow="Execution Pipeline"
        eyebrowClassName="text-secondary"
        title="From Upload to Findings in 3 Steps"
        description="A deterministic workflow: ingest code, run custom Semgrep rules, and review the findings."
        id="how-it-works-title"
      />

      <div className="grid grid-cols-1 gap-space-lg md:grid-cols-3">
        {/* Step 1 */}
        <article className={`${CARD_CLASS} glass-sheen`}>
          <div>
            <div className="mb-space-md flex items-center justify-between">
              <span className="font-label-code-lg text-label-code-lg font-semibold text-primary-container">
                01 / INGEST CODE
              </span>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-container-high text-primary transition-transform group-hover:scale-110">
                <Icon name="file_upload" className="text-[20px]" />
              </div>
            </div>
            <h3 className="mb-space-xs font-headline-md text-headline-md text-on-surface">
              Zip Archive or GitHub Import
            </h3>
            <p className="mb-space-lg font-body-md text-body-md text-on-surface-variant">
              Upload a .zip archive, or sign in with GitHub and import a branch.
            </p>
          </div>

          <div className="flex flex-col gap-space-xs rounded-lg bg-surface-container-lowest p-space-md">
            <div className="flex items-center justify-between rounded bg-surface-container p-space-sm text-left">
              <div className="flex items-center gap-space-xs">
                <Icon
                  name="folder_zip"
                  className="text-[18px] text-primary-container"
                />
                <span className="font-label-code-sm text-label-code-sm text-on-surface">
                  Example: project.zip
                </span>
              </div>
              <span className="font-label-code-sm text-label-code-sm text-tertiary-fixed">
                —
              </span>
            </div>
            <div className="flex items-center justify-between rounded bg-surface-container p-space-sm text-left">
              <div className="flex items-center gap-space-xs">
                <Icon
                  name="account_tree"
                  className="text-[18px] text-secondary"
                />
                <span className="font-label-code-sm text-label-code-sm text-on-surface">
                  main
                </span>
              </div>
              <span className="font-label-code-sm text-label-code-sm text-primary-container">
                Example
              </span>
            </div>
          </div>
        </article>

        {/* Step 2 */}
        <article className={`${CARD_CLASS} glass-sheen`}>
          <div>
            <div className="mb-space-md flex items-center justify-between">
              <span className="font-label-code-lg text-label-code-lg font-semibold text-primary-container">
                02 / STATIC ANALYSIS
              </span>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-container-high text-primary transition-transform group-hover:scale-110">
                <Icon name="account_tree" className="text-[20px]" />
              </div>
            </div>
            <h3 className="mb-space-xs font-headline-md text-headline-md text-on-surface">
              Semgrep Static Analysis
            </h3>
            <p className="mb-space-lg font-body-md text-body-md text-on-surface-variant">
              Semgrep rules scan your code for injection flaws, hardcoded
              secrets, and misconfigurations, with each finding mapped to a CWE
              and OWASP category.
            </p>
          </div>

          <div className="flex flex-col gap-space-xs rounded-lg bg-surface-container-lowest p-space-md">
            <div className="font-label-code-sm text-label-code-sm text-on-surface-variant">
              Rule-based detection
            </div>
            <div className="font-label-code-sm text-label-code-sm text-on-surface-variant">
              Runs offline in an isolated container
            </div>
            <span className="w-fit rounded bg-tertiary-container/15 px-space-2xs py-space-3xs font-label-code-sm text-label-code-sm font-semibold text-tertiary-fixed">
              CWE + OWASP MAPPED
            </span>
          </div>
        </article>

        {/* Step 3 */}
        <article className={`${CARD_CLASS} glass-sheen`}>
          <div>
            <div className="mb-space-md flex items-center justify-between">
              <span className="font-label-code-lg text-label-code-lg font-semibold text-primary-container">
                03 / PATCH (PLANNED)
              </span>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-container-high text-primary transition-transform group-hover:scale-110">
                <Icon name="magic_button" className="text-[20px]" />
              </div>
            </div>
            <h3 className="mb-space-xs font-headline-md text-headline-md text-on-surface">
              Review and Patch (planned for FYP-II)
            </h3>
            <p className="mb-space-lg font-body-md text-body-md text-on-surface-variant">
              Side-by-side fix previews and downloadable patched projects are
              planned for the next phase.
            </p>
          </div>

          <div className="flex flex-col gap-space-xs rounded-lg bg-surface-container-lowest p-space-md">
            <span className="w-fit rounded bg-tertiary-container/15 px-space-2xs py-space-3xs font-label-code-sm text-label-code-sm font-semibold text-tertiary-fixed">
              Coming in FYP-II
            </span>
          </div>
        </article>
      </div>
    </section>
  );
}
