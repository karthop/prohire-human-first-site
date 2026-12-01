import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Seo } from "@/components/Seo";
import { CTABand } from "@/sections/CTABand";
import { FaqList } from "@/components/FaqList";
import { Reveal } from "@/components/motion/Reveal";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { OptimizedImage } from "@/components/OptimizedImage";
import prohireMark from "@/assets/proHIRE_Logo_circle_full.png";
import rackAndRobotsLogo from "@/assets/logo-rack-and-robots.png";
import ratchetOutreachLogo from "@/assets/logo-ratchet-outreach.png";
import martinFranchiseLogo from "@/assets/logo-martin-franchise.png";
import huvifitLogo from "@/assets/logo-huvifit.png";
import proscreenLogo from "@/assets/logo-proscreen.png";

const circumstances = [
  {
    heading: "The business evolved.",
    body: "The capabilities, clients or direction of the company changed. The website didn't.",
  },
  {
    heading: "The professional chapter changed.",
    body: "An executive left corporate life to build an advisory, fractional, consulting, board or portfolio career and suddenly needed a professional presence built around the individual rather than an employer.",
  },
  {
    heading: "The positioning wasn't clear.",
    body: "Sometimes the problem isn't really the website. The underlying message isn't clear enough yet to build one.",
  },
];

const audiences = [
  {
    heading: "Executives, Fractional Leaders & Post-Exit Founders",
    body: "For senior leaders building a professional presence beyond the company they currently represent. That may include fractional leadership, independent advisory work, board service, speaking, investing, consulting or a broader portfolio career. We help translate years of operating experience into a clear professional position and build the digital presence around it.",
  },
  {
    heading: "Independent Consultants & Advisors",
    body: "Being good at the work and explaining why someone should hire you are different disciplines. We help consultants clarify what they do, who they do it for, why it matters, and how that story should translate across their messaging, visual identity and website.",
  },
  {
    heading: "Boutique & Professional Services Firms",
    body: "A firm's capabilities can evolve much faster than its website. We work with consulting, advisory and other expertise-driven businesses whose current digital presence no longer reflects the sophistication, capabilities or direction of the company behind it.",
  },
  {
    heading: "Specialized B2B Businesses",
    body: "Complex businesses often face a different challenge: making sophisticated products, systems or services understandable without oversimplifying them. We help structure that complexity into a digital experience that allows prospective customers to understand the business, its capabilities and why they matter.",
  },
];

const capabilities = [
  {
    heading: "Business positioning",
    body: "We work through the audience, the offer, and the difference before any design begins. For some engagements the positioning is already clear. For others this is where most of the value is created.",
  },
  {
    heading: "Website strategy and messaging",
    body: "We agree what the site needs to accomplish, how the information should be organized, what deserves prominence, and how a visitor should move from a first impression to a useful next step.",
  },
  {
    heading: "Website copy",
    body: "We write the headlines, service descriptions, page copy, calls to action, and executive biographies so the words and the design carry the same message.",
  },
  {
    heading: "Website design and development",
    body: "We design and build responsive websites around the engagement rather than fitting the work into a stock template. That includes the desktop and mobile experience and the technical requirements agreed during discovery.",
  },
  {
    heading: "Executive branding",
    body: "We help senior leaders present their experience consistently across their professional presence, including biographies, personal positioning statements, and the visual direction that supports them.",
  },
  {
    heading: "Company LinkedIn pages",
    body: "We set up and improve company LinkedIn pages so the company description, services, and visual presentation match the positioning on the website.",
  },
  {
    heading: "Business-facing LinkedIn content",
    body: (
      <>
        We help companies plan and write business-facing LinkedIn content that supports
        the positioning. Personal LinkedIn profiles and individual career positioning are
        part of{" "}
        <Link
          to="/services/career-advisory"
          className="underline hover:text-foreground transition-colors"
        >
          Career Advisory
        </Link>
        .
      </>
    ),
  },
  {
    heading: "Website integrations",
    body: "We add the practical integrations a site needs, including contact forms, scheduling, and lead routing, based on what the engagement calls for.",
  },
  {
    heading: "Website launch support",
    body: "We handle the technical path to launch, including domain configuration, site structure, performance fundamentals, and search basics, and we make sure you understand how the finished site works.",
  },
];

