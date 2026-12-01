import { Link } from "react-router-dom";
import { ServiceTemplate } from "@/sections/ServiceTemplate";
import { CrmPortfolio } from "@/components/CrmPortfolio";
import { crmUseCases } from "@/content/crmExamples";

export default function CustomCrmDesign() {
  return <ServiceTemplate
    seoTitle="Custom CRM Design | proHIRE resources"
    seoDescription="Custom CRM design, development, and hosting arrangements for businesses. Systems built around your contacts, sales processes, workflows, and reporting needs."
    eyebrow="Custom CRM Design"
    title="Custom CRM Design"
    lead="We design and develop customer relationship management systems around the way your business operates. The contacts, sales processes, workflows, and reporting reflect the work your team actually does."
    thesis="Businesses often manage customer relationships across spreadsheets, inboxes, and software that only partly fits. A custom CRM starts with the way the business runs, then brings the information and responsibilities into a system built around those requirements. We agree what the system needs to do before we design or develop it."
    pointOfView="The system should fit the business. The business should not have to reorganize itself around the software."
    pointOfViewPlain
    whoFor={[
      "Business owners whose current CRM no longer reflects how their company operates.",
      "Teams managing contacts, opportunities, and follow-ups across disconnected spreadsheets and inboxes.",
      "Recruiting, franchise, and service businesses with relationship processes that need a more specific fit.",
      "Leaders who want clearer account ownership, reporting, and visibility into the next action.",
    ]}
    capabilities={[
      { heading:"Customer relationships and accounts",body:"Contact records, customer information, account ownership, documents, and relationship history can sit together rather than across separate files and conversations." },
      { heading:"Sales processes and follow-ups",body:"Lead tracking, opportunity stages, tasks, appointment workflows, and activity records can reflect how your team develops and manages business." },
      { heading:"Dashboards and reporting",body:"We agree what the business needs to see, then design views and reports around those questions rather than a preset collection of software metrics." },
      { heading:"Workflows and team coordination",body:"Depending on the scope, the system may include industry-specific forms, internal collaboration, workflow automation, and user access arrangements. Connections to other systems are assessed individually." },
      { heading:"Less unnecessary complexity",body:"A focused system can consolidate information and reduce manual administrative work without adding functions the team does not need. Design decisions start with the business requirements." },
      { heading:"Room to evolve",body:"The system can be enhanced as requirements change. Recurring software expenses may be lower in some cases, but the comparison depends on the existing software costs, hosting, maintenance, and support needs. We do not guarantee savings." },
    ]}
    additionalContent={<><CrmPortfolio/><section className="py-16 border-b border-border"><div className="container-editorial"><div className="max-w-3xl mb-12"><div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">Where this fits</div><h2 className="font-serif text-3xl lg:text-4xl">CRM systems for different kinds of work.</h2><p className="mt-6 text-lg text-muted-foreground leading-relaxed">These uses build on the same practical foundations: contacts, stages, tasks, account records, and reporting. The specific features and business requirements are agreed for each engagement.</p></div><div className="grid md:grid-cols-2 gap-6">{crmUseCases.map(item=><article key={item.title} className="card-static p-8"><h3 className="font-serif text-xl mb-4">{item.title}</h3><p className="text-muted-foreground leading-relaxed">{item.body}</p></article>)}</div></div></section></>}
    disciplinesEyebrow="How we deliver"
    disciplinesHeading="Design, development, and a clear path to use."
    disciplines={[
      {heading:"Understand the business",body:"We review the existing processes, the people using the system, the information they need, and the problems the current approach creates."},
      {heading:"Agree the necessary features",body:"We identify the workflows and views that matter, establish the priorities, and put the scope in writing. Potential features are examples, not a standard package."},
      {heading:"Design and develop",body:"We design the interface around the agreed work, develop and configure the system, and review it with the people who will use it."},
      {heading:"Arrange hosting and deployment",body:"We establish the hosting and deployment arrangements, test the agreed workflows, and clarify responsibilities for operating the finished system."},
      {heading:"Support and enhance",body:"Maintenance, support, and future changes are available based on the engagement. Their scope and fees are agreed separately; they are not automatically included."},
    ]}
    engagements={[
      {name:"Requirements and design",detail:"A defined review of the business processes and requirements, followed by an agreed system design and development scope."},
      {name:"Custom CRM development",detail:"Design, development, configuration, and deployment of a system against a written scope and agreed review points."},
      {name:"Hosting and ongoing support",detail:"Hosting arrangements, maintenance, support, and enhancements where agreed. Responsibilities and fees are established before the work begins."},
    ]}
    engagementsNote="Every engagement has an agreed scope, schedule, and clear responsibilities. Design, development, hosting, maintenance, and enhancements are discussed based on the work; none implies unlimited ongoing services."
    wontDo={["We do not promise savings before reviewing the full cost of the system and the software it would replace.","We do not assume every integration, security requirement, or compliance obligation can be met without evaluating it.","We do not add unnecessary features simply because other CRM products include them."]}
    faq={[
      {q:"How is a custom CRM different from a standard CRM?",a:"A standard CRM offers a predetermined product that your team configures and works within. A custom CRM is designed around the agreed requirements of your business. Whether that is the better choice depends on the workflows, costs, and ongoing support needs."},
      {q:"Can a custom CRM reduce software expenses?",a:"Potentially, but not in every case. We compare the existing software costs with development, hosting, maintenance, and support requirements before making that judgment. We do not guarantee savings."},
      {q:"Are hosting and maintenance included?",a:"They are available where agreed, not automatically included. The scope, responsibilities, and fees for hosting, maintenance, and future enhancements are established in the engagement."},
      {q:"Can the system connect to our existing tools?",a:"We assess each proposed connection during discovery. Availability, permissions, costs, and the requirements of the other system determine whether and how it can be included."},
      {q:"Is this the same service as Digital Positioning & Web Design?",a:"No. Digital Positioning & Web Design addresses the public-facing website and the message it carries. Custom CRM Design addresses customer relationships and internal workflows. They can support the same business while remaining separate engagements."},
    ]}
    ctaTitle="Tell us how your business manages its relationships."
    ctaBody="Send a short summary of the work, the current system, and where it gets in the way. We will respond with a candid view of whether a custom CRM is the right fit."
  />;
}