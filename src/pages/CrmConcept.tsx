import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, LayoutDashboard, ListTodo, Users, Plus, RotateCcw, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Seo } from "@/components/Seo";
import { crmConcepts, filterCrmRecords, crmTotals, type CrmConceptKey, type CrmRecord } from "@/content/crmExamples";

const money = (value: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);

function Workspace({ conceptKey }: { conceptKey: CrmConceptKey }) {
  const concept = crmConcepts[conceptKey];
  const [records, setRecords] = useState<CrmRecord[]>(concept.records.map(record => ({ ...record })));
  const [query, setQuery] = useState("");
  const [stage, setStage] = useState("all");
  const [view, setView] = useState("overview");
  const [completed, setCompleted] = useState<string[]>([]);
  const [selected, setSelected] = useState<CrmRecord | null>(null);
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState({ account: "", contact: "", next: "", value: "" });
  const filtered = filterCrmRecords(records, query, stage);
  const totals = crmTotals(records, completed);
  const reset = () => { setRecords(concept.records.map(record=>({...record})));setCompleted([]);setQuery("");setStage("all"); };
  const openRecord = (record: CrmRecord) => setSelected(record);
  const recordButton = (record: CrmRecord) => <Button variant="ghost" size="icon" aria-label={`Open ${record.account}`} onClick={()=>openRecord(record)}><ArrowUpRight/></Button>;
  return <div className="pt-20 min-h-screen bg-background">
    <Seo title={`${concept.name} CRM Concept | proHIRE resources`} description="An illustrative CRM design with fictional sample records. Not a live client system." noindex />
    <div className="container-editorial py-6 flex flex-wrap justify-between gap-4 items-center"><Link to="/services/custom-crm-design#design-concepts" className="inline-flex items-center gap-2 text-sm"><ArrowLeft className="w-4 h-4"/>Custom CRM Design</Link><span className="text-xs text-muted-foreground">Illustrative concept · Fictional data · Changes last only while this page is open</span></div>
    <div className="crm-concept min-h-[740px] border-y border-border" data-palette={concept.palette}>
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="p-6 min-w-0 lg:min-h-[740px] crm-surface border-t-0 border-b-0">
          <div className="flex items-center gap-3 mb-8"><LayoutDashboard className="w-6 h-6 crm-accent"/><span className="font-medium text-sm">{concept.name}</span></div>
          <div className="flex lg:flex-col gap-2 overflow-x-auto">{[{id:"overview",name:conceptKey==="franchise"?"Pipeline":"Overview",icon:LayoutDashboard},{id:"accounts",name:conceptKey==="franchise"?"Candidates":"Accounts",icon:Users},{id:"tasks",name:"Follow-ups",icon:ListTodo}].map(item=><Button key={item.id} variant="ghost" className="crm-nav justify-start" aria-pressed={view===item.id} onClick={()=>setView(item.id)}><item.icon/>{item.name}</Button>)}</div>
          <div className="mt-8 lg:mt-24 text-xs crm-muted leading-relaxed">Sample workspace<div className="mt-4"><Button variant="ghost" size="sm" onClick={reset}><RotateCcw/>Reset sample</Button></div></div>
        </aside>
        <main className="p-5 sm:p-8 lg:p-10 min-w-0">
          <header className="flex flex-wrap justify-between gap-6 items-start mb-8"><div><div className="text-xs uppercase tracking-normal crm-accent mb-3">{concept.name}</div><h1 className="text-3xl font-semibold leading-tight">{view==="tasks"?"Follow-ups":view==="accounts"?"Relationship directory":concept.title}</h1><p className="mt-3 text-sm crm-muted">{concept.subtitle}</p></div><Button className="crm-command" onClick={()=>setAdding(true)}><Plus/>Add record</Button></header>
          <div className="grid sm:grid-cols-3 gap-4 mb-8">{[totals.accounts,money(totals.value),totals.followUps].map((value,i)=><div key={i} className="card-static crm-surface rounded-md p-5"><div className="text-xs crm-muted mb-4">{concept.metricLabels[i]}</div><div className="text-3xl font-semibold tabular-nums">{value}</div></div>)}</div>
          <div className="flex flex-wrap items-center gap-3 mb-6"><div className="relative flex-1 min-w-[180px] max-w-sm"><Search className="absolute top-3 left-3 w-4 h-4 crm-muted"/><Input aria-label="Search sample records" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search accounts or contacts" className="pl-10"/></div><Select value={stage} onValueChange={setStage}><SelectTrigger className="w-48 crm-surface"><SelectValue/></SelectTrigger><SelectContent><SelectItem value="all">All stages</SelectItem>{concept.stages.map(s=><SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent></Select><span className="text-xs crm-muted">{filtered.length} records</span></div>
          {filtered.length===0?<div className="crm-surface p-10 text-center rounded-md"><p>No records match this search.</p><Button variant="ghost" className="mt-4" onClick={()=>{setQuery("");setStage("all");}}>Clear filters</Button></div>:view==="tasks"?<div className="crm-surface rounded-md divide-y divide-current/10">{filtered.map(record=><div className="flex items-center gap-4 p-5" key={record.id}><input type="checkbox" className="w-4 h-4" aria-label={`Complete follow-up for ${record.account}`} checked={completed.includes(record.id)} onChange={e=>setCompleted(prev=>e.target.checked?[...prev,record.id]:prev.filter(id=>id!==record.id))}/><div className="flex-1 min-w-0"><p className={completed.includes(record.id)?"line-through crm-muted":""}>{record.next}</p><p className="text-xs crm-muted mt-1">{record.account}</p></div>{recordButton(record)}</div>)}</div>:view==="overview"&&conceptKey==="franchise"?<div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">{concept.stages.map(s=><section key={s} className="crm-tint rounded-md p-3"><h2 className="text-sm font-semibold p-2 mb-3 flex justify-between">{s}<span className="crm-muted">{filtered.filter(r=>r.stage===s).length}</span></h2><div className="space-y-3">{filtered.filter(r=>r.stage===s).map(record=><article key={record.id} className="card-static crm-surface rounded-md p-4"><div className="flex justify-between gap-2 items-start"><h3 className="text-sm font-semibold">{record.account}</h3>{recordButton(record)}</div><p className="text-xs crm-muted mt-2">{record.contact}</p><p className="text-sm crm-accent mt-5">{money(record.value)}</p><p className="text-xs mt-4 crm-muted leading-relaxed">{record.next}</p></article>)}</div></section>)}</div>:<>
            {view==="overview"&&conceptKey==="b2b-sales"&&<section className="crm-surface rounded-md p-6 mb-6"><h2 className="font-semibold mb-6">Opportunity distribution</h2><div className="grid sm:grid-cols-2 gap-6">{concept.stages.map(s=><div key={s}><div className="flex justify-between text-xs mb-2"><span>{s}</span><span>{filtered.filter(r=>r.stage===s).length} opportunities</span></div><progress className="w-full h-2" value={filtered.filter(r=>r.stage===s).length} max={Math.max(filtered.length,1)} aria-label={`${s} opportunities`}/></div>)}</div></section>}
            <div className="crm-surface rounded-md overflow-x-auto"><table className="w-full text-left text-sm min-w-[600px]"><thead className="crm-tint text-xs crm-muted"><tr>{["Account / Contact","Stage","Value","Next commitment", ""].map((h,i)=><th key={i} className="p-4 font-medium">{h}</th>)}</tr></thead><tbody>{filtered.map(record=><tr key={record.id} className="border-b border-current/10"><td className="p-4"><div className="font-medium">{record.account}</div><div className="text-xs crm-muted mt-1">{record.contact}</div></td><td className="p-4 crm-accent">{record.stage}</td><td className="p-4 tabular-nums">{money(record.value)}</td><td className="p-4 crm-muted max-w-[240px]">{record.next}</td><td className="p-4">{recordButton(record)}</td></tr>)}</tbody></table></div>
          </>}
        </main>
      </div>
    </div>
    <Dialog open={!!selected} onOpenChange={open=>{if(!open)setSelected(null);}}><DialogContent><DialogTitle>{selected?.account}</DialogTitle><DialogDescription>Fictional sample record. Edits apply to this open sample only.</DialogDescription>{selected&&<><p className="text-sm text-muted-foreground">{selected.contact} · {money(selected.value)}</p><Label>Stage</Label><Select value={selected.stage} onValueChange={s=>{setRecords(prev=>prev.map(r=>r.id===selected.id?{...r,stage:s}:r));setSelected({...selected,stage:s});}}><SelectTrigger><SelectValue/></SelectTrigger><SelectContent>{concept.stages.map(s=><SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent></Select><Label htmlFor="next-action">Next commitment</Label><Input id="next-action" value={selected.next} onChange={e=>{setSelected({...selected,next:e.target.value});setRecords(prev=>prev.map(r=>r.id===selected.id?{...r,next:e.target.value}:r));}}/><Button onClick={()=>setSelected(null)}>Done</Button></>}</DialogContent></Dialog>
    <Dialog open={adding} onOpenChange={setAdding}><DialogContent><DialogTitle>Add a sample record</DialogTitle><DialogDescription>This does not create a record in a client system.</DialogDescription><form className="space-y-4" onSubmit={e=>{e.preventDefault();setRecords(prev=>[...prev,{...draft,id:crypto.randomUUID(),stage:concept.stages[0],value:Number(draft.value)}]);setAdding(false);setDraft({account:"",contact:"",next:"",value:""});}}>{[{key:"account",label:"Account or territory"},{key:"contact",label:"Contact"},{key:"next",label:"Next commitment"},{key:"value",label:"Value ($)"}].map(field=><div key={field.key} className="space-y-2"><Label htmlFor={`draft-${field.key}`}>{field.label}</Label><Input id={`draft-${field.key}`} required type={field.key==="value"?"number":"text"} min={field.key==="value"?0:undefined} value={draft[field.key as keyof typeof draft]} onChange={e=>setDraft({...draft,[field.key]:e.target.value})}/></div>)}<Button type="submit"><Plus/>Add sample record</Button></form></DialogContent></Dialog>
  </div>;
}

export default function CrmConcept() {
  const { example }=useParams();
  if (example!=="franchise" && example!=="advisory" && example!=="b2b-sales") return <div className="container-editorial pt-32 pb-16"><h1 className="font-serif text-3xl">CRM concept not found.</h1><Link to="/services/custom-crm-design" className="underline mt-6 inline-block">Custom CRM Design</Link></div>;
  return <Workspace key={example} conceptKey={example}/>;
}