interface Project {
  name: string;
  category: string;
  /** Optional qualifier shown beside the category, e.g. a product rather than a site. */
  format?: string;
  context: string;
  /** Live site. Null means the URL has not been supplied yet. */
  url: string | null;
  /** Supplied logo asset. Null falls back to a typographic panel. */
  logo: string | null;
  logoAlt: string;
  /** Per-logo optical sizing so unlike aspect ratios carry comparable weight. */
  compactLogoClass: string;
  panelLogoClass: string;
  /** Dark-lettered marks use the same fixed light inset in both site themes. */
  lightLogoInset?: boolean;
  /** Visitors are already on this site, so no external CTA is shown. */
  internal?: boolean;
  /** Only published projects render. */
  published: boolean;
}

const projects: Project[] = [
  {
    name: "Rack & Robots",
    category: "Warehouse Automation & Intralogistics",
    context:
      "A technical, product-intensive business requiring a digital presence capable of communicating warehouse automation, robotics, storage systems and integrated solutions clearly to enterprise buyers.",
    url: "https://www.rackandrobots.com",
    logo: rackAndRobotsLogo,
    logoAlt: "Rack & Robots",
    compactLogoClass: "w-[92%] h-[82%]",
    panelLogoClass: "w-[88%] h-[78%]",
    published: true,
  },
  {
    name: "Ratchet Outreach",
    category: "Revenue Growth Advisory & Marketing",
    context:
      "A professional-services presence designed to translate expertise, methodology and commercial value into a clear and credible market story.",
    url: "https://ratchetoutreach.com",
    logo: ratchetOutreachLogo,
    logoAlt: "Ratchet Outreach",
    compactLogoClass: "w-[88%] h-[88%]",
    panelLogoClass: "w-[82%] h-[82%]",
    lightLogoInset: true,
    published: true,
  },
  {
    name: "Martin Franchise Consultants",
    category: "Franchise Advisory",
    context:
      "A consultant-led business where personal credibility, professional positioning and the service offering needed to operate together as one brand.",
    url: "https://martinfranchiseconsultants.com",
    logo: martinFranchiseLogo,
    logoAlt: "Martin Franchise Consultants",
    compactLogoClass: "w-[92%] h-[84%]",
    panelLogoClass: "w-[86%] h-[80%]",
    lightLogoInset: true,
    published: true,
  },
  {
    name: "HuviFit",
    category: "AI-Powered Personal Fitness & Training App",
    context:
      "A consumer-facing fitness platform combining brand development, digital product experience and web presence.",
    url: "https://huvifit.com",
    logo: huvifitLogo,
    logoAlt: "HuviFit",
    compactLogoClass: "w-[88%] h-[80%]",
    panelLogoClass: "w-[82%] h-[76%]",
    lightLogoInset: true,
    published: true,
  },
  {
    name: "proSCREEN by proHIRE resources",
    category: "AI-Driven Resume Matching Technology",
    format: "Web Application",
    context:
      "A purpose-built recruiting application designed to help evaluate candidate resumes against active positions, assess fit and readiness, support recruiter decision-making, and manage the workflow from initial resume review through candidate disposition. Not a marketing site, but the same discipline applied to a working product.",
    url: "https://app.prohireresources.com",
    logo: proscreenLogo,
    logoAlt: "proSCREEN by proHIRE resources",
    compactLogoClass: "w-full h-full scale-[1.16]",
    panelLogoClass: "w-[92%] h-[92%] scale-[1.12]",
    published: true,
  },
  {
    name: "proHIRE resources",
    category: "Executive Search & Recruiting Advisory",
    context:
      "A multi-practice digital presence bringing executive search, organizational advisory, growth support and senior career strategy together under one coherent brand and service architecture.",
    url: null,
    logo: prohireMark,
    logoAlt: "proHIRE resources",
    compactLogoClass: "w-full h-full scale-[1.12]",
    panelLogoClass: "w-[78%] h-[78%]",
    internal: true,
    published: true,
  },
];

