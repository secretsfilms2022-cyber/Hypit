import React, { useMemo, useState } from 'react';
import { Search, Sparkles, ArrowRight, Globe2, GraduationCap, BriefcaseBusiness, Plane, ShieldCheck, ChevronRight, X, Play, Clock3, Volume2, Maximize2, ExternalLink } from 'lucide-react';

export default function AdvancedExperience({ destinations=[], countryExperience={}, visaOptions={}, onOpenCountry, onContact }) {
  const [query,setQuery]=useState('');
  const [searchOpen,setSearchOpen]=useState(false);
  const [step,setStep]=useState(0);
  const [goal,setGoal]=useState('Study');
  const [field,setField]=useState('Computer Science');
  const [budget,setBudget]=useState('₹10–20L');
  const [selected,setSelected]=useState(['uk','canada','australia']);
  const [visaFilter,setVisaFilter]=useState('All');
  const [lab,setLab]=useState('Universities');
  const [budgetMode,setBudgetMode]=useState('Mid-range');
  const [days,setDays]=useState(7);
  const [videoFilter,setVideoFilter]=useState('ALL');
  const [activeVideo,setActiveVideo]=useState(null);

  const data=useMemo(()=>destinations.map(d=>({...d,experience:countryExperience[d.id],visas:visaOptions[d.id]?.visas||[]})),[destinations,countryExperience,visaOptions]);
  const results=useMemo(()=>{const q=query.trim().toLowerCase();return (q?data.filter(d=>[d.name,d.shortLabel,d.experience?.capital].filter(Boolean).join(' ').toLowerCase().includes(q)):data).slice(0,10)},[query,data]);
  const recommendations=useMemo(()=>data.map(d=>{let s=72;if(goal==='Study'&&['uk','canada','australia','germany','ireland','new-zealand'].includes(d.id))s+=12;if(goal==='Work'&&['uk','australia','germany','ireland'].includes(d.id))s+=10;if(goal==='Visit'&&['uk','australia','uae','france','italy'].includes(d.id))s+=9;if(field==='Computer Science'&&['uk','canada','germany','usa'].includes(d.id))s+=6;if(budget==='Under ₹10L'&&['germany','italy','france'].includes(d.id))s+=5;return {...d,score:Math.min(s,98)}}).sort((a,b)=>b.score-a.score).slice(0,3),[data,goal,field,budget]);
  const compare=selected.map(id=>data.find(d=>d.id===id)).filter(Boolean);
  const toggle=id=>setSelected(p=>p.includes(id)?(p.length>2?p.filter(x=>x!==id):p):(p.length<4?[...p,id]:p));
  React.useEffect(()=>{const h=e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();setSearchOpen(true)}};window.addEventListener('keydown',h);return()=>window.removeEventListener('keydown',h)},[]);

  return <div className="space-y-20">
    <section className="relative overflow-hidden rounded-[36px] border border-white/10 bg-[#07142B] p-7 sm:p-12 shadow-[0_30px_100px_rgba(0,0,0,.28)]">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_80%_20%,rgba(53,199,255,.14),transparent_30%),radial-gradient(circle_at_15%_80%,rgba(41,217,138,.13),transparent_32%)]"/>
      <div className="relative grid lg:grid-cols-[1.1fr_.9fr] gap-10 items-center">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full border border-[#29D98A]/20 bg-[#29D98A]/[.06] text-[#29D98A] text-[10px] uppercase tracking-[.22em] font-bold"><Sparkles className="w-3.5 h-3.5"/>Northway Global Command Center</div>
          <h2 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight">Explore the world.<br/><span className="font-serif italic text-[#29D98A]">Plan your next chapter.</span></h2>
          <p className="mt-5 max-w-2xl text-white/65 leading-7">Search destinations, compare countries and explore visa information from one premium experience.</p>
          <button onClick={()=>setSearchOpen(true)} className="mt-7 w-full flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[.05] px-4 py-4 text-left hover:bg-white/[.08] transition"><Search className="w-5 h-5 text-[#29D98A]"/><span className="text-sm text-white/45">Where do you want your journey to take you?</span><kbd className="ml-auto hidden sm:block rounded-lg border border-white/10 px-2 py-1 text-[10px] text-white/35">CTRL K</kbd></button>
        </div>
        <div className="relative min-h-[300px] rounded-[30px] border border-white/10 bg-[#050B1D]/70 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(53,199,255,.14),transparent_42%)]"/>
          {['uk','canada','australia','germany'].map((id,i)=>{const d=data.find(x=>x.id===id);if(!d)return null;const pos=[['18%','65%'],['70%','28%'],['72%','72%'],['54%','43%']][i];return <button key={id} style={{left:pos[0],top:pos[1]}} onClick={()=>onOpenCountry?.(id)} className="absolute -translate-x-1/2 -translate-y-1/2 group"><span className="block w-3 h-3 rounded-full bg-[#29D98A] shadow-[0_0_0_8px_rgba(41,217,138,.08),0_0_24px_rgba(41,217,138,.7)] group-hover:scale-150 transition-transform"/><span className="mt-2 block text-[9px] uppercase tracking-[.18em] text-white/55 whitespace-nowrap">{d.shortLabel||d.name}</span></button>})}
          <div className="absolute left-[18%] top-[65%] w-[55%] h-px rotate-[-25deg] origin-left bg-gradient-to-r from-[#29D98A] to-transparent opacity-60"/>
          <div className="absolute left-[18%] top-[65%] w-[60%] h-px rotate-[10deg] origin-left bg-gradient-to-r from-[#35C7FF] to-transparent opacity-40"/>
        </div>
      </div>
    </section>

    <section>
      <div className="flex flex-wrap items-end justify-between gap-5 mb-8"><div><p className="text-[10px] tracking-[.28em] uppercase text-[#29D98A] font-bold">Personalized discovery</p><h2 className="mt-2 text-3xl sm:text-4xl font-semibold">Find Your Northway Path</h2></div><span className="text-xs text-white/35">Preliminary guidance — not a visa/admission decision</span></div>
      <div className="grid lg:grid-cols-[.75fr_1.25fr] gap-6">
        <div className="rounded-[30px] border border-white/10 bg-white/[.035] p-6">
          <div className="flex gap-2 mb-7">{['Goal','Field','Budget'].map((x,i)=><React.Fragment key={x}><span className={i<=step?'w-8 h-8 rounded-full bg-[#29D98A] text-[#04111f] flex items-center justify-center text-xs font-bold':'w-8 h-8 rounded-full border border-white/10 text-white/35 flex items-center justify-center text-xs'}>{i+1}</span>{i<2&&<span className="h-px flex-1 bg-white/10 mt-4"/>}</React.Fragment>)}</div>
          {step===0&&<Choice title="What are you planning?" value={goal} options={['Study','Work','Visit','Migrate','Unsure']} onChange={setGoal}/>}
          {step===1&&<Choice title="Preferred field?" value={field} options={['Computer Science','Engineering','Business','Healthcare','Management','Arts']} onChange={setField}/>}
          {step===2&&<Choice title="Indicative budget?" value={budget} options={['Under ₹10L','₹10–20L','₹20–30L','₹30L+']} onChange={setBudget}/>}
          <div className="flex gap-3 mt-8">{step>0&&<button onClick={()=>setStep(x=>x-1)} className="px-4 py-3 rounded-xl border border-white/10 text-sm">Back</button>}{step<2?<button onClick={()=>setStep(x=>x+1)} className="ml-auto px-5 py-3 rounded-xl bg-gradient-to-r from-[#16A765] to-[#29D98A] text-[#04111f] text-sm font-bold">Continue <ArrowRight className="inline w-4 h-4 ml-1"/></button>:<button onClick={()=>setStep(0)} className="ml-auto px-5 py-3 rounded-xl border border-[#29D98A]/30 text-[#29D98A] text-sm font-semibold">Refine</button>}</div>
        </div>
        <div className="grid sm:grid-cols-3 gap-4">{recommendations.map((d,i)=><article key={d.id} className="group relative overflow-hidden min-h-[360px] rounded-[30px] border border-white/10 bg-[#08142A]"><img src={d.experience?.gallery?.[i]||d.experience?.gallery?.[0]} alt={d.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover opacity-55 group-hover:scale-105 transition-transform duration-700"/><div className="absolute inset-0 bg-gradient-to-t from-[#030914] via-[#030914]/50 to-transparent"/><div className="absolute inset-x-5 bottom-5"><div className="text-3xl">{d.experience?.flag||d.flag||'🌍'}</div><h3 className="mt-2 text-xl font-semibold">{d.name}</h3><p className="text-xs text-white/55">{d.experience?.capital} • {d.experience?.continent}</p><div className="mt-4 flex items-center justify-between"><span className="text-[10px] uppercase tracking-[.16em] text-[#29D98A]">{d.score}% preliminary fit</span><button onClick={()=>onOpenCountry?.(d.id)} className="inline-flex items-center gap-1 text-xs font-semibold">Explore <ArrowRight className="w-3.5 h-3.5"/></button></div></div></article>)}</div>
      </div>
    </section>

    <section>
      <div className="flex items-end justify-between gap-5 mb-8"><div><p className="text-[10px] tracking-[.28em] uppercase text-[#29D98A] font-bold">Compare destinations</p><h2 className="mt-2 text-3xl sm:text-4xl font-semibold">Choose your world</h2></div><span className="text-xs text-white/35">Select 2–4 countries</span></div>
      <div className="flex flex-wrap gap-2 mb-5">{data.slice(0,12).map(d=><button key={d.id} onClick={()=>toggle(d.id)} className={selected.includes(d.id)?'px-3 py-2 rounded-full bg-[#29D98A]/15 border border-[#29D98A]/30 text-[#29D98A] text-xs':'px-3 py-2 rounded-full border border-white/10 text-white/45 text-xs hover:text-white'}>{d.experience?.flag||d.flag||'🌍'} {d.shortLabel||d.name}</button>)}</div>
      <div className="grid md:grid-cols-3 xl:grid-cols-4 gap-4">{compare.map(d=><article key={d.id} className="rounded-[28px] border border-white/10 bg-white/[.035] p-5 hover:-translate-y-1 transition-transform"><div className="text-3xl">{d.experience?.flag||'🌍'}</div><h3 className="mt-3 font-semibold">{d.name}</h3><p className="text-xs text-white/40 mt-1">{d.experience?.capital} • {d.experience?.currency}</p><div className="mt-5 space-y-3 text-xs"><Row icon={<GraduationCap/>} label="Study" value="Pathways"/><Row icon={<BriefcaseBusiness/>} label="Career" value="Explore"/><Row icon={<Plane/>} label="Tourism" value={(d.experience?.gallery?.length||0)+' highlights'}/><Row icon={<ShieldCheck/>} label="Visa" value={d.visas.length+' routes'}/></div><button onClick={()=>onOpenCountry?.(d.id)} className="mt-5 w-full rounded-xl border border-white/10 py-2.5 text-xs font-semibold hover:border-[#29D98A]/30">Open country <ArrowRight className="inline w-3.5 h-3.5 ml-1"/></button></article>)}</div>
    </section>

    <section className="relative overflow-hidden rounded-[34px] border border-white/10 bg-[#050B1D] p-6 sm:p-10">
      <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-[#35C7FF]/10 blur-3xl pointer-events-none"/>
      <div className="relative">
        <div className="flex flex-wrap items-end justify-between gap-5 mb-8">
          <div><p className="text-[10px] tracking-[.28em] uppercase text-[#29D98A] font-bold">Northway Journey Studio</p><h2 className="mt-2 text-3xl sm:text-4xl font-semibold">Go deeper than a destination.</h2><p className="mt-3 max-w-2xl text-sm leading-6 text-white/50">Switch lenses to discover study, career, visa and tourism opportunities for the countries you are considering.</p></div>
          <div className="hidden sm:flex items-center gap-2 text-[10px] uppercase tracking-[.18em] text-white/30"><span className="w-2 h-2 rounded-full bg-[#29D98A] animate-pulse"/>Live interactive preview</div>
        </div>
        <JourneyStudio data={compare} onOpenCountry={onOpenCountry} onContact={onContact}/>
      </div>
    </section>

    <section className="relative overflow-hidden rounded-[38px] border border-white/10 bg-[#040A18] p-6 sm:p-10 shadow-[0_30px_100px_rgba(0,0,0,.25)]">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_15%_10%,rgba(53,199,255,.09),transparent_28%),radial-gradient(circle_at_85%_90%,rgba(41,217,138,.09),transparent_30%)]"/>
      <div className="relative">
        <div className="flex flex-wrap items-end justify-between gap-5 mb-8">
          <div><p className="text-[10px] tracking-[.3em] uppercase text-[#29D98A] font-bold">Northway Global Journey Lab</p><h2 className="mt-2 text-3xl sm:text-5xl font-semibold tracking-tight">Everything you need to choose with confidence.</h2><p className="mt-3 max-w-3xl text-sm leading-7 text-white/50">Research destinations, discover academic directions, model indicative budgets, build a trip and compare your shortlist — in one interactive workspace.</p></div>
          <div className="hidden md:flex items-center gap-2 rounded-full border border-white/10 bg-white/[.03] px-3 py-2 text-[10px] uppercase tracking-[.16em] text-white/35"><Sparkles className="w-3.5 h-3.5 text-[#D8B56A]"/> Premium discovery suite</div>
        </div>
        <div className="flex flex-wrap gap-2 mb-7">
          {['Universities','Budget Planner','Itinerary','Compare','Guide'].map(x=><button key={x} onClick={()=>setLab(x)} className={lab===x?'px-4 py-2.5 rounded-full bg-white text-[#06101F] text-xs font-bold shadow-lg':'px-4 py-2.5 rounded-full border border-white/10 text-white/45 text-xs hover:text-white hover:border-white/20 transition'}>{x}</button>)}
        </div>
        {lab==='Universities'&&<UniversityExplorer data={data} onOpenCountry={onOpenCountry}/>}
        {lab==='Budget Planner'&&<BudgetPlanner data={data} mode={budgetMode} setMode={setBudgetMode}/>}
        {lab==='Itinerary'&&<ItineraryBuilder data={data} days={days} setDays={setDays}/>}
        {lab==='Compare'&&<ComparisonMatrix data={data}/>}
        {lab==='Guide'&&<NorthwayGuide data={data} onContact={onContact} onOpenCountry={onOpenCountry}/>}
      </div>
    </section>

    <section className="relative overflow-hidden rounded-[38px] border border-white/10 bg-[#030916] p-6 sm:p-10 shadow-[0_35px_120px_rgba(0,0,0,.3)]">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_12%_10%,rgba(53,199,255,.12),transparent_30%),radial-gradient(circle_at_88%_80%,rgba(41,217,138,.11),transparent_30%)]"/>
      <div className="relative">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-[10px] tracking-[.3em] uppercase text-[#29D98A] font-bold">Northway Stories</p>
            <h2 className="mt-2 text-3xl sm:text-5xl font-semibold tracking-tight">See the world. Understand the journey.</h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-white/50">A cinematic video layer for destination discovery, study-abroad research and travel inspiration.</p>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[.03] px-3 py-2 text-[10px] uppercase tracking-[.16em] text-white/35"><span className="w-2 h-2 rounded-full bg-[#29D98A] animate-pulse"/>Cinematic library</div>
        </div>
        <VideoShowcase data={VIDEO_LIBRARY} filter={videoFilter} setFilter={setVideoFilter} onPlay={setActiveVideo}/>
      </div>
    </section>

    <section className="rounded-[34px] border border-white/10 bg-gradient-to-br from-[#0A1633] to-[#07101F] p-6 sm:p-10">
      <div className="flex flex-wrap items-end justify-between gap-5 mb-7"><div><p className="text-[10px] tracking-[.28em] uppercase text-[#29D98A] font-bold">Immigration intelligence</p><h2 className="mt-2 text-3xl sm:text-4xl font-semibold">Visa options, without the guesswork.</h2></div><ShieldCheck className="w-8 h-8 text-[#29D98A]"/></div>
      <div className="flex flex-wrap gap-2 mb-6">{['All','Study','Work','Tourism','Business','Family','Residency','Transit'].map(x=><button key={x} onClick={()=>setVisaFilter(x)} className={visaFilter===x?'px-3 py-2 rounded-full bg-[#29D98A] text-[#04111f] text-xs font-bold':'px-3 py-2 rounded-full border border-white/10 text-white/45 text-xs'}>{x}</button>)}</div>
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">{compare.flatMap(d=>d.visas.filter(v=>visaFilter==='All'||v.category===visaFilter).slice(0,3).map(v=>({...v,country:d}))).slice(0,9).map(v=><article key={v.country.id+'-'+v.name} className="rounded-[26px] border border-white/10 bg-black/20 p-5 hover:border-[#29D98A]/25 transition-colors"><div className="flex items-start justify-between gap-3"><div><span className="text-2xl">{v.icon||'🛂'}</span><p className="mt-3 text-[10px] uppercase tracking-[.18em] text-[#29D98A]">{v.country.experience?.flag} {v.country.name} • {v.category}</p><h3 className="mt-1 font-semibold">{v.name}</h3></div>{v.source&&<a href={v.source} target="_blank" rel="noopener noreferrer" onClick={e=>e.stopPropagation()} className="text-white/25 hover:text-[#29D98A]" title="Official source"><Globe2 className="w-4 h-4"/></a>}</div><p className="mt-3 text-sm leading-6 text-white/55">{v.description}</p></article>)}</div>
      <p className="mt-6 text-[11px] text-white/35">Visa rules, fees, processing times and eligibility can change. Verify current requirements with the relevant official authority before applying.</p>
    </section>

    {searchOpen&&<div className="fixed inset-0 z-[100] bg-[#020713]/80 backdrop-blur-xl p-4 sm:p-8 flex items-start justify-center" onClick={()=>setSearchOpen(false)}><div className="w-full max-w-3xl mt-10 rounded-[30px] border border-white/10 bg-[#07142B] shadow-[0_40px_120px_rgba(0,0,0,.5)] overflow-hidden" onClick={e=>e.stopPropagation()}><div className="flex items-center gap-3 p-5 border-b border-white/10"><Search className="w-5 h-5 text-[#29D98A]"/><input autoFocus value={query} onChange={e=>setQuery(e.target.value)} onKeyDown={e=>e.key==='Escape'&&setSearchOpen(false)} placeholder="Search countries, destinations or cities..." className="flex-1 bg-transparent outline-none text-white placeholder:text-white/25"/><button onClick={()=>setSearchOpen(false)}><X className="w-5 h-5 text-white/45"/></button></div><div className="max-h-[65vh] overflow-y-auto p-3">{results.map(d=><button key={d.id} onClick={()=>{setSearchOpen(false);onOpenCountry?.(d.id)}} className="w-full flex items-center gap-4 p-4 rounded-2xl text-left hover:bg-white/[.05] transition"><span className="text-3xl">{d.experience?.flag||d.flag||'🌍'}</span><div className="flex-1"><p className="font-semibold">{d.name}</p><p className="text-xs text-white/40">{d.experience?.capital} • {d.experience?.continent}</p></div><ChevronRight className="w-4 h-4 text-white/20"/></button>)}</div></div></div>}
  </div>{activeVideo&&<VideoLightbox video={activeVideo} onClose={()=>setActiveVideo(null)}/>}\n  </div>;
}

const VIDEO_LIBRARY = [
  {id:'london-uncovered',title:'London Uncovered',country:'United Kingdom',category:'DESTINATIONS',duration:'40:49',type:'youtube',videoId:'QiDzMBhFOm8',description:'A cinematic London documentary covering landmarks, history, culture and modern city life.',sourceLabel:'YouTube • ATW Travel Documentaries'},
  {id:'dubai-city-of-gold',title:'Dubai: The City of Gold',country:'UAE',category:'DESTINATIONS',duration:'08:10',type:'youtube',videoId:'Laqi8tuVNW4',description:'A cinematic journey across Dubai’s dunes, skyline, coastline and night cityscape.',sourceLabel:'YouTube • Travelicious'},
  {id:'canada-coming-soon',title:'Canada Journey',country:'Canada',category:'STUDY ABROAD',duration:'COMING SOON',type:'coming',description:'Dedicated Canada destination film slot — ready for Northway’s approved video when available.'},
  {id:'australia-coming-soon',title:'Australia Journey',country:'Australia',category:'STUDY ABROAD',duration:'COMING SOON',type:'coming',description:'Dedicated Australia destination film slot — ready for Northway’s approved video when available.'},
  {id:'germany-coming-soon',title:'Germany Journey',country:'Germany',category:'STUDY ABROAD',duration:'COMING SOON',type:'coming',description:'Dedicated Germany destination film slot — ready for Northway’s approved video when available.'},
  {id:'ireland-coming-soon',title:'Ireland Journey',country:'Ireland',category:'STUDY ABROAD',duration:'COMING SOON',type:'coming',description:'Dedicated Ireland destination film slot — ready for Northway’s approved video when available.'},
  {id:'new-zealand-coming-soon',title:'New Zealand Journey',country:'New Zealand',category:'STUDY ABROAD',duration:'COMING SOON',type:'coming',description:'Dedicated New Zealand destination film slot — ready for Northway’s approved video when available.'},
  {id:'usa-coming-soon',title:'USA Journey',country:'United States',category:'STUDY ABROAD',duration:'COMING SOON',type:'coming',description:'Dedicated USA destination film slot — ready for Northway’s approved video when available.'},
];

function VideoShowcase({data,filter,setFilter,onPlay}) {
  const filters=['ALL','DESTINATIONS','STUDY ABROAD','VISA','STUDENT LIFE','NORTHWAY STORIES'];
  const list=filter==='ALL'?data:data.filter(v=>v.category===filter);
  const featured=data[0];
  return <div>
    <div className="flex gap-2 overflow-x-auto pb-2 mb-6">{filters.map(x=><button key={x} onClick={()=>setFilter(x)} className={filter===x?'shrink-0 px-3.5 py-2 rounded-full bg-white text-[#06101F] text-[10px] font-bold tracking-[.14em]':'shrink-0 px-3.5 py-2 rounded-full border border-white/10 text-white/40 text-[10px] tracking-[.14em] hover:text-white'}>{x}</button>)}</div>
    <div className="grid lg:grid-cols-[1.35fr_.65fr] gap-5 mb-6">
      <VideoFeature video={featured} onPlay={onPlay}/>
      <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-4">{list.slice(1,4).map(v=><VideoCard key={v.id} video={v} onPlay={onPlay}/>)}</div>
    </div>
    <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">{list.slice(4).map(v=><VideoCard key={v.id} video={v} onPlay={onPlay}/>)}</div>
    <p className="mt-5 text-[10px] leading-5 text-white/30">External destination videos are embedded from their original publishers. Northway does not claim ownership of third-party footage. Replace the clearly marked “Coming soon” slots with Northway-owned or properly licensed videos before publication.</p>
  </div>;
}

function VideoFeature({video,onPlay}) {
  const poster=video.type==='youtube'?`https://img.youtube.com/vi/${video.videoId}/maxresdefault.jpg`:null;
  return <button onClick={()=>video.type==='coming'?null:onPlay(video)} className={`group relative w-full min-h-[360px] rounded-[28px] overflow-hidden border border-white/10 text-left ${video.type==='coming'?'cursor-default':''}`}>
    {poster?<img src={poster} alt="" className="absolute inset-0 w-full h-full object-cover opacity-75 group-hover:scale-105 transition-transform duration-700"/>:<div className="absolute inset-0 bg-gradient-to-br from-[#0A1633] via-[#07101F] to-[#102B32]"/>}
    <div className="absolute inset-0 bg-gradient-to-t from-[#020713] via-[#020713]/35 to-transparent"/>
    <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8"><div className="flex items-center gap-2 text-[10px] uppercase tracking-[.2em] text-[#29D98A] font-bold"><span>{video.category}</span><span className="w-1 h-1 rounded-full bg-white/30"/><span>{video.country}</span></div><h3 className="mt-2 text-3xl sm:text-4xl font-semibold">{video.title}</h3><p className="mt-2 max-w-xl text-sm text-white/60">{video.description}</p><div className="mt-5 flex items-center gap-3"><span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white text-[#06101F] shadow-2xl">{video.type==='coming'?<Clock3 className="w-5 h-5"/>:<Play className="w-5 h-5 fill-current ml-0.5"/>}</span><span className="text-xs font-semibold">{video.type==='coming'?'Video coming soon':'Watch film'} <span className="text-white/35 ml-2">{video.duration}</span></span></div></div>
  </button>;
}

function VideoCard({video,onPlay}) {
  const poster=video.type==='youtube'?`https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`:null;
  return <button onClick={()=>video.type==='coming'?null:onPlay(video)} className={`group relative text-left rounded-[24px] overflow-hidden border border-white/10 bg-white/[.03] min-h-[220px] ${video.type==='coming'?'cursor-default':''}`}>
    {poster?<img src={poster} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover opacity-65 group-hover:scale-105 transition-transform duration-700"/>:<div className="absolute inset-0 bg-gradient-to-br from-[#0A1633] to-[#07101F]"/>}
    <div className="absolute inset-0 bg-gradient-to-t from-[#020713] via-[#020713]/25 to-transparent"/>
    <div className="relative h-full min-h-[220px] p-5 flex flex-col justify-end"><div className="text-[9px] uppercase tracking-[.18em] text-[#29D98A] font-bold">{video.category} • {video.country}</div><h3 className="mt-2 text-lg font-semibold">{video.title}</h3><p className="mt-1 text-xs leading-5 text-white/45">{video.duration==='COMING SOON'?'Ready for approved Northway footage':video.description}</p><div className="mt-4 flex items-center gap-2 text-xs text-white/60">{video.type==='coming'?<Clock3 className="w-4 h-4 text-[#D8B56A]"/>:<Play className="w-4 h-4 text-[#29D98A] fill-current"/>}{video.type==='coming'?'Coming soon':'Play video'}</div></div>
  </button>;
}

function VideoLightbox({video,onClose}) {
  React.useEffect(()=>{const h=e=>e.key==='Escape'&&onClose();document.addEventListener('keydown',h);const prev=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{document.removeEventListener('keydown',h);document.body.style.overflow=prev}},[onClose]);
  const src=video.type==='youtube'?`https://www.youtube-nocookie.com/embed/${video.videoId}?autoplay=1&rel=0&modestbranding=1`:null;
  return <div className="fixed inset-0 z-[120] bg-[#020713]/90 backdrop-blur-xl p-3 sm:p-8 flex items-center justify-center" onClick={onClose}>
    <div className="w-full max-w-6xl rounded-[28px] overflow-hidden border border-white/10 bg-[#07142B] shadow-[0_50px_150px_rgba(0,0,0,.65)]" onClick={e=>e.stopPropagation()}>
      <div className="flex items-center justify-between px-5 py-4 border-b border-white/10"><div><p className="text-[9px] uppercase tracking-[.2em] text-[#29D98A]">{video.category} • {video.country}</p><h3 className="font-semibold">{video.title}</h3></div><button onClick={onClose} aria-label="Close video" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-white"><X className="w-5 h-5"/></button></div>
      <div className="aspect-video bg-black">{src&&<iframe title={video.title} src={src} className="w-full h-full" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/>}</div>
      <div className="p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"><div><p className="text-sm text-white/65">{video.description}</p><p className="mt-2 text-[10px] text-white/30">{video.sourceLabel}</p></div><a href={`https://www.youtube.com/watch?v=${video.videoId}`} target="_blank" rel="noopener noreferrer" className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 text-xs text-white/60 hover:text-white"><ExternalLink className="w-3.5 h-3.5"/>Open original</a></div>
    </div>
  </div>;
}

function Choice({title,value,options,onChange}) { return <div><h3 className="text-2xl font-semibold">{title}</h3><div className="mt-5 grid grid-cols-2 gap-3">{options.map(o=><button key={o} onClick={()=>onChange(o)} className={value===o?'rounded-2xl border border-[#29D98A]/40 bg-[#29D98A]/10 p-4 text-left text-sm text-[#29D98A]':'rounded-2xl border border-white/10 bg-white/[.02] p-4 text-left text-sm text-white/60 hover:text-white hover:bg-white/[.04]'}>{o}</button>)}</div></div>; }
function JourneyStudio({data,onOpenCountry,onContact}) {
  const [mode,setMode]=useState('Study');
  const [active,setActive]=useState(data[0]?.id||'');
  const country=data.find(d=>d.id===active)||data[0];
  const exp=country?.experience;
  const modes={
    Study:{icon:'🎓',title:'Study lens',copy:'Explore academic direction, destination context and the next questions to ask before choosing a programme.',items:['Compare academic environments','Review destination culture & student life','Check official visa pathway information','Build a realistic shortlist']},
    Work:{icon:'💼',title:'Career lens',copy:'Use the country experience as a starting point for understanding industries, cities and work-authorisation questions.',items:['Identify major cities & industries','Map your skills to destination goals','Review official work routes','Prepare a professional profile']},
    Visa:{icon:'🛂',title:'Visa lens',copy:'Understand the visa terminology already mapped for this country and jump directly to official sources.',items:(country?.visas||[]).slice(0,4).map(v=>v.name)},
    Tourism:{icon:'✈️',title:'Travel lens',copy:'Turn your destination research into a visual travel story before you decide where your next chapter begins.',items:(exp?.places||[]).slice(0,4).map(x=>x[0])}
  };
  const m=modes[mode]||modes.Study;
  return <div>
    <div className="flex flex-wrap gap-2 mb-6">{Object.keys(modes).map(x=><button key={x} onClick={()=>setMode(x)} className={mode===x?'px-4 py-2.5 rounded-full bg-[#29D98A] text-[#04111f] text-xs font-bold':'px-4 py-2.5 rounded-full border border-white/10 text-white/50 text-xs hover:text-white hover:border-white/20 transition'}>{modes[x].icon} {x}</button>)}</div>
    <div className="grid lg:grid-cols-[.85fr_1.15fr] gap-5">
      <div className="rounded-[28px] border border-white/10 bg-white/[.035] p-6">
        <p className="text-[10px] uppercase tracking-[.2em] text-white/30">Your selected world</p>
        <div className="flex flex-wrap gap-2 mt-4">{data.map(d=><button key={d.id} onClick={()=>setActive(d.id)} className={active===d.id?'px-3 py-2 rounded-xl bg-[#29D98A]/12 border border-[#29D98A]/35 text-[#29D98A] text-xs':'px-3 py-2 rounded-xl border border-white/10 text-white/45 text-xs hover:text-white'}>{d.experience?.flag||'🌍'} {d.shortLabel||d.name}</button>)}</div>
        {country&&<div className="mt-7 overflow-hidden rounded-2xl border border-white/10 relative h-44"><img src={exp?.gallery?.[0]||exp?.image||country.image} alt={country.name} className="absolute inset-0 w-full h-full object-cover opacity-65"/><div className="absolute inset-0 bg-gradient-to-t from-[#030914] to-transparent"/><div className="absolute bottom-4 left-4"><div className="text-2xl">{exp?.flag||'🌍'}</div><h3 className="text-xl font-semibold">{country.name}</h3><p className="text-xs text-white/50">{exp?.capital} • {exp?.continent}</p></div></div>}
      </div>
      <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-[#0A1633] to-[#07101F] p-6">
        <div className="flex items-start justify-between gap-5"><div><span className="text-3xl">{m.icon}</span><h3 className="mt-3 text-2xl font-semibold">{m.title}</h3><p className="mt-2 text-sm leading-6 text-white/50 max-w-xl">{m.copy}</p></div><span className="text-[10px] uppercase tracking-[.18em] text-[#29D98A] border border-[#29D98A]/20 rounded-full px-3 py-1.5">Northway lens</span></div>
        <div className="mt-6 grid sm:grid-cols-2 gap-3">{m.items.map((item,i)=><div key={item} className="rounded-2xl border border-white/10 bg-black/15 p-4 flex gap-3"><span className="w-7 h-7 rounded-full bg-[#29D98A]/10 text-[#29D98A] flex items-center justify-center text-[10px] font-bold shrink-0">{String(i+1).padStart(2,'0')}</span><span className="text-sm text-white/70">{item}</span></div>)}</div>
        <div className="mt-6 flex flex-wrap gap-3"><button onClick={()=>onOpenCountry?.(country?.id)} className="px-5 py-3 rounded-xl bg-gradient-to-r from-[#16A765] to-[#29D98A] text-[#04111f] text-xs font-bold">Open full country guide <ArrowRight className="inline w-4 h-4 ml-1"/></button><button onClick={onContact} className="px-5 py-3 rounded-xl border border-white/10 text-xs font-semibold hover:border-[#29D98A]/30">Talk to Northway</button></div>
      </div>
    </div>
  </div>;
}

function Row({icon,label,value}) { return <div className="flex items-center gap-3"><span className="text-[#29D98A] [&>svg]:w-4 [&>svg]:h-4">{icon}</span><span className="text-white/35">{label}</span><span className="ml-auto text-white/70 text-right">{value}</span></div>; }

function UniversityExplorer({data,onOpenCountry}) {
  const [q,setQ]=useState('');
  const [field,setField]=useState('All');
  const fields=['All','Computer Science','Engineering','Business','Healthcare','Management'];
  const rows=data.filter(d=>!q||d.name.toLowerCase().includes(q.toLowerCase())||d.experience?.capital?.toLowerCase().includes(q.toLowerCase())).slice(0,8);
  return <div>
    <div className="grid md:grid-cols-[1fr_auto] gap-3 mb-5">
      <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[.035] px-4 py-3"><Search className="w-4 h-4 text-[#29D98A]"/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search destination, city or academic direction..." className="w-full bg-transparent outline-none text-sm text-white placeholder:text-white/25"/></div>
      <select value={field} onChange={e=>setField(e.target.value)} className="rounded-2xl border border-white/10 bg-[#0A1633] px-4 py-3 text-sm text-white/70 outline-none">{fields.map(x=><option key={x}>{x}</option>)}</select>
    </div>
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{rows.map((d,i)=><article key={d.id} className="group overflow-hidden rounded-[26px] border border-white/10 bg-white/[.03]">
      <div className="relative h-40 overflow-hidden"><img src={d.experience?.gallery?.[i%Math.max(1,d.experience?.gallery?.length||1)]||d.image} alt="" loading="lazy" className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition duration-700"/><div className="absolute inset-0 bg-gradient-to-t from-[#040A18] to-transparent"/><span className="absolute top-3 left-3 rounded-full border border-white/15 bg-black/30 backdrop-blur px-2.5 py-1 text-[9px] text-white/70">{d.experience?.flag||'🌍'} {d.shortLabel}</span></div>
      <div className="p-4"><h3 className="font-semibold">{d.name}</h3><p className="mt-1 text-xs text-white/40">{d.experience?.capital||'Capital'} • {d.region}</p><div className="mt-4 flex flex-wrap gap-1.5"><span className="px-2 py-1 rounded-full bg-[#29D98A]/10 text-[#29D98A] text-[9px]">Research</span><span className="px-2 py-1 rounded-full bg-[#35C7FF]/10 text-[#35C7FF] text-[9px]">Global</span><span className="px-2 py-1 rounded-full bg-white/[.05] text-white/45 text-[9px]">Explore</span></div><button onClick={()=>onOpenCountry?.(d.id)} className="mt-4 w-full py-2.5 rounded-xl border border-white/10 text-xs font-semibold hover:border-[#29D98A]/30">Open destination <ArrowRight className="inline w-3.5 h-3.5 ml-1"/></button></div>
    </article>)}</div>
    <p className="mt-5 text-[10px] text-white/30">This explorer is a destination-discovery layer, not a live university database. Verify programme availability, fees and entry criteria with the institution.</p>
  </div>;
}

function BudgetPlanner({data,mode,setMode}) {
  const [country,setCountry]=useState(data[0]?.id||'');
  const d=data.find(x=>x.id===country)||data[0];
  const base={Budget:[65000,35000,15000,10000],['Mid-range']:[120000,55000,25000,20000],Luxury:[260000,110000,60000,45000]}[mode];
  const labels=['Accommodation','Food','Local transport','Activities'];
  const total=base.reduce((a,b)=>a+b,0);
  return <div className="grid lg:grid-cols-[.8fr_1.2fr] gap-5">
    <div className="rounded-[28px] border border-white/10 bg-white/[.035] p-6"><p className="text-[10px] uppercase tracking-[.2em] text-white/30">Indicative planning model</p><h3 className="mt-2 text-2xl font-semibold">What might your travel style look like?</h3><div className="mt-5 flex gap-2">{['Budget','Mid-range','Luxury'].map(x=><button key={x} onClick={()=>setMode(x)} className={mode===x?'px-3 py-2 rounded-xl bg-[#29D98A] text-[#04111f] text-xs font-bold':'px-3 py-2 rounded-xl border border-white/10 text-xs text-white/50'}>{x}</button>)}</div><select value={country} onChange={e=>setCountry(e.target.value)} className="mt-5 w-full rounded-xl border border-white/10 bg-[#0A1633] p-3 text-sm text-white/70">{data.map(x=><option key={x.id} value={x.id}>{x.name}</option>)}</select><div className="mt-6 rounded-2xl bg-gradient-to-br from-[#16A765]/15 to-[#35C7FF]/10 border border-white/10 p-5"><p className="text-xs text-white/40">Illustrative monthly planning total</p><p className="mt-1 text-3xl font-semibold">₹{total.toLocaleString('en-IN')}</p><p className="mt-2 text-[10px] text-white/30">Planning-only estimate. Actual costs vary by city, season, lifestyle, exchange rates and destination.</p></div></div>
    <div className="rounded-[28px] border border-white/10 bg-[#07142B] p-6"><div className="flex items-center justify-between"><div><p className="text-[10px] uppercase tracking-[.2em] text-[#29D98A]">Cost composition</p><h3 className="mt-1 text-xl font-semibold">{d?.name||'Destination'}</h3></div><span className="text-2xl">💰</span></div><div className="mt-7 space-y-5">{labels.map((x,i)=><div key={x}><div className="flex justify-between text-xs mb-2"><span className="text-white/55">{x}</span><span className="text-white/75">₹{base[i].toLocaleString('en-IN')}</span></div><div className="h-2 rounded-full bg-white/[.06] overflow-hidden"><div className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#29D98A]" style={{width:(base[i]/Math.max(...base)*100)+'%'}}/></div></div>)}</div></div>
  </div>;
}

function ItineraryBuilder({data,days,setDays}) {
  const [country,setCountry]=useState(data[0]?.id||'');
  const d=data.find(x=>x.id===country)||data[0]; const places=d?.experience?.places||[]; const chosen=places.slice(0,days===3?3:days===7?7:10);
  return <div><div className="flex flex-wrap gap-2 mb-5">{data.slice(0,10).map(x=><button key={x.id} onClick={()=>setCountry(x.id)} className={country===x.id?'px-3 py-2 rounded-xl bg-[#29D98A] text-[#04111f] text-xs font-bold':'px-3 py-2 rounded-xl border border-white/10 text-white/45 text-xs'}>{x.experience?.flag||'🌍'} {x.shortLabel}</button>)}<div className="ml-auto flex gap-2">{[3,7,10,14].map(x=><button key={x} onClick={()=>setDays(x)} className={days===x?'px-3 py-2 rounded-xl bg-white text-[#06101F] text-xs font-bold':'px-3 py-2 rounded-xl border border-white/10 text-white/45 text-xs'}>{x} days</button>)}</div></div><div className="rounded-[28px] border border-white/10 bg-white/[.03] p-5"><div className="flex items-end justify-between gap-4 mb-6"><div><p className="text-[10px] uppercase tracking-[.2em] text-[#29D98A]">Journey sketch</p><h3 className="mt-1 text-2xl font-semibold">{days}-day {d?.name||'destination'} experience</h3></div><span className="text-[10px] text-white/30">Indicative itinerary</span></div><div className="grid md:grid-cols-2 xl:grid-cols-4 gap-3">{Array.from({length:days},(_,i)=>{const p=chosen[i%Math.max(1,chosen.length)];return <div key={i} className="rounded-2xl border border-white/10 bg-black/15 p-4"><div className="flex items-center gap-2"><span className="w-8 h-8 rounded-full bg-[#29D98A]/10 text-[#29D98A] flex items-center justify-center text-[10px] font-bold">{String(i+1).padStart(2,'0')}</span><span className="text-[10px] uppercase tracking-[.15em] text-white/30">Day {i+1}</span></div><h4 className="mt-4 text-sm font-semibold">{p?.[0]||d?.experience?.capital||'Explore the destination'}</h4><p className="mt-2 text-xs leading-5 text-white/40">{p?.[1]||'Discover local culture, food and signature experiences.'}</p><div className="mt-4 text-[10px] text-[#D8B56A]">📍 Explore • 🍽️ Local food • 📸 Story</div></div>})}</div></div></div>;
}

function ComparisonMatrix({data}) {
  const [ids,setIds]=useState(data.slice(0,3).map(x=>x.id));
  const selected=data.filter(x=>ids.includes(x.id));
  const toggle=id=>setIds(p=>p.includes(id)?(p.length>2?p.filter(x=>x!==id):p):(p.length<4?[...p,id]:p));
  return <div><div className="flex flex-wrap gap-2 mb-5">{data.map(d=><button key={d.id} onClick={()=>toggle(d.id)} className={ids.includes(d.id)?'px-3 py-2 rounded-full bg-[#29D98A]/12 border border-[#29D98A]/30 text-[#29D98A] text-xs':'px-3 py-2 rounded-full border border-white/10 text-white/40 text-xs'}>{d.experience?.flag||'🌍'} {d.shortLabel}</button>)}</div><div className="overflow-x-auto rounded-[26px] border border-white/10"><table className="w-full min-w-[720px] text-left"><thead className="bg-white/[.04]"><tr><th className="p-4 text-[10px] uppercase tracking-[.18em] text-white/30">Dimension</th>{selected.map(d=><th key={d.id} className="p-4 text-sm">{d.experience?.flag||'🌍'} {d.name}</th>)}</tr></thead><tbody>{[['Capital',d=>d.experience?.capital||'—'],['Continent',d=>d.experience?.continent||d.region||'—'],['Currency',d=>d.experience?.currency||'—'],['Visa routes',d=>String(d.visas.length)],['Gallery highlights',d=>String(d.experience?.gallery?.length||0)],['Major cities',d=>(d.experience?.majorCities||[]).slice(0,3).join(' • ')||'Explore country guide']].map(([k,fn])=><tr key={k} className="border-t border-white/10"><td className="p-4 text-xs text-white/35">{k}</td>{selected.map(d=><td key={d.id} className="p-4 text-sm text-white/65">{fn(d)}</td>)}</tr>)}</tbody></table></div><p className="mt-4 text-[10px] text-white/30">Comparison is for discovery. Visa, admissions, tuition and immigration decisions should be based on current official sources.</p></div>;
}

function NorthwayGuide({data,onContact,onOpenCountry}) {
  const [q,setQ]=useState(''); const [answer,setAnswer]=useState(null);
  const prompts=['Which destination should I explore for study?','Show me countries with tourism appeal.','Which countries should I compare first?'];
  const ask=(text)=>{setQ(text);const lower=text.toLowerCase();let matches=data;if(lower.includes('tour'))matches=data.filter(d=>['uk','australia','uae','france','italy'].includes(d.id));if(lower.includes('compare'))matches=data.slice(0,4);setAnswer(matches.slice(0,4));};
  return <div className="grid lg:grid-cols-[1fr_.8fr] gap-5"><div className="rounded-[28px] border border-white/10 bg-white/[.035] p-6"><div className="flex items-center gap-3"><span className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#29D98A] flex items-center justify-center"><Sparkles className="w-5 h-5 text-white"/></span><div><p className="text-[10px] uppercase tracking-[.2em] text-[#29D98A]">Northway Guide</p><h3 className="text-xl font-semibold">Ask your next question</h3></div></div><div className="mt-6 flex flex-wrap gap-2">{prompts.map(x=><button key={x} onClick={()=>ask(x)} className="text-left px-3 py-2 rounded-xl border border-white/10 text-xs text-white/50 hover:text-white">{x}</button>)}</div><div className="mt-4 flex gap-2"><input value={q} onChange={e=>setQ(e.target.value)} onKeyDown={e=>e.key==='Enter'&&ask(q)} placeholder="Ask about countries, study, work or tourism..." className="flex-1 rounded-xl border border-white/10 bg-black/15 px-4 py-3 text-sm outline-none placeholder:text-white/20"/><button onClick={()=>ask(q)} className="px-4 rounded-xl bg-[#29D98A] text-[#04111f] font-bold"><Search className="w-4 h-4"/></button></div>{answer&&<div className="mt-6 grid sm:grid-cols-2 gap-3">{answer.map(d=><button key={d.id} onClick={()=>onOpenCountry?.(d.id)} className="text-left rounded-2xl border border-white/10 bg-black/15 p-4 hover:border-[#29D98A]/30"><span className="text-2xl">{d.experience?.flag||'🌍'}</span><p className="mt-2 font-semibold">{d.name}</p><p className="text-xs text-white/40 mt-1">{d.experience?.capital} • {d.experience?.continent}</p></button>)}</div>}</div><div className="rounded-[28px] border border-[#D8B56A]/20 bg-[#D8B56A]/[.04] p-6"><p className="text-[10px] uppercase tracking-[.2em] text-[#D8B56A]">Human guidance matters</p><h3 className="mt-2 text-2xl font-semibold">Ready to turn research into a plan?</h3><p className="mt-3 text-sm leading-6 text-white/50">Use this discovery layer to shortlist ideas, then speak with Northway for profile-specific guidance and current official requirements.</p><div className="mt-6 space-y-3 text-xs text-white/60"><div>01 — Shortlist destinations</div><div>02 — Review academic & visa requirements</div><div>03 — Validate your profile with guidance</div><div>04 — Build your application plan</div></div><button onClick={onContact} className="mt-7 w-full py-3.5 rounded-xl bg-gradient-to-r from-[#D8B56A] to-[#F0D99B] text-[#1A1407] font-bold text-xs uppercase tracking-[.15em]">Talk to Northway</button></div></div>;
}
