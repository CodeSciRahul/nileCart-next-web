import Link from "next/link";
import MarketingShell from "@/components/marketing/MarketingShell";
import Reveal from "@/components/motion/Reveal";

export default function LegalDocumentPage({
  eyebrow = "Legal",
  title,
  subtitle,
  effectiveDate,
  websiteUrl = "https://beta.nilescart.com",
  highlights = [],
  sections = [],
  siblingLink,
}) {
  return (
    <MarketingShell>
      <section className="border-b border-border atmosphere-panel py-14 md:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-brand-amber">
            {eyebrow}
          </p>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            {title}
          </h1>
          {subtitle ? (
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-brand-gray md:text-base">
              {subtitle}
            </p>
          ) : null}

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-brand-gray">
            <span>
              <strong className="font-semibold text-foreground">
                Effective Date:
              </strong>{" "}
              {effectiveDate}
            </span>
            <span>
              <strong className="font-semibold text-foreground">
                Platform:
              </strong>{" "}
              {websiteUrl}
            </span>
          </div>

          {highlights.length > 0 ? (
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="border border-border bg-brand-white/80 px-4 py-3.5"
                >
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-amber">
                    {item.label}
                  </p>
                  <p className="mt-1 text-sm font-medium text-foreground">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="space-y-10">
            {sections.map((section, index) => (
              <Reveal
                key={section.id || section.heading}
                delay={Math.min(index * 20, 120)}
              >
                <article
                  id={section.id}
                  className="scroll-mt-24 border-b border-border/70 pb-8 last:border-b-0 last:pb-0"
                >
                  <h2 className="font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                    {section.heading}
                  </h2>

                  {section.paragraphs?.map((text, idx) => (
                    <p
                      key={idx}
                      className="mt-3 text-sm leading-relaxed text-brand-gray sm:text-base"
                    >
                      {text}
                    </p>
                  ))}

                  {section.subsections?.map((sub) => (
                    <div key={sub.subheading} className="mt-5">
                      <h3 className="text-sm font-bold text-foreground sm:text-base">
                        {sub.subheading}
                      </h3>
                      {sub.paragraphs?.map((text, idx) => (
                        <p
                          key={idx}
                          className="mt-2 text-sm leading-relaxed text-brand-gray sm:text-base"
                        >
                          {text}
                        </p>
                      ))}
                      {sub.bullets?.length ? (
                        <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-brand-gray sm:text-base">
                          {sub.bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  ))}

                  {section.bullets?.length ? (
                    <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-brand-gray sm:text-base">
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  ) : null}

                  {section.details?.length ? (
                    <dl className="mt-4 grid gap-2.5 border border-border bg-brand-cream/40 p-4 text-sm sm:grid-cols-2">
                      {section.details.map((item) => (
                        <div key={item.label}>
                          <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-gray">
                            {item.label}
                          </dt>
                          <dd className="mt-0.5 font-medium text-foreground">
                            {item.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8">
            {siblingLink ? (
              <Link
                href={siblingLink.href}
                className="text-sm font-semibold text-foreground underline underline-offset-4 transition hover:text-brand-amber"
              >
                {siblingLink.label} →
              </Link>
            ) : (
              <span />
            )}
            <Link
              href="/help"
              className="inline-flex border border-foreground/20 px-5 py-2.5 text-sm font-semibold transition hover:border-brand-amber"
            >
              Help &amp; Support
            </Link>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