const method = [
  {
    number: "01",
    phase: "Discovery",
    body: "We start with the objective, audience and current position. What are you building toward? Who needs to understand it? What should they understand? What's working today, and what's getting in the way?",
  },
  {
    number: "02",
    phase: "Design",
    body: "We establish positioning, messaging, site architecture and visual direction before development begins. The strategy drives the design, not the other way around.",
  },
  {
    number: "03",
    phase: "Execute",
    body: "We bring the strategy to life through content, design, development, integrations and the technical build. Review points throughout the engagement keep the work collaborative without creating unnecessary project drag.",
  },
  {
    number: "04",
    phase: "Embed",
    body: "We launch, connect the required infrastructure, test the experience across devices and make sure you understand how the finished system works.",
  },
];

const faq = [
  {
    q: "How long does an engagement take?",
    a: "Many engagements can move from kickoff to launch within a few weeks. Timing depends on scope, content readiness, integrations and how much positioning work needs to happen before the build begins. We'll establish the expected timeline before work starts.",
  },
  {
    q: "Do I own the finished site?",
    a: "Yes. Your domain and core accounts remain under your control. Once the engagement is complete, you aren't required to maintain an ongoing relationship with proHIRE simply to keep your website operating.",
  },
  {
    q: "Can you help write or refine the copy?",
    a: "Yes. Messaging is part of the work when it's needed. We can help develop or refine positioning, service language, headlines, biographies and core page content so the words and design are working toward the same objective.",
  },
  {
    q: "Do you only work with executives and consulting firms?",
    a: "No. The common denominator isn't an industry. It's expertise. We're best suited to executives, consultants, professional-services firms and specialized businesses where credibility, clarity and communicating complex value matter.",
  },
];

const ProjectPanel = ({ project }: { project: Project }) => {
  return (
    <div className="relative aspect-[16/10] flex items-center justify-center overflow-hidden bg-[hsl(218,55%,14%)] p-6 lg:p-10">
      <div
        className={`w-[78%] max-w-[420px] h-[74%] flex items-center justify-center px-8 py-6 ${
          project.lightLogoInset
            ? "rounded-lg bg-[hsl(var(--logo-plate))] shadow-premium"
            : "bg-transparent"
        }`}
      >
        {project.logo ? (
          <OptimizedImage
            src={project.logo}
            alt={project.logoAlt}
            className={`${project.panelLogoClass} [&_img]:object-contain`}
            placeholder="bg-transparent"
          />
        ) : (
          <span className="font-serif text-2xl lg:text-3xl px-8 text-center text-[hsl(218,55%,14%)]/80">
            {project.name}
          </span>
        )}
      </div>
    </div>
  );
};

