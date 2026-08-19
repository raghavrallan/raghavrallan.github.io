import { principles, valueProps } from "@/content/capabilities";
import { Reveal } from "../ui/Reveal";

export function Principles() {
  return (
    <div className="space-y-14">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {principles.map((principle, i) => (
          <Reveal key={principle.n} delay={i * 40}>
            <article className="rr-panel rr-panel-hover h-full p-5">
              <span className="font-mono text-[11px] text-ok">
                {principle.n}
              </span>
              <h3 className="mt-3 text-[15px] font-medium text-fg">
                {principle.title}
              </h3>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-muted">
                {principle.detail}
              </p>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div className="rr-panel overflow-hidden">
          <div className="rr-titlebar justify-between">
            <span className="flex gap-1.5">
              <i className="h-2 w-2 rounded-full bg-crit/70" />
              <i className="h-2 w-2 rounded-full bg-warn/70" />
              <i className="h-2 w-2 rounded-full bg-ok/70" />
            </span>
            <span className="font-mono text-[10.5px] normal-case tracking-normal text-dim">
              ~/hiring — why this engineer
            </span>
            <span className="w-8" />
          </div>

          <div className="px-5 py-5 font-mono text-[13px] sm:px-6">
            <p className="text-dim">
              <span className="text-ok">$</span> assess --candidate
              raghav-rallan --lens=production
            </p>

            <dl className="mt-5 space-y-5">
              {valueProps.map((prop) => (
                <div key={prop.claim} className="grid gap-1.5">
                  <dt className="flex gap-2.5 text-fg">
                    <span className="select-none text-ok">✓</span>
                    {prop.claim}
                  </dt>
                  <dd className="pl-6 font-sans text-[13.5px] leading-relaxed text-muted">
                    {prop.evidence}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-6 text-dim">
              <span className="text-ok">$</span>{" "}
              <span className="rr-caret" />
            </p>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
