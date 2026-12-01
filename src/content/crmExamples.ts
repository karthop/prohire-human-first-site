export type CrmConceptKey = "franchise" | "advisory" | "b2b-sales";
export interface CrmRecord { id: string; account: string; contact: string; stage: string; value: number; next: string }
export const crmConcepts = {
  franchise: {
    name: "Franchise Development", palette: "jade", title: "Candidate pipeline", subtitle: "Territories, conversations, and the next decision.",
    stages: ["New inquiry", "Qualified", "Discovery", "Agreement"],
    metricLabels: ["Active candidates", "Pipeline value", "Open follow-ups"],
    records: [
      { id: "f1", account: "North territory", contact: "Sample candidate A", stage: "Qualified", value: 45000, next: "Confirm territory preferences" },
      { id: "f2", account: "Central territory", contact: "Sample candidate B", stage: "Discovery", value: 38000, next: "Schedule discovery conversation" },
      { id: "f3", account: "East territory", contact: "Sample candidate C", stage: "New inquiry", value: 42000, next: "Complete initial qualification" },
      { id: "f4", account: "West territory", contact: "Sample candidate D", stage: "Agreement", value: 50000, next: "Review outstanding documents" },
      { id: "f5", account: "South territory", contact: "Sample candidate E", stage: "Qualified", value: 36000, next: "Discuss ownership objectives" },
    ],
  },
  advisory: {
    name: "Consulting & Advisory", palette: "rose", title: "Client relationships", subtitle: "A clear view of each account and its next commitment.",
    stages: ["Introduction", "Scoping", "Proposal", "Active engagement"],
    metricLabels: ["Client accounts", "Engagement value", "Open commitments"],
    records: [
      { id: "a1", account: "Sample Account 01", contact: "Sample sponsor A", stage: "Active engagement", value: 24000, next: "Share the weekly engagement summary" },
      { id: "a2", account: "Sample Account 02", contact: "Sample sponsor B", stage: "Scoping", value: 18000, next: "Confirm project responsibilities" },
      { id: "a3", account: "Sample Account 03", contact: "Sample sponsor C", stage: "Proposal", value: 32000, next: "Review the written scope" },
      { id: "a4", account: "Sample Account 04", contact: "Sample sponsor D", stage: "Introduction", value: 12000, next: "Hold the first client conversation" },
    ],
  },
  "b2b-sales": {
    name: "B2B Sales & Account Management", palette: "cobalt", title: "Commercial overview", subtitle: "Opportunities, account activity, and follow-up ownership.",
    stages: ["New lead", "Qualified", "Proposal", "Negotiation"],
    metricLabels: ["Open opportunities", "Pipeline value", "Open follow-ups"],
    records: [
      { id: "b1", account: "Sample Buyer 01", contact: "Sample buyer A", stage: "Negotiation", value: 84000, next: "Confirm purchasing timeline" },
      { id: "b2", account: "Sample Buyer 02", contact: "Sample buyer B", stage: "Proposal", value: 56000, next: "Review the commercial proposal" },
      { id: "b3", account: "Sample Buyer 03", contact: "Sample buyer C", stage: "Qualified", value: 42000, next: "Agree requirements with the team" },
      { id: "b4", account: "Sample Buyer 04", contact: "Sample buyer D", stage: "New lead", value: 28000, next: "Arrange an introductory call" },
      { id: "b5", account: "Sample Buyer 05", contact: "Sample buyer E", stage: "Proposal", value: 62000, next: "Confirm the decision makers" },
    ],
  },
} satisfies Record<CrmConceptKey, { name: string; palette: string; title: string; subtitle: string; stages: string[]; metricLabels: string[]; records: CrmRecord[] }>;

export const crmUseCases = [
  { title: "Staffing & Recruiting", body: "Candidate records, client contacts, open searches, submissions, and placement follow-ups." },
  { title: "Franchise Development", body: "Prospective owners, territory interests, qualification stages, discovery conversations, and follow-ups." },
  { title: "Consulting & Advisory", body: "Client relationships, engagement scopes, proposals, project commitments, and renewal conversations." },
  { title: "B2B Sales & Distribution", body: "Business buyers, account ownership, opportunities, quote follow-ups, and repeat-order relationships." },
  { title: "Commercial Real Estate Brokerage", body: "Buyer and tenant requirements, property interests, deal stages, and viewing follow-ups." },
  { title: "Home & Field Services", body: "Customer inquiries, estimates, appointment requests, service histories, and repeat-business follow-ups." },
  { title: "Training & Education Providers", body: "Prospective learners, course interests, enrollment conversations, and employer training accounts." },
  { title: "Membership Organizations", body: "Member relationships, applications, renewals, sponsor contacts, and engagement activity." },
];

export function filterCrmRecords(records: CrmRecord[], query: string, stage: string) {
  const term = query.trim().toLowerCase();
  return records.filter(record => (stage === "all" || record.stage === stage) && `${record.account} ${record.contact} ${record.next}`.toLowerCase().includes(term));
}

export function crmTotals(records: CrmRecord[], completed: string[]) {
  return { accounts: records.length, value: records.reduce((total, record) => total + record.value, 0), followUps: records.filter(record => !completed.includes(record.id)).length };
}