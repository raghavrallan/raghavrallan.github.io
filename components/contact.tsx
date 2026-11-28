import { profile } from "@/lib/content";
import { ContactForm } from "@/components/contact-form";
import { SectionHeading } from "@/components/section-heading";
import { Shell } from "@/components/shell";

const channels = [
  { label: "Direct Email", value: profile.email, href: `mailto:${profile.email}` },
  { label: "Open Source Repositories", value: profile.githubLabel, href: profile.github },
  { label: "Professional Network", value: profile.linkedinLabel, href: profile.linkedin },
];

export function Contact() {
  return (
    <section id="contact" className="border-b border-line py-16 md:py-24">
      <Shell>
        <SectionHeading
          index="// Initiate engagement"
          title="Have an ambitious idea? Let's engineer it."
          body="Whether it is cloud modernization, infrastructure automation, RLHF pipeline engineering, or building high-scale full stack platforms, my inbox is always open."
        />
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <ul className="space-y-4 lg:col-span-5">
            {channels.map((channel) => (
              <li key={channel.label} className="border border-line bg-surface p-5">
                <p className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-ink-muted">{channel.label}</p>
                <a
                  href={channel.href}
                  className="mt-2 inline-block text-ink underline decoration-line underline-offset-4 hover:text-accent"
                  {...(channel.href.startsWith("http")
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                >
                  {channel.value}
                </a>
              </li>
            ))}
          </ul>
          <div className="border border-line bg-surface p-5 md:p-6 lg:col-span-7">
            <h3 className="font-display text-headline-sm text-ink">Transmit Message</h3>
            <p className="mt-2 text-ink-soft">Direct dispatch to my engineering inbox.</p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </Shell>
    </section>
  );
}
