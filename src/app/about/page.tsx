import Image from "next/image";
import { asset } from "@/config/site";
import { JsonLd } from "@/components/JsonLd";
import { Marquee, ProcessSteps } from "@/components/blocks";
import { CtaPanel, PageHero, SectionHeading } from "@/components/ui";
import { processSteps, techStack } from "@/data/content";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Us: Software, AI & Marketing Company in India",
  description:
    "2Stack Technologies is an India-based team that builds software and AI and markets it too. Learn what the 2S stands for and how we work.",
  path: "/about",
});

const values = [
  { title: "Engineering first", text: "We write clean, tested and documented code, because every shortcut becomes someone's problem later." },
  { title: "Honest scoping", text: "We tell you what you need, not what bills the most. Sometimes that means telling you not to build." },
  { title: "You own everything", text: "The code, cloud, domains and ad accounts are in your name from day one, with no lock-in." },
  { title: "Growth is the goal", text: "A launch is the start, not the finish. We measure success by users, leads and revenue." },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "About", path: "/about" }])} />
      <PageHero
        eyebrow="About 2Stack"
        title={<>Engineers and marketers who <span className="text-gradient">ship</span>, not just pitch.</>}
        intro="2Stack Technologies is a software and digital marketing company based in India. We build the product, the platform and the plan to grow it, all with one team."
        crumbs={[{ name: "About", path: "/about" }]}
      />

      <section className="section-y bg-white">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div data-reveal className="relative mx-auto w-full max-w-md">
            <div aria-hidden className="absolute inset-[6%] rounded-full bg-[radial-gradient(closest-side,rgba(47,107,255,0.25),transparent)]" />
            <Image src={asset("/brand/logo-mark.png")} alt="The 2Stack Technologies 2S mark: two stacked layers joined by an orbit" width={512} height={512} className="relative" />
          </div>
          <div>
            <SectionHeading eyebrow="Why “Two Stack”?" title="Two stacks. One team." />
            <div className="mt-6 space-y-5 text-lead">
              <p data-reveal>
                Every growing business needs two stacks working together: a <strong className="text-navy-950">technology stack</strong> that runs the business,
                and a <strong className="text-navy-950">growth stack</strong> that brings in customers.
              </p>
              <p data-reveal>
                Our logo shows both. There is the steel &ldquo;2&rdquo; and the blue &ldquo;S&rdquo;, the layered base everything is built on, and the orange orbit that connects them.
                That orbit is the team that makes the two work as one.
              </p>
              <p data-reveal className="eyebrow !text-[0.85rem] text-orange-600">Stack · Innovate · Transform</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-x">
          <SectionHeading eyebrow="What we value" title="How we work with you." />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <li key={v.title} data-reveal className="card p-7">
                <span className="font-mono text-sm text-orange-600">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-h3 mt-4">{v.title}</h3>
                <p className="mt-2 text-[0.95rem]">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="Process" title="Five steps from idea to growth." />
          <div className="mt-16"><ProcessSteps steps={processSteps} /></div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-x mb-8">
          <h2 className="eyebrow text-center text-blue-600">Tools we use in production</h2>
        </div>
        <Marquee items={techStack} />
      </section>

      <CtaPanel title="Let's build something that lasts." />
    </>
  );
}
