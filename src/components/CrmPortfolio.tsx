import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ZoomIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { CrmConceptPreview } from "@/components/CrmConceptPreview";
import { crmConcepts, type CrmConceptKey } from "@/content/crmExamples";
import leadOriginal from "@/assets/crm-lead-discovery.png.asset.json";
import leadPreview from "@/assets/crm-lead-discovery-preview.webp.asset.json";
import overviewOriginal from "@/assets/crm-franchise-overview.png.asset.json";
import overviewPreview from "@/assets/crm-franchise-overview-preview.webp.asset.json";
import dailyLightOriginal from "@/assets/crm-daily-priorities-light.png.asset.json";
import dailyLightPreview from "@/assets/crm-daily-priorities-light-preview.webp.asset.json";
import dailyDarkOriginal from "@/assets/crm-daily-priorities-dark.png.asset.json";
import dailyDarkPreview from "@/assets/crm-daily-priorities-dark-preview.webp.asset.json";
import recruitingOriginal from "@/assets/crm-recruiting-overview.png.asset.json";
import recruitingPreview from "@/assets/crm-recruiting-overview-preview.webp.asset.json";

const images = [
  { title: "Recruiting dashboard overview", description: "Candidate and client totals, active searches, placement figures, and pipeline charts in a dark workspace.", original:recruitingOriginal.url, preview:recruitingPreview.url,width:1920,height:894 },
  { title: "Recruiting lead discovery", description: "Search fields and opportunity cards in a light workspace.", original: leadOriginal.url, preview: leadPreview.url, width:1920, height:896 },
  { title: "Franchise executive overview", description: "A dark overview with pipeline stages, lead sources, and activity summaries.", original: overviewOriginal.url, preview: overviewPreview.url, width:1920, height:790 },
  { title: "Daily priorities, light setting", description: "Follow-up priorities, waiting periods, and recent activity with fictional sample contacts.", original:dailyLightOriginal.url, preview:dailyLightPreview.url,width:1920,height:799 },
  { title: "Daily priorities, dark setting", description: "The daily workspace in a dark setting, with fictional sample contacts and notes.", original:dailyDarkOriginal.url, preview:dailyDarkPreview.url,width:1920,height:932 },
];

export function CrmPortfolio() {
  const [selected,setSelected]=useState<number|null>(null);
  const current=selected===null?null:images[selected];
  return <>
    <section id="crm-work" className="py-16 border-y border-border section-wash scroll-mt-24"><div className="container-editorial">
      <div className="grid lg:grid-cols-12 gap-8 mb-12"><div className="lg:col-span-5"><div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">Selected work</div><h2 className="font-serif text-3xl lg:text-4xl">Systems built around the work.</h2></div><p className="lg:col-span-6 lg:col-start-7 text-muted-foreground text-lg leading-relaxed">Examples from recruiting and franchise CRM work. These are actual interface screenshots; the daily-work views use fictional sample contacts.</p></div>
      <div className="grid md:grid-cols-2 gap-6">{images.map((image,i)=><article className="card-static overflow-hidden" key={image.title}><img src={image.preview} alt={image.title} width={image.width} height={image.height} className="w-full h-auto object-contain" loading="lazy" decoding="async"/><div className="p-6"><h3 className="font-serif text-xl mb-3">{image.title}</h3><p className="text-muted-foreground text-sm leading-relaxed">{image.description}</p><Button variant="link" className="mt-4 px-0" onClick={()=>setSelected(i)} aria-label={`Enlarge ${image.title}`}><ZoomIn/>View larger</Button></div></article>)}</div>
    </div></section>
    <section id="design-concepts" className="py-16 border-b border-border scroll-mt-24"><div className="container-editorial"><div className="max-w-3xl mb-12"><div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">Design directions</div><h2 className="font-serif text-3xl lg:text-4xl">Different businesses. Different workspaces.</h2><p className="mt-6 text-lg text-muted-foreground leading-relaxed">Three illustrative concepts show how layout, color, and daily priorities can change with the business. Each uses fictional data, not a live client system.</p></div><div className="grid lg:grid-cols-3 gap-6">{(Object.keys(crmConcepts) as CrmConceptKey[]).map(key=><Link key={key} to={`/crm-examples/${key}`} className="card-interactive overflow-hidden group"><CrmConceptPreview conceptKey={key}/><div className="p-6"><div className="text-xs text-muted-foreground mb-3">Illustrative concept</div><h3 className="font-serif text-xl mb-3">{crmConcepts[key].name}</h3><p className="text-muted-foreground text-sm leading-relaxed">{key==="franchise"?"A green, stage-based workspace organized around prospective owners and territories.":key==="advisory"?"A light, rose-accented account view centered on client commitments and engagements.":"A dark, cyan-accented commercial view for opportunities, account activity, and follow-ups."}</p><span className="inline-flex items-center gap-2 text-sm font-medium mt-6">Open sample<ArrowUpRight className="w-4 h-4"/></span></div></Link>)}</div></div></section>
    <Dialog open={selected!==null} onOpenChange={open=>{if(!open)setSelected(null);}}><DialogContent className="max-w-[min(96vw,1600px)] max-h-[92dvh] overflow-y-auto p-5"><DialogTitle className="pr-8">{current?.title}</DialogTitle><DialogDescription>{current?.description}</DialogDescription>{current&&<><img src={current.original} alt={current.title} className="w-full h-auto object-contain"/><div className="flex flex-wrap items-center justify-between gap-3"><Button variant="outline" disabled={selected===0} onClick={()=>setSelected(prev=>prev===null?0:Math.max(0,prev-1))}>Previous</Button><Button variant="link" asChild><a href={current.original} target="_blank" rel="noopener noreferrer">Original resolution<ArrowUpRight/></a></Button><Button variant="outline" disabled={selected===images.length-1} onClick={()=>setSelected(prev=>prev===null?0:Math.min(images.length-1,prev+1))}>Next</Button></div></>}</DialogContent></Dialog>
  </>;
}