const phases = [
  { name: "Planning", services: [
    { title: "Job Description Development", body: "We help clients define job responsibilities, qualifications and performance expectations to attract the right candidates." },
    { title: "Salary & Market Analysis", body: "We evaluate compensation expectations, talent availability and market conditions to help clients make informed hiring decisions." },
    { title: "Recruiting Strategy", body: "We help clients determine the most effective approach to finding and attracting qualified candidates." },
  ] },
  { name: "Recruiting", services: [
    { title: "Candidate Sourcing", body: "We identify and engage qualified professionals, including those who may not be actively looking for new opportunities." },
    { title: "Candidate Screening & Evaluation", body: "We evaluate candidates' experience, qualifications, motivations and alignment with the requirements of the position." },
    { title: "Interview Support", body: "We help hiring teams develop interview questions, evaluation criteria and effective interview practices." },
  ] },
  { name: "Hiring", services: [
    { title: "Candidate Selection", body: "We help clients evaluate candidates, compare their qualifications and make informed hiring decisions." },
    { title: "Offer & Negotiation Support", body: "We help clients navigate compensation discussions, candidate expectations and offer negotiations." },
    { title: "Onboarding Support", body: "Where appropriate, we help clients establish expectations and support a successful transition for new hires." },
  ] },
];

export function RecruitingHiringSupport() {
  return (
    <section id="recruiting-hiring-support" className="py-16 border-y border-border bg-secondary/40 scroll-mt-24">
      <div className="container-editorial">
        <div className="max-w-3xl mb-12">
          <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">Across the hiring process</div>
          <h2 className="font-serif text-3xl lg:text-4xl">Recruiting &amp; Hiring Support</h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">The specific services provided depend on the scope and requirements of each client engagement.</p>
        </div>
        <div className="grid lg:grid-cols-3 gap-6">
          {phases.map((phase, i) => (
            <div key={phase.name}>
              <h3 className="font-serif text-2xl mb-6 flex items-baseline gap-4"><span className="font-sans text-xs text-accent">0{i + 1}</span>{phase.name}</h3>
              <div className="space-y-6">
                {phase.services.map(service => <article key={service.title} className="card-static p-6"><h4 className="font-serif text-xl mb-4">{service.title}</h4><p className="text-muted-foreground leading-relaxed">{service.body}</p></article>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}