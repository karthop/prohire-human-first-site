import { crmConcepts, type CrmConceptKey } from "@/content/crmExamples";
import { LayoutDashboard, Circle, ArrowUpRight } from "lucide-react";

export function CrmConceptPreview({ conceptKey }: { conceptKey: CrmConceptKey }) {
  const concept = crmConcepts[conceptKey];
  return <div className="crm-concept crm-preview p-4" data-palette={concept.palette} aria-hidden="true">
    <div className="flex gap-3 h-full">
      <div className="crm-surface w-12 shrink-0 rounded p-3 space-y-5"><LayoutDashboard className="w-4 h-4 crm-accent"/><Circle className="w-3 h-3 crm-muted"/><Circle className="w-3 h-3 crm-muted"/></div>
      <div className="flex-1 min-w-0"><div className="flex justify-between mb-3"><span className="font-medium text-xs">{concept.title}</span><ArrowUpRight className="w-3 h-3 crm-accent"/></div>
        {conceptKey === "franchise" ? <div className="grid grid-cols-3 gap-2 min-w-0">{concept.stages.slice(0,3).map((stage,i)=><div key={stage} className="crm-tint p-2 rounded min-w-0"><div className="text-[9px] font-medium mb-3">{stage}</div><div className="crm-surface p-2 rounded text-[9px] break-words">Sample candidate {i+1}<div className="mt-2 crm-muted">Next conversation</div></div></div>)}</div> : conceptKey === "advisory" ? <div className="crm-surface rounded px-3">{concept.records.slice(0,3).map(record=><div key={record.id} className="flex justify-between gap-2 py-3 text-[10px] border-b border-current/10"><span>{record.account}</span><span className="crm-accent">{record.stage}</span></div>)}</div> : <><div className="grid grid-cols-3 gap-2 mb-3">{["05","$272k","05"].map((v,i)=><div className="crm-surface p-2 rounded" key={i}><span className="text-[9px] crm-muted">{concept.metricLabels[i]}</span><div className="text-lg font-semibold mt-1">{v}</div></div>)}</div><div className="crm-surface p-3 rounded space-y-2">{[1,2,3].map(i=><div className="crm-progress" key={i}><span className={`crm-progress-${i}`}/></div>)}</div></>}
      </div>
    </div>
  </div>;
}