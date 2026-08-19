import { profile } from "@/content/profile";
import { SystemConsole } from "../system/SystemConsole";
import { Arrow, StatusDot } from "../ui/primitives";
import { Reveal } from "../ui/Reveal";

const channels = [
  { label: "email", value: profile.email, href: `mailto:${profile.email}` },
  { label: "phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
  { label: "github", value: "github.com/raghavrallan", href: profile.github },
  { label: "linkedin", value: "linkedin.com/in/raghavrallan", href: profile.linkedin },
];

export function Contact() {
  return (
    <div className="grid items-start gap-6 lg:grid-cols-[0.92fr_1.08fr]">
      <Reveal>
        <div className="rr-panel overflow-hidden">
          <div className="rr-titlebar justify-between">
            <span className="flex items-center gap-2">
              <StatusDot />
              accepting connections
            </span>
            <span className="font-mono text-[10.5px] normal-case tracking-normal text-dim">
              {profile.timezone}
            </span>
          </div>

          <div className="p-5">
            <h3 className="text-xl font-semibold tracking-tight text-fg">
              Let&apos;s talk about your systems
            </h3>
            <p className="mt-3 text-[14px] leading-relaxed text-muted">
              {profile.availability}. If you are building a platform, migrating
              to Kubernetes, tightening reliability, or need one engineer who can
              follow a problem from the browser down to the cloud substrate —
              that is the work I do.
            </p>

            <dl className="mt-6 divide-y divide-line border-y border-line">
              {channels.map((channel) => (
                <div
                  key={channel.label}
                  className="flex items-center justify-between gap-4 py-3"
                >
                  <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-dim">
                    {channel.label}
                  </dt>
                  <dd>
                    <a
                      href={channel.href}
                      target={channel.href.startsWith("http") ? "_blank" : undefined}
                      rel={channel.href.startsWith("http") ? "noreferrer" : undefined}
                      className="font-mono text-[12.5px] text-muted underline decoration-line-strong underline-offset-4 transition-colors hover:text-ok"
                    >
                      {channel.value}
                    </a>
                  </dd>
                </div>
              ))}
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-dim">
                  location
                </dt>
                <dd className="font-mono text-[12.5px] text-muted">
                  {profile.location}
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={`mailto:${profile.email}`}
                className="group inline-flex items-center gap-2 rounded-lg bg-ok px-4 py-2.5 text-[13.5px] font-medium text-ink transition-transform hover:-translate-y-0.5"
              >
                Start a conversation
                <Arrow className="transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href={profile.resumePath}
                download
                className="inline-flex items-center gap-2 rounded-lg border border-line-strong bg-panel px-4 py-2.5 text-[13.5px] text-muted transition-colors hover:border-dim hover:text-fg"
              >
                Download resume
              </a>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal delay={80}>
        <SystemConsole />
      </Reveal>
    </div>
  );
}