export default function DigitalPositioning() {
  const published = projects.filter((p) => p.published);
  const workLead =
    published.length === 1 && published[0].internal
      ? "Start with the site you are reading. It was built the same way every engagement is: positioning first, architecture second, design and build last."
      : "Digital positioning and website engagements across professional services, technical B2B and consumer businesses, shown as finished work rather than written case studies. Where the business need calls for it, the same work extends into digital products.";

  return (
    <div className="min-h-screen pt-20 bg-background">
      <Seo
        title="Digital Positioning & Web Design | proHIRE resources"
        description="Business positioning, website strategy and messaging, website copy, design and development, executive branding, company LinkedIn pages, integrations, and launch support."
      />

      {/* Hero */}
      <section className="bg-primary text-primary-foreground brush-texture">
        <div className="container-editorial py-12 lg:py-18">
          <Link
            to="/services"
            className="text-xs uppercase tracking-[0.2em] text-primary-foreground/60 hover:text-primary-foreground transition-colors"
          >
            ← All capabilities
          </Link>
          <div className="mt-6 text-xs uppercase tracking-[0.2em] text-accent-on-dark mb-6">
            Digital Positioning & Web Design
          </div>
          <h1 className="font-serif text-4xl lg:text-6xl leading-[1.1] max-w-4xl">
            Positioning, branding, messaging and digital presence for companies,
            consultants, and executives.
          </h1>
          <div className="mt-8 max-w-3xl space-y-5 text-lg lg:text-xl text-primary-foreground/85 font-normal leading-relaxed">
            <p>
              We work with companies, independent consultants, and expertise-driven firms
              on positioning, messaging, website design and development, executive
              branding, and company presence on LinkedIn.
            </p>
            <p>
              We agree what the business needs to communicate before we design anything,
              then write, design, build, and launch the presence that carries it.
            </p>
          </div>
          <div className="mt-10">
            <MagneticButton
              to="/contact"
              className="link-arrow gap-2 bg-primary-foreground text-primary px-7 py-4 text-sm font-medium hover:bg-primary-foreground/90 transition-colors"
              strength={8}
            >
              Start a Conversation <ArrowRight className="w-4 h-4" />
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* Early proof: compact selected work strip */}
      <section className="py-10 lg:py-12 border-b border-border">
        <div className="container-editorial">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Selected work
            </div>
            <a
              href="#selected-work"
              className="inline-flex items-center gap-2 text-sm font-medium text-foreground link-arrow"
            >
              See the full portfolio <ArrowRight className="w-4 h-4" />
            </a>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 grid-rows-3 sm:grid-rows-2 gap-4">
            {published.map((p) => {
              const card = (
                <div className="group flex flex-col items-center text-center h-full rounded-xl p-5 lg:p-7 transition-all duration-300 hover:shadow-premium bg-[hsl(218,55%,14%)] text-white">
                  <div
                    className={`h-24 lg:h-28 w-full flex items-center justify-center mb-5 px-4 py-3 overflow-hidden ${
                      p.lightLogoInset
                        ? "rounded-lg bg-[hsl(var(--logo-plate))] shadow-premium"
                        : "bg-transparent"
                    }`}
                  >
                    {p.logo ? (
                      <img
                        src={p.logo}
                        alt={p.logoAlt}
                        loading="lazy"
                        className={`${p.compactLogoClass} object-contain transition-transform duration-300 group-hover:scale-[1.04]`}
                      />
                    ) : (
                      <span className="font-serif text-xl text-center text-[hsl(218,55%,14%)]/80">
                        {p.name}
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] lg:text-xs uppercase tracking-[0.16em] text-white/65">
                    {p.category}
                    {p.format && (
                      <span className="normal-case tracking-normal"> · {p.format}</span>
                    )}
                  </p>
                </div>
              );
              return p.url ? (
                <a
                  key={p.name}
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${p.name} - ${p.category} (opens in a new tab)`}
                  className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-xl"
                >
                  {card}
                </a>
              ) : (
                <div key={p.name} className="rounded-xl">
                  {card}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why this work exists */}
      <section className="py-12 lg:py-16 border-b border-border">
        <div className="container-editorial grid lg:grid-cols-12 gap-12">
          <Reveal variant="rise" className="lg:col-span-4">
            <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">
              Why this work exists
            </div>
            <h2 className="font-serif text-3xl lg:text-4xl text-foreground leading-tight">
              The work is often stronger than the website representing it.
            </h2>
          </Reveal>
          <Reveal variant="rise" delay={120} className="lg:col-span-8">
            <div className="text-foreground text-lg leading-relaxed font-normal space-y-5">
              <p>
                Over years of working with business owners, executives, consultants and
                professional-services leaders, we kept encountering the same disconnect:
                sophisticated people doing genuinely good work represented by websites and
                messaging that didn't reflect the caliber of what they actually did.
              </p>
              <p className="text-muted-foreground">The circumstances vary.</p>
            </div>

            <ul className="mt-8 divide-y divide-border border-y border-border">
              {circumstances.map((c) => (
                <li key={c.heading} className="grid md:grid-cols-12 gap-4 md:gap-6 py-6">
                  <h3 className="md:col-span-5 font-serif text-xl text-foreground leading-snug">
                    {c.heading}
                  </h3>
                  <p className="md:col-span-7 text-muted-foreground font-normal leading-relaxed">
                    {c.body}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-8 text-foreground text-lg leading-relaxed font-normal space-y-5">
              <p>
                We started doing this work because those conversations were already
                happening.
              </p>
              <p>
                Today, we bring the same approach to digital positioning that we use
                throughout proHIRE: understand the objective first, challenge assumptions
                when necessary, design around the audience, and then execute.
              </p>
              <p>
                For expertise-driven businesses and senior professionals, a website is often
                where someone goes to validate what they've already heard about you.
              </p>
              <p>
                A referral checks you out. A prospective client looks at the firm. A former
                colleague considers bringing you into an engagement. A potential partner
                wants to understand what you do.
              </p>
              <p>What they find should reinforce the reputation that got them there.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Who it's for */}
      <section className="py-16 bg-secondary/40 border-b border-border">
        <div className="container-editorial">
          <div className="grid lg:grid-cols-12 gap-12 mb-12">
            <Reveal variant="rise" className="lg:col-span-4">
              <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">
                Who it's for
              </div>
              <h2 className="font-serif text-3xl lg:text-4xl text-foreground leading-tight">
                Where this work fits.
              </h2>
            </Reveal>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {audiences.map((a) => (
              <div key={a.heading} className="card-static p-8 lg:p-10">
                <h3 className="font-serif text-xl text-foreground mb-4 leading-snug">
                  {a.heading}
                </h3>
                <p className="text-muted-foreground font-normal leading-relaxed">{a.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className="py-16">
        <div className="container-editorial">
          <div className="grid lg:grid-cols-12 gap-12 mb-12">
            <Reveal variant="rise" className="lg:col-span-4">
              <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">
                What's included
              </div>
              <h2 className="font-serif text-3xl lg:text-4xl text-foreground leading-tight">
                What we do.
              </h2>
            </Reveal>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {capabilities.map((c) => (
              <div key={c.heading} className="card-static p-8 lg:p-10">
                <h3 className="font-serif text-xl text-foreground mb-4">{c.heading}</h3>
                <p className="text-muted-foreground font-normal leading-relaxed">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How we think about the work */}
      <section className="py-16 bg-primary text-primary-foreground brush-texture">
        <div className="container-editorial grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <div className="text-xs uppercase tracking-[0.2em] text-primary-foreground/60 mb-4">
              How we think about the work
            </div>
            <h2 className="font-serif text-3xl lg:text-4xl leading-tight">
              The website isn't automatically the answer.
            </h2>
          </div>
          <div className="lg:col-span-8">
            <ul className="divide-y divide-primary-foreground/15 border-y border-primary-foreground/15">
              <li className="py-6 font-serif text-xl lg:text-2xl leading-snug">
                Some companies need a new website.
              </li>
              <li className="py-6 font-serif text-xl lg:text-2xl leading-snug">
                Some companies need a clearer message, a stronger structure, or better
                visual presentation on the site they already have.
              </li>
              <li className="py-6 font-serif text-xl lg:text-2xl leading-snug">
                Some companies need to resolve their positioning first, because rebuilding
                before that produces a better-looking version of the same problem.
              </li>
            </ul>
            <div className="mt-8 space-y-4 text-primary-foreground/85 font-normal text-lg leading-relaxed">
              <p>We will tell you which of these we think you are dealing with.</p>
              <p>
                We do not begin with page counts, templates, or predetermined packages. We
                begin with what the business needs to communicate.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Selected work */}
      {published.length > 0 && (
        <section id="selected-work" className="py-16 border-b border-border scroll-mt-24">
          <div className="container-editorial">
            <div className="grid lg:grid-cols-12 gap-12 mb-12">
              <Reveal variant="rise" className="lg:col-span-5">
                <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">
                  Selected work
                </div>
                <h2 className="font-serif text-3xl lg:text-4xl text-foreground leading-tight">
                  The work, not the case study.
                </h2>
              </Reveal>
              <p className="lg:col-span-6 lg:col-start-7 text-muted-foreground font-normal text-lg leading-relaxed">
                {workLead}
              </p>
            </div>

            <div className="divide-y divide-border border-t border-border">
              {published.map((p, i) => {
                const media = (
                  <div className={`lg:col-span-7 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                    <ProjectPanel project={p} />
                  </div>
                );
                const copy = (
                  <div
                    className={`lg:col-span-5 flex flex-col justify-center ${
                      i % 2 === 1 ? "lg:order-1" : ""
                    }`}
                  >
                    <div className="text-xs uppercase tracking-[0.18em] text-accent mb-4">
                      {p.category}
                      {p.format && (
                        <span className="text-muted-foreground"> · {p.format}</span>
                      )}
                    </div>
                    <h3 className="font-serif text-2xl lg:text-3xl text-foreground leading-snug mb-4">
                      {p.name}
                    </h3>
                    <p className="text-muted-foreground font-normal leading-relaxed">
                      {p.context}
                    </p>
                    {p.url && (
                      <span className="link-arrow mt-8 inline-flex items-center gap-2 text-sm font-medium text-foreground">
                        Visit Site
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    )}
                  </div>
                );

                const body = (
                  <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                    {media}
                    {copy}
                  </div>
                );

                return (
                  <Reveal key={p.name} variant="rise" className="block py-12 first:pt-12">
                    {p.url ? (
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${p.name} - visit site (opens in a new tab)`}
                        className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                      >
                        {body}
                      </a>
                    ) : (
                      body
                    )}
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* How we work */}
      <section className="py-16 bg-secondary/40 border-b border-border">
        <div className="container-editorial">
          <div className="grid lg:grid-cols-12 gap-12">
            <Reveal variant="rise" className="lg:col-span-4">
              <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">
                How we work
              </div>
              <h2 className="font-serif text-3xl lg:text-4xl text-foreground leading-tight">
                Discovery → Design → Execute → Embed.
              </h2>
              <p className="mt-4 text-muted-foreground font-normal leading-relaxed">
                The same four phases we run everywhere else at proHIRE, applied to the
                texture of this work.
              </p>
            </Reveal>
            <div className="lg:col-span-8 divide-y divide-border border-y border-border">
              {method.map((m) => (
                <div key={m.phase} className="py-6">
                  <div className="flex items-baseline gap-4 mb-2">
                    <span className="text-xs tracking-[0.18em] text-accent">{m.number}</span>
                    <span className="font-serif text-lg text-foreground">{m.phase}</span>
                  </div>
                  <p className="text-muted-foreground font-normal leading-relaxed">{m.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Built to be yours */}
      <section className="py-16">
        <div className="container-editorial grid lg:grid-cols-12 gap-12">
          <Reveal variant="rise" className="lg:col-span-4">
            <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">
              Ownership
            </div>
            <h2 className="font-serif text-3xl lg:text-4xl text-foreground leading-tight">
              Built to be yours.
            </h2>
          </Reveal>
          <Reveal variant="rise" delay={120} className="lg:col-span-8">
            <p className="font-serif text-2xl lg:text-3xl text-foreground leading-snug border-l border-accent pl-6">
              You keep control of your website, your domain, and your accounts.
            </p>
            <div className="mt-8 space-y-5 text-foreground text-lg font-normal leading-relaxed">
              <p>
                Your domain, accounts and core digital infrastructure remain under your
                control. We don't retain ownership of your domain or make access to your own
                digital presence dependent on an ongoing relationship with us.
              </p>
              <p>Some clients want continued support after launch. Others don't. Either is fine.</p>
              <p>
                The objective is to build something that works for you, not dependency on us.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-12 border-y border-border bg-secondary/40">
        <div className="container-editorial grid lg:grid-cols-12 gap-8">
          <h2 className="lg:col-span-4 font-serif text-2xl lg:text-3xl">Beyond the public-facing website.</h2>
          <p className="lg:col-span-8 text-muted-foreground text-lg leading-relaxed">When the need is managing customer relationships, sales activity, and internal workflows, that work runs through <Link to="/services/custom-crm-design" className="underline text-foreground">Custom CRM Design</Link>. It is a separate capability, designed around how your team operates.</p>
        </div>
      </section>

      <FaqList items={faq} />

      <CTABand
        eyebrow="Start a Conversation"
        title="Start with a conversation."
        body="You don't need to know how many pages you need, what platform you should use or exactly what the finished site should look like. That's part of the work. Tell us what you're building, changing or preparing for. We'll give you a candid view of what the digital presence needs to accomplish and whether we're the right partner to help."
        ctaLabel="Start a Conversation"
        ctaHref="/contact"
      />

      <div className="py-12 bg-background">
        <div className="container-editorial">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-foreground border-b border-foreground/30 pb-1 hover:border-foreground transition-colors"
          >
            <ArrowUpRight className="w-4 h-4 rotate-180" /> All services
          </Link>
        </div>
      </div>
    </div>
  );
}
