import { useState, useMemo, useRef } from "react";

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Sans:wght@300;400;500;600&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --navy: #0B1628; --navy2: #132040; --navy3: #1C2E52;
    --gold: #C9A84C; --gold2: #E8C96A;
    --muted: #8A96A8; --text: #E8EAF0; --cream: #F5F0E8;
    --green: #3DAA6E; --blue: #4A90D9; --li: #0A66C2;
    --border: rgba(201,168,76,0.18);
    --card: rgba(19,32,64,0.85);
    --r: 10px;
    --serif: 'DM Serif Display', Georgia, serif;
    --sans: 'DM Sans', system-ui, sans-serif;
  }
  body { background: var(--navy); color: var(--text); font-family: var(--sans); }
  ::-webkit-scrollbar { width: 5px; height: 5px; }
  ::-webkit-scrollbar-track { background: var(--navy2); }
  ::-webkit-scrollbar-thumb { background: var(--navy3); border-radius: 99px; }
  input, textarea, select {
    font-family: var(--sans); background: var(--navy2); border: 1px solid var(--border);
    color: var(--text); border-radius: var(--r); padding: 8px 12px; font-size: 13px;
    outline: none; width: 100%; transition: border-color .2s;
  }
  input:focus, textarea:focus, select:focus { border-color: var(--gold); }
  textarea { resize: vertical; min-height: 80px; }
  select option { background: var(--navy2); }
  button { font-family: var(--sans); cursor: pointer; }
  .serif { font-family: var(--serif); }
  .pill {
    display: inline-flex; align-items: center; gap: 4px;
    padding: 2px 10px; border-radius: 99px; font-size: 11px; font-weight: 500;
  }
  .pill-gold  { background: rgba(201,168,76,.15); color: #E8C96A; border: 1px solid rgba(201,168,76,.3); }
  .pill-green { background: rgba(61,170,110,.15); color: #5FD49A; border: 1px solid rgba(61,170,110,.3); }
  .pill-blue  { background: rgba(74,144,217,.15); color: #7AB8F5; border: 1px solid rgba(74,144,217,.3); }
  .pill-muted { background: rgba(138,150,168,.1); color: var(--muted); border: 1px solid rgba(138,150,168,.2); }
  .pill-li    { background: rgba(10,102,194,.18); color: #5BA4E5; border: 1px solid rgba(10,102,194,.35); }
  .btn {
    display: inline-flex; align-items: center; gap: 6px;
    padding: 8px 16px; border-radius: var(--r); font-size: 13px; font-weight: 500;
    border: none; transition: all .18s; white-space: nowrap;
  }
  .btn-gold   { background: var(--gold); color: var(--navy); }
  .btn-gold:hover { background: var(--gold2); }
  .btn-ghost  { background: transparent; color: var(--muted); border: 1px solid var(--border); }
  .btn-ghost:hover { color: var(--text); border-color: rgba(201,168,76,.4); }
  .btn-li     { background: var(--li); color: #fff; border: none; }
  .btn-li:hover { background: #0856a8; }
  .btn-sm     { padding: 5px 11px; font-size: 12px; }
  .card { background: var(--card); border: 1px solid var(--border); border-radius: var(--r); }
  .overlay {
    position: fixed; inset: 0; z-index: 100;
    background: rgba(5,10,20,.78); backdrop-filter: blur(4px);
    display: flex; align-items: center; justify-content: center; padding: 20px;
  }
  .modal {
    background: var(--navy2); border: 1px solid var(--border); border-radius: 14px;
    width: 100%; max-width: 580px; max-height: 92vh; overflow-y: auto; padding: 28px;
  }
  .modal-wide { max-width: 720px; }
  .fl { display: flex; }
  .fla { display: flex; align-items: center; }
  .flac { display: flex; align-items: center; justify-content: center; }
  .flb { display: flex; align-items: center; justify-content: space-between; }
  .g4 { gap: 4px; } .g6 { gap: 6px; } .g8 { gap: 8px; } .g10 { gap: 10px; } .g12 { gap: 12px; }
  .mb4 { margin-bottom: 4px; } .mb8 { margin-bottom: 8px; }
  .mb12 { margin-bottom: 12px; } .mb16 { margin-bottom: 16px; } .mb20 { margin-bottom: 20px; }
  .mt8 { margin-top: 8px; } .mt12 { margin-top: 12px; } .mt16 { margin-top: 16px; }
  .label { font-size: 11px; color: var(--muted); font-weight: 500; letter-spacing: .5px; text-transform: uppercase; margin-bottom: 4px; }
  .nav-item {
    padding: 7px 16px; border-radius: 8px; font-size: 13px; font-weight: 500;
    color: var(--muted); background: none; border: none; transition: all .15s;
  }
  .nav-item:hover { color: var(--text); background: rgba(255,255,255,.05); }
  .nav-item.active { color: var(--gold); background: rgba(201,168,76,.1); }
  .tab-bar { display: flex; gap: 2px; background: rgba(0,0,0,.25); border-radius: 8px; padding: 3px; }
  .tab-btn { flex: 1; padding: 6px 0; border-radius: 6px; border: none; font-size: 12px; font-weight: 500; background: none; color: var(--muted); transition: all .15s; }
  .tab-btn.active { background: var(--navy3); color: var(--text); }
  .tbl { width: 100%; border-collapse: collapse; font-size: 13px; }
  .tbl th { text-align: left; padding: 10px 14px; font-size: 11px; letter-spacing: .5px; text-transform: uppercase; color: var(--muted); font-weight: 500; border-bottom: 1px solid var(--border); }
  .tbl td { padding: 11px 14px; border-bottom: 1px solid rgba(201,168,76,.07); vertical-align: middle; }
  .tbl tr:hover td { background: rgba(255,255,255,.02); }
  .panel {
    position: fixed; right: 0; top: 0; bottom: 0; width: 420px; z-index: 50;
    background: var(--navy2); border-left: 1px solid var(--border); overflow-y: auto;
  }
  .kanban-col {
    background: rgba(11,22,40,.6); border: 1px solid var(--border);
    border-radius: var(--r); min-width: 218px; max-width: 230px; flex-shrink: 0;
  }
  .kcard {
    background: var(--card); border: 1px solid var(--border); border-radius: 8px;
    padding: 11px 12px; margin: 7px 7px 0; cursor: pointer; transition: border-color .15s, transform .15s;
  }
  .kcard:hover { border-color: rgba(201,168,76,.45); transform: translateY(-1px); }
  .act-item { display: flex; gap: 12px; padding: 9px 0; border-bottom: 1px solid rgba(201,168,76,.07); }
  .stat-card { padding: 18px 22px; }
  .stat-num { font-size: 32px; font-weight: 300; font-family: var(--serif); color: var(--gold); }
  .stat-lbl { font-size: 11px; color: var(--muted); text-transform: uppercase; letter-spacing: .5px; margin-top: 2px; }
  .stat-delta { font-size: 12px; margin-top: 6px; }
  .sw { position: relative; }
  .sw svg { position: absolute; left: 10px; top: 50%; transform: translateY(-50%); }
  .sw input { padding-left: 34px; }
  .dropzone {
    border: 2px dashed var(--border); border-radius: 12px; padding: 32px 20px;
    text-align: center; transition: all .2s; cursor: pointer;
  }
  .dropzone:hover, .dz-over { border-color: var(--gold) !important; background: rgba(201,168,76,.05); }
  .csv-tbl { width: 100%; border-collapse: collapse; font-size: 11px; }
  .csv-tbl th { background: var(--navy3); padding: 6px 9px; text-align: left; color: var(--muted); border-bottom: 1px solid var(--border); }
  .csv-tbl td { padding: 5px 9px; border-bottom: 1px solid rgba(201,168,76,.06); }
  .csv-tbl tr:hover td { background: rgba(255,255,255,.02); }
  .code-box {
    background: var(--navy); border: 1px solid var(--border); border-radius: 8px;
    padding: 10px 13px; font-family: monospace; font-size: 11px; color: #7AB8F5;
    word-break: break-all; line-height: 1.6; max-height: 90px; overflow-y: auto; user-select: all;
  }
  .li-banner {
    background: rgba(10,102,194,.1); border: 1px solid rgba(10,102,194,.28);
    border-radius: 9px; padding: 12px 15px;
  }
  @keyframes fadeUp { from { opacity:0; transform: translateY(8px); } to { opacity:1; transform:translateY(0); } }
  .fu { animation: fadeUp .2s ease; }
  @keyframes slideIn { from { opacity:0; transform: translateX(18px); } to { opacity:1; transform:translateX(0); } }
  .si { animation: slideIn .22s ease; }
`;

// ── Data & constants ────────────────────────────────────────────────────────
const STAGES = ["Sourced","Screening","Client Submitted","Interviewing","Offer","Placed","Archived"];
const SCOL = { Sourced:"#4A90D9", Screening:"#C9A84C", "Client Submitted":"#9B6FD9", Interviewing:"#D97A4A", Offer:"#3DAA6E", Placed:"#5FD49A", Archived:"#8A96A8" };
const AICON = { placed:"🏆", offer:"📋", submit:"📤", interview:"📅", note:"📝", email:"✉️", call:"📞", meeting:"🤝", import:"📥" };
const CTCOL = { "Asset Manager":"blue","HF/MM":"gold","Private Credit":"green","Consultancy":"muted" };
const uid = () => Math.floor(Math.random()*9e6+1e6);
const tod = () => new Date().toLocaleDateString("en-US",{month:"short",day:"numeric"});

const LI_MAP = {
  "First Name":"fn","Last Name":"ln","Name":"name","Headline":"title",
  "Current Title":"title","Job Title":"title","Company":"firm","Current Company":"firm",
  "Location":"location","Email":"email","Email Address":"email","Phone":"phone",
  "LinkedIn URL":"linkedinUrl","Profile URL":"linkedinUrl","Tags":"tags","Note":"notes","Notes":"notes",
};

const SEED_C = [
  {id:1,name:"Alexandra Chen",title:"VP Credit Risk",firm:"Goldman Sachs",location:"New York, NY",email:"a.chen@email.com",phone:"212-555-0142",stage:"Screening",salary:"$320K",tags:["Credit","Risk","VP"],notes:"Strong risk pedigree. CCAR experience. Available Q3.",activity:[{type:"note",text:"Intro call – impressive background",date:"May 1"},{type:"email",text:"Sent role brief for MD Credit",date:"Apr 28"}],clientId:1,added:"Apr 25",linkedinUrl:"https://linkedin.com/in/alexandra-chen"},
  {id:2,name:"Marcus Williams",title:"MD Fixed Income",firm:"Morgan Stanley",location:"New York, NY",email:"m.williams@email.com",phone:"212-555-0198",stage:"Client Submitted",salary:"$580K",tags:["Fixed Income","MD","Rates"],notes:"Top-tier rates trader. Confidential search.",activity:[{type:"submit",text:"Submitted to BlackRock",date:"May 2"},{type:"note",text:"References cleared",date:"Apr 30"}],clientId:2,added:"Apr 20",linkedinUrl:""},
  {id:3,name:"Priya Sharma",title:"Director Compliance",firm:"JPMorgan Chase",location:"Chicago, IL",email:"p.sharma@email.com",phone:"312-555-0177",stage:"Interviewing",salary:"$240K",tags:["Compliance","RegE","Director"],notes:"Second round next week. Very strong culture fit.",activity:[{type:"interview",text:"Panel interview May 7",date:"May 3"}],clientId:3,added:"Apr 10",linkedinUrl:"https://linkedin.com/in/priya-sharma"},
  {id:4,name:"James Okafor",title:"SVP Private Banking",firm:"UBS",location:"Miami, FL",email:"j.okafor@email.com",phone:"305-555-0133",stage:"Offer",salary:"$410K",tags:["Private Banking","HNW","SVP"],notes:"Verbal offer extended. Negotiating.",activity:[{type:"offer",text:"Verbal offer $410K + bonus",date:"May 3"}],clientId:1,added:"Mar 28",linkedinUrl:""},
  {id:5,name:"Sophie Laurent",title:"Quant Analyst",firm:"Two Sigma",location:"New York, NY",email:"s.laurent@email.com",phone:"646-555-0112",stage:"Sourced",salary:"$180K",tags:["Quant","Python","ML"],notes:"PhD MIT. Need to qualify interest.",activity:[{type:"note",text:"Found via LinkedIn referral",date:"May 3"}],clientId:null,added:"May 3",linkedinUrl:"https://linkedin.com/in/sophie-laurent"},
  {id:6,name:"David Park",title:"Head of Structured Finance",firm:"Barclays",location:"New York, NY",email:"d.park@email.com",phone:"212-555-0165",stage:"Placed",salary:"$620K",tags:["Structured Finance","ABS","MD"],notes:"Placed at Ares Management.",activity:[{type:"placed",text:"PLACED – Ares Management",date:"May 1"}],clientId:4,added:"Mar 1",linkedinUrl:""},
];
const SEED_CL = [
  {id:1,name:"Meridian Capital Partners",type:"Asset Manager",contact:"Sarah Whitfield",email:"s.whitfield@meridian.com",phone:"212-555-0910",location:"New York, NY",aum:"$42B",status:"Active",notes:"3 active mandates.",activity:[{type:"meeting",text:"Quarterly review call",date:"May 2"}],openRoles:["MD Credit Risk","SVP Compliance"],fee:"20%",added:"Jan 10"},
  {id:2,name:"BlackRock Alternatives",type:"Asset Manager",contact:"Tom Reynolds",email:"t.reynolds@blackrock.com",phone:"212-555-0822",location:"New York, NY",aum:"$150B",status:"Active",notes:"Focus on liquid alts hiring.",activity:[{type:"submit",text:"Submitted Marcus Williams",date:"May 2"}],openRoles:["MD Fixed Income","Quant PM"],fee:"22%",added:"Feb 2"},
  {id:3,name:"Apex Compliance Group",type:"Consultancy",contact:"Linda Cho",email:"l.cho@apexcg.com",phone:"312-555-0744",location:"Chicago, IL",aum:"N/A",status:"Active",notes:"Exclusive retainer.",activity:[{type:"interview",text:"Priya Sharma interview scheduled",date:"May 3"}],openRoles:["Director Compliance"],fee:"25% retained",added:"Mar 15"},
  {id:4,name:"Ares Management",type:"Private Credit",contact:"Mike Torres",email:"m.torres@aresmgmt.com",phone:"310-555-0631",location:"Los Angeles, CA",aum:"$395B",status:"Closed",notes:"Placed David Park.",activity:[{type:"placed",text:"David Park placed",date:"May 1"}],openRoles:[],fee:"20%",added:"Feb 20"},
  {id:5,name:"Citadel Securities",type:"HF/MM",contact:"Rachel Kim",email:"r.kim@citadel.com",phone:"312-555-0509",location:"Chicago, IL",aum:"N/A",status:"Prospect",notes:"Intro call next week.",activity:[{type:"email",text:"Intro email sent",date:"May 3"}],openRoles:["Equity Strategist"],fee:"TBD",added:"May 3"},
];
const SEED_A = [
  {id:1,type:"placed",text:"David Park placed at Ares Management",ref:"David Park",date:"May 1, 2026",user:"Alex"},
  {id:2,type:"offer",text:"Verbal offer extended to James Okafor",ref:"James Okafor",date:"May 3, 2026",user:"Jordan"},
  {id:3,type:"submit",text:"Marcus Williams submitted to BlackRock",ref:"Marcus Williams",date:"May 2, 2026",user:"Alex"},
  {id:4,type:"interview",text:"Priya Sharma panel interview confirmed",ref:"Priya Sharma",date:"May 3, 2026",user:"Sam"},
  {id:5,type:"note",text:"New mandate from Meridian Capital – MD Risk",ref:"Meridian Capital",date:"Apr 30, 2026",user:"Jordan"},
];

// ── Small shared components ─────────────────────────────────────────────────
function Avatar({ name, size=32 }) {
  const i = name.split(" ").map(w=>w[0]).join("").slice(0,2).toUpperCase();
  const h = [...name].reduce((a,c)=>a+c.charCodeAt(0),0)%360;
  return (
    <div style={{width:size,height:size,borderRadius:"50%",flexShrink:0,
      background:`hsl(${h},40%,28%)`,border:`1px solid hsl(${h},40%,42%)`,
      display:"flex",alignItems:"center",justifyContent:"center",
      fontSize:size*.35,fontWeight:600,color:`hsl(${h},60%,76%)`,letterSpacing:".5px"}}>
      {i}
    </div>
  );
}

function LiLogo({ size=14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#0A66C2">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );
}

function StageBar({ stage }) {
  const idx = STAGES.indexOf(stage);
  return (
    <div style={{display:"flex",gap:3,marginTop:6}}>
      {STAGES.slice(0,-1).map((s,i)=>(
        <div key={s} style={{height:3,flex:1,borderRadius:2,transition:"background .3s",
          background: i<=idx ? SCOL[stage] : "rgba(255,255,255,.1)"}}/>
      ))}
    </div>
  );
}

function Modal({ title, onClose, wide, children }) {
  return (
    <div className="overlay" onClick={e=>{if(e.target===e.currentTarget)onClose();}}>
      <div className={`modal fu${wide?" modal-wide":""}`}>
        <div className="flb mb20">
          <h2 className="serif" style={{fontSize:20}}>{title}</h2>
          <button className="btn btn-ghost btn-sm" onClick={onClose}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

function FormRow({ cols=1, children }) {
  return (
    <div style={{display:"grid",gridTemplateColumns:`repeat(${cols},1fr)`,gap:12,marginBottom:14}}>
      {children}
    </div>
  );
}

function Field({ label, children }) {
  return <div><div className="label">{label}</div>{children}</div>;
}

// ── CSV parsing ─────────────────────────────────────────────────────────────
function parseCSV(text) {
  const lines = text.trim().split(/\r?\n/);
  if (lines.length < 2) return [];
  const headers = lines[0].split(",").map(h=>h.replace(/^"|"$/g,"").trim());
  return lines.slice(1).map(line=>{
    const fields=[]; let cur="", inQ=false;
    for(let i=0;i<line.length;i++){
      if(line[i]==='"'){inQ=!inQ;}
      else if(line[i]===','&&!inQ){fields.push(cur.trim());cur="";}
      else cur+=line[i];
    }
    fields.push(cur.trim());
    const row={};
    headers.forEach((h,i)=>{row[h]=(fields[i]||"").replace(/^"|"$/g,"");});
    return row;
  }).filter(r=>Object.values(r).some(v=>v));
}

function mapRow(row) {
  const m={linkedinUrl:"",tags:[],notes:"",name:"",fn:"",ln:""};
  for(const [col,val] of Object.entries(row)){
    const key=LI_MAP[col];
    if(!key||!val) continue;
    if(key==="tags") m.tags=val.split(/[,;]/).map(t=>t.trim()).filter(Boolean);
    else if(key==="notes") m.notes=val;
    else m[key]=val;
  }
  if(!m.name&&(m.fn||m.ln)) m.name=`${m.fn} ${m.ln}`.trim();
  if(!m.name) m.name="(Unknown)";
  delete m.fn; delete m.ln;
  return {id:uid(),stage:"Sourced",salary:"",clientId:null,added:tod(),
    activity:[{type:"import",text:"Imported from LinkedIn CSV",date:tod()}],...m};
}

// ── Bookmarklet snippet (shown to user, safe as a string) ───────────────────
const BM = `javascript:(function(){var n=document.querySelector('h1')?.innerText||'';var t=document.querySelector('.pv-text-details__left-panel .text-body-medium')?.innerText||'';var c=[...document.querySelectorAll('.pv-text-details__left-panel span')].map(e=>e.innerText).join(' ')||'';var u=window.location.href;prompt('Copy & paste into ATS Quick Paste:',JSON.stringify({name:n.trim(),title:t.trim(),firm:c.trim(),linkedinUrl:u}));})();`;

// ── LinkedIn Import Modal ───────────────────────────────────────────────────
function LinkedInModal({ onClose, onImport }) {
  const [tab, setTab] = useState("csv");
  const [dragOver, setDragOver] = useState(false);
  const [rows, setRows] = useState(null);
  const [sel, setSel] = useState(new Set());
  const [msg, setMsg] = useState("");
  const [qj, setQj] = useState("");
  const [copied, setCopied] = useState(false);
  const fileRef = useRef();

  const loadFile = f => {
    const r=new FileReader();
    r.onload=e=>{
      try {
        const p=parseCSV(e.target.result);
        if(!p.length){setMsg("No rows found. Use a LinkedIn Recruiter CSV export.");return;}
        setRows(p);
        setSel(new Set(p.map((_,i)=>i)));
        setMsg("");
      } catch { setMsg("Could not parse file."); }
    };
    r.readAsText(f);
  };

  const doImport=()=>{
    const list=rows.filter((_,i)=>sel.has(i)).map(mapRow);
    onImport(list); onClose();
  };

  const doQuick=()=>{
    try{const d=JSON.parse(qj.trim());onImport([mapRow(d)]);onClose();}
    catch{setMsg("Invalid JSON – paste the copied text exactly.");}
  };

  const toggleRow=i=>setSel(p=>{const s=new Set(p);s.has(i)?s.delete(i):s.add(i);return s;});
  const toggleAll=()=>setSel(p=>p.size===rows.length?new Set():new Set(rows.map((_,i)=>i)));

  const TABS=[["csv","📥 CSV Import"],["bm","🔖 Bookmarklet"],["qp","⚡ Quick Paste"]];

  return (
    <Modal title="LinkedIn Integration" onClose={onClose} wide>
      {/* tab bar */}
      <div style={{display:"flex",gap:6,marginBottom:20,paddingBottom:16,borderBottom:"1px solid var(--border)"}}>
        {TABS.map(([id,lbl])=>(
          <button key={id} className={`btn btn-sm ${tab===id?"btn-gold":"btn-ghost"}`}
            onClick={()=>{setTab(id);setMsg("");}}>
            {lbl}
          </button>
        ))}
      </div>

      {/* CSV Import */}
      {tab==="csv" && (
        <div className="fu">
          <div className="li-banner mb16">
            <div className="fla g8 mb8"><LiLogo size={16}/><strong style={{fontSize:13}}>LinkedIn Recruiter CSV Import</strong></div>
            <div style={{fontSize:12,color:"var(--muted)",lineHeight:1.7}}>
              In LinkedIn Recruiter go to <strong style={{color:"var(--text)"}}>Projects → [your project] → Export</strong> or use the search export button. Upload the <code style={{color:"var(--gold)"}}.csv</code> file here.
            </div>
          </div>

          {!rows ? (
            <>
              <div
                className={`dropzone${dragOver?" dz-over":""}`}
                onDragOver={e=>{e.preventDefault();setDragOver(true);}}
                onDragLeave={()=>setDragOver(false)}
                onDrop={e=>{e.preventDefault();setDragOver(false);const f=e.dataTransfer.files[0];if(f?.name?.endsWith(".csv"))loadFile(f);else setMsg("Drop a .csv file.");}}
                onClick={()=>fileRef.current.click()}
              >
                <div style={{fontSize:30,marginBottom:8}}>📂</div>
                <div style={{fontSize:14,fontWeight:500}}>Drop LinkedIn CSV here</div>
                <div style={{fontSize:12,color:"var(--muted)",marginTop:4}}>or click to browse</div>
                <input ref={fileRef} type="file" accept=".csv" style={{display:"none"}}
                  onChange={e=>e.target.files[0]&&loadFile(e.target.files[0])}/>
              </div>
              {msg&&<div style={{marginTop:10,fontSize:12,color:"#E87979"}}>{msg}</div>}
              <div style={{marginTop:18,paddingTop:14,borderTop:"1px solid var(--border)"}}>
                <div className="label mb8">Expected columns (LinkedIn Recruiter export)</div>
                <div style={{overflowX:"auto"}}>
                  <table className="csv-tbl">
                    <thead><tr><th>First Name</th><th>Last Name</th><th>Current Title</th><th>Company</th><th>Location</th><th>Email</th><th>LinkedIn URL</th></tr></thead>
                    <tbody><tr><td>Jane</td><td>Smith</td><td>VP Finance</td><td>Goldman Sachs</td><td>New York, NY</td><td>j@…</td><td>linkedin.com/in/…</td></tr></tbody>
                  </table>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="flb mb10">
                <span style={{fontSize:13}}><span style={{color:"var(--gold)",fontWeight:600}}>{rows.length}</span> found · <span style={{color:"#5FD49A"}}>{sel.size} selected</span></span>
                <div className="fla g8">
                  <button className="btn btn-ghost btn-sm" onClick={toggleAll}>{sel.size===rows.length?"Deselect All":"Select All"}</button>
                  <button className="btn btn-ghost btn-sm" onClick={()=>setRows(null)}>← Back</button>
                </div>
              </div>
              <div style={{overflowX:"auto",maxHeight:300,overflowY:"auto",marginBottom:14}}>
                <table className="csv-tbl">
                  <thead><tr>
                    <th style={{width:30}}><input type="checkbox" style={{width:"auto"}} checked={sel.size===rows.length} onChange={toggleAll}/></th>
                    <th>Name</th><th>Title</th><th>Company</th><th>Location</th><th>Email</th>
                  </tr></thead>
                  <tbody>
                    {rows.map((row,i)=>{
                      const m=mapRow(row);
                      return (
                        <tr key={i} style={{opacity:sel.has(i)?1:.4,cursor:"pointer"}} onClick={()=>toggleRow(i)}>
                          <td><input type="checkbox" style={{width:"auto"}} checked={sel.has(i)} onChange={()=>toggleRow(i)} onClick={e=>e.stopPropagation()}/></td>
                          <td style={{fontWeight:500}}>{m.name}</td>
                          <td style={{color:"var(--muted)"}}>{m.title||"—"}</td>
                          <td>{m.firm||"—"}</td>
                          <td>{m.location||"—"}</td>
                          <td>{m.email||"—"}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <div className="fla g8" style={{justifyContent:"flex-end"}}>
                <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
                <button className="btn btn-gold" onClick={doImport} disabled={!sel.size}>
                  Import {sel.size} Candidate{sel.size!==1?"s":""}
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* Bookmarklet */}
      {tab==="bm" && (
        <div className="fu">
          <div className="li-banner mb16">
            <div className="fla g8 mb8"><LiLogo size={16}/><strong style={{fontSize:13}}>Browser Bookmarklet – One-Click Profile Capture</strong></div>
            <div style={{fontSize:12,color:"var(--muted)",lineHeight:1.7}}>
              Adds a bookmark to your browser. While viewing any LinkedIn profile, click it to capture the candidate's <strong style={{color:"var(--text)"}}>publicly visible</strong> name, title, company, and URL. No automation — it just reads what you can already see.
            </div>
          </div>
          <div className="mb16">
            <div className="label mb8">Step 1 — Copy the bookmarklet code</div>
            <div className="code-box">{BM}</div>
            <button className="btn btn-ghost btn-sm mt8" onClick={()=>{navigator.clipboard?.writeText(BM);setCopied(true);setTimeout(()=>setCopied(false),2500);}}>
              {copied?"✓ Copied!":"Copy Code"}
            </button>
          </div>
          <div className="mb16">
            <div className="label mb8">Step 2 — Create a browser bookmark</div>
            <div style={{fontSize:12,color:"var(--muted)",lineHeight:1.9,background:"rgba(0,0,0,.2)",padding:"12px 14px",borderRadius:8}}>
              1. Show your bookmarks bar (Ctrl+Shift+B / Cmd+Shift+B)<br/>
              2. Right-click the bar → <em style={{color:"var(--text)"}}>Add page</em> or <em style={{color:"var(--text)"}}>New bookmark</em><br/>
              3. Name it <strong style={{color:"var(--text)"}}>→ Add to Apex ATS</strong><br/>
              4. Paste the copied code as the <strong style={{color:"var(--text)"}}>URL / Address</strong><br/>
              5. Save
            </div>
          </div>
          <div>
            <div className="label mb8">Step 3 — Use it on any LinkedIn profile</div>
            <div style={{fontSize:12,color:"var(--muted)",lineHeight:1.7}}>
              Open any LinkedIn profile → click your bookmarklet → a box pops up with the candidate's data as JSON → copy it → paste it in the <strong style={{color:"var(--text)"}}>Quick Paste</strong> tab.
            </div>
          </div>
        </div>
      )}

      {/* Quick Paste */}
      {tab==="qp" && (
        <div className="fu">
          <div style={{fontSize:13,color:"var(--muted)",lineHeight:1.7,marginBottom:14}}>
            Paste the JSON text from the bookmarklet (or type candidate info manually). The candidate will be added at <span className="pill pill-blue" style={{fontSize:11}}>Sourced</span> stage.
          </div>
          <Field label="Paste candidate JSON">
            <textarea value={qj} onChange={e=>setQj(e.target.value)} style={{minHeight:120,fontFamily:"monospace",fontSize:12}}
              placeholder={'{"name":"Jane Smith","title":"VP Finance","firm":"Goldman Sachs","location":"New York, NY","linkedinUrl":"https://linkedin.com/in/..."}'} />
          </Field>
          {msg&&<div style={{fontSize:12,color:"#E87979",margin:"6px 0"}}>{msg}</div>}
          <div style={{fontSize:12,color:"var(--muted)",padding:"10px 13px",background:"rgba(201,168,76,.06)",border:"1px solid rgba(201,168,76,.15)",borderRadius:8,marginBottom:16}}>
            Accepted fields: <code style={{color:"var(--gold)"}}>name, title, firm, location, email, phone, linkedinUrl, salary, tags, notes</code>
          </div>
          <div className="fla g8" style={{justifyContent:"flex-end"}}>
            <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button className="btn btn-li" onClick={doQuick} disabled={!qj.trim()}>
              <LiLogo size={13}/> Add Candidate
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
}

// ── Add Candidate ──────────────────────────────────────────────────────────
function AddCandModal({ onClose, onSave, clients, pre={} }) {
  const [f,setF]=useState({name:"",title:"",firm:"",location:"",email:"",phone:"",salary:"",stage:"Sourced",tags:"",notes:"",clientId:"",linkedinUrl:"",...pre});
  const s=k=>e=>setF(p=>({...p,[k]:e.target.value}));
  const save=()=>{
    if(!f.name.trim())return;
    const tags=typeof f.tags==="string"?f.tags.split(",").map(t=>t.trim()).filter(Boolean):f.tags;
    onSave({...f,tags,id:uid(),activity:[{type:"note",text:"Candidate added",date:tod()}],added:tod()});
    onClose();
  };
  return (
    <Modal title="Add Candidate" onClose={onClose}>
      <FormRow cols={2}><Field label="Full Name *"><input value={f.name} onChange={s("name")} placeholder="Alexandra Chen"/></Field><Field label="Current Title"><input value={f.title} onChange={s("title")} placeholder="VP, Credit Risk"/></Field></FormRow>
      <FormRow cols={2}><Field label="Current Firm"><input value={f.firm} onChange={s("firm")} placeholder="Goldman Sachs"/></Field><Field label="Location"><input value={f.location} onChange={s("location")} placeholder="New York, NY"/></Field></FormRow>
      <FormRow cols={2}><Field label="Email"><input value={f.email} onChange={s("email")} placeholder="email@example.com"/></Field><Field label="Phone"><input value={f.phone} onChange={s("phone")} placeholder="212-555-0000"/></Field></FormRow>
      <FormRow cols={2}><Field label="Current Comp"><input value={f.salary} onChange={s("salary")} placeholder="$300K"/></Field><Field label="Stage"><select value={f.stage} onChange={s("stage")}>{STAGES.map(st=><option key={st}>{st}</option>)}</select></Field></FormRow>
      <FormRow>
        <Field label="LinkedIn URL">
          <div style={{position:"relative"}}>
            <span style={{position:"absolute",left:9,top:"50%",transform:"translateY(-50%)"}}><LiLogo size={13}/></span>
            <input value={f.linkedinUrl} onChange={s("linkedinUrl")} placeholder="https://linkedin.com/in/…" style={{paddingLeft:28}}/>
          </div>
        </Field>
      </FormRow>
      <FormRow><Field label="Assign to Client"><select value={f.clientId} onChange={s("clientId")}><option value="">— None —</option>{clients.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></Field></FormRow>
      <FormRow><Field label="Tags (comma-separated)"><input value={typeof f.tags==="string"?f.tags:(f.tags||[]).join(", ")} onChange={s("tags")} placeholder="Credit, Risk, VP"/></Field></FormRow>
      <FormRow><Field label="Notes"><textarea value={f.notes} onChange={s("notes")} placeholder="Key notes…"/></Field></FormRow>
      <div className="fla g8" style={{justifyContent:"flex-end",marginTop:4}}>
        <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
        <button className="btn btn-gold" onClick={save}>Save Candidate</button>
      </div>
    </Modal>
  );
}

// ── Add Client ─────────────────────────────────────────────────────────────
function AddClientModal({ onClose, onSave }) {
  const [f,setF]=useState({name:"",type:"Asset Manager",contact:"",email:"",phone:"",location:"",aum:"",fee:"",status:"Active",notes:""});
  const s=k=>e=>setF(p=>({...p,[k]:e.target.value}));
  const save=()=>{
    if(!f.name.trim())return;
    onSave({...f,id:uid(),activity:[{type:"note",text:"Client added",date:tod()}],openRoles:[],added:tod()});
    onClose();
  };
  return (
    <Modal title="Add Client" onClose={onClose}>
      <FormRow cols={2}><Field label="Company Name *"><input value={f.name} onChange={s("name")} placeholder="BlackRock Alternatives"/></Field><Field label="Type"><select value={f.type} onChange={s("type")}>{["Asset Manager","HF/MM","Private Credit","Consultancy","Bank","Insurance","Other"].map(t=><option key={t}>{t}</option>)}</select></Field></FormRow>
      <FormRow cols={2}><Field label="Primary Contact"><input value={f.contact} onChange={s("contact")} placeholder="Jane Smith"/></Field><Field label="Status"><select value={f.status} onChange={s("status")}>{["Active","Prospect","On Hold","Closed"].map(st=><option key={st}>{st}</option>)}</select></Field></FormRow>
      <FormRow cols={2}><Field label="Email"><input value={f.email} onChange={s("email")} placeholder="contact@firm.com"/></Field><Field label="Phone"><input value={f.phone} onChange={s("phone")} placeholder="212-555-0000"/></Field></FormRow>
      <FormRow cols={2}><Field label="Location"><input value={f.location} onChange={s("location")} placeholder="New York, NY"/></Field><Field label="AUM / Size"><input value={f.aum} onChange={s("aum")} placeholder="$50B"/></Field></FormRow>
      <FormRow><Field label="Fee Structure"><input value={f.fee} onChange={s("fee")} placeholder="20%"/></Field></FormRow>
      <FormRow><Field label="Notes"><textarea value={f.notes} onChange={s("notes")} placeholder="Key account notes…"/></Field></FormRow>
      <div className="fla g8" style={{justifyContent:"flex-end",marginTop:4}}>
        <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
        <button className="btn btn-gold" onClick={save}>Save Client</button>
      </div>
    </Modal>
  );
}

// ── Log Activity ───────────────────────────────────────────────────────────
function LogModal({ entity, onClose, onSave }) {
  const [type,setType]=useState("note");
  const [text,setText]=useState("");
  return (
    <Modal title={`Log Activity — ${entity.name}`} onClose={onClose}>
      <FormRow><Field label="Type"><select value={type} onChange={e=>setType(e.target.value)}>{Object.keys(AICON).map(t=><option key={t} value={t}>{AICON[t]} {t[0].toUpperCase()+t.slice(1)}</option>)}</select></Field></FormRow>
      <FormRow><Field label="Details"><textarea value={text} onChange={e=>setText(e.target.value)} placeholder="Details…" style={{minHeight:100}}/></Field></FormRow>
      <div className="fla g8" style={{justifyContent:"flex-end",marginTop:4}}>
        <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
        <button className="btn btn-gold" onClick={()=>{if(!text.trim())return;onSave(entity.id,{type,text,date:tod()});onClose();}}>Log Activity</button>
      </div>
    </Modal>
  );
}

// ── Candidate Panel ────────────────────────────────────────────────────────
function CandPanel({ cand, clients, onClose, onUpdate, onLog }) {
  const [tab,setTab]=useState("overview");
  const cl=clients.find(c=>c.id==cand.clientId);
  return (
    <div className="panel si">
      <div style={{padding:"20px 20px 0",borderBottom:"1px solid var(--border)",paddingBottom:16}}>
        <div className="flb">
          <div className="fla g12">
            <Avatar name={cand.name} size={44}/>
            <div>
              <div style={{fontWeight:600,fontSize:15}}>{cand.name}</div>
              <div style={{color:"var(--muted)",fontSize:12,marginTop:1}}>{cand.title}</div>
              <div style={{color:"var(--muted)",fontSize:12}}>{cand.firm}</div>
              {cand.linkedinUrl&&<a href={cand.linkedinUrl} target="_blank" rel="noopener noreferrer" style={{display:"inline-flex",alignItems:"center",gap:4,marginTop:5,fontSize:11,color:"#5BA4E5",textDecoration:"none"}}><LiLogo size={11}/> LinkedIn Profile</a>}
            </div>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={onClose}>✕</button>
        </div>
        <StageBar stage={cand.stage}/>
        <div style={{marginTop:12}} className="tab-bar">
          {["overview","activity","stage"].map(t=><button key={t} className={`tab-btn${tab===t?" active":""}`} onClick={()=>setTab(t)}>{t[0].toUpperCase()+t.slice(1)}</button>)}
        </div>
      </div>
      <div style={{padding:20}}>
        {tab==="overview"&&(
          <div className="fu">
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:14}}>
              {[["📍",cand.location],["💰",cand.salary],["✉️",cand.email],["📞",cand.phone]].map(([ic,v])=>(
                <div key={ic} className="card" style={{padding:"9px 12px"}}>
                  <div style={{fontSize:10,color:"var(--muted)",textTransform:"uppercase",letterSpacing:".5px",marginBottom:2}}>{ic}</div>
                  <div style={{fontSize:12}}>{v||"—"}</div>
                </div>
              ))}
            </div>
            {cand.linkedinUrl&&(
              <div className="card fla g10 mb12" style={{padding:"9px 12px"}}>
                <LiLogo size={15}/>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontSize:10,color:"var(--muted)",textTransform:"uppercase",letterSpacing:".5px",marginBottom:1}}>LinkedIn</div>
                  <a href={cand.linkedinUrl} target="_blank" rel="noopener noreferrer" style={{fontSize:11,color:"#5BA4E5",textDecoration:"none",display:"block",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{cand.linkedinUrl}</a>
                </div>
              </div>
            )}
            {cl&&<div className="card mb12" style={{padding:"9px 12px"}}><div style={{fontSize:10,color:"var(--muted)",textTransform:"uppercase",letterSpacing:".5px",marginBottom:2}}>🏢 Client</div><div style={{fontSize:13,fontWeight:500}}>{cl.name}</div></div>}
            <div className="mb12">
              <div className="label mb8">Tags</div>
              <div style={{display:"flex",flexWrap:"wrap",gap:5}}>{cand.tags.map(t=><span key={t} className="pill pill-muted">{t}</span>)}</div>
            </div>
            <div><div className="label mb8">Notes</div><div style={{fontSize:13,lineHeight:1.6,opacity:.85}}>{cand.notes||"No notes."}</div></div>
            <button className="btn btn-ghost btn-sm mt16" style={{width:"100%"}} onClick={()=>onLog(cand)}>+ Log Activity</button>
          </div>
        )}
        {tab==="activity"&&(
          <div className="fu">
            {[...cand.activity].reverse().map((a,i)=>(
              <div key={i} className="act-item"><div style={{fontSize:16,flexShrink:0}}>{AICON[a.type]||"📝"}</div><div><div style={{fontSize:13}}>{a.text}</div><div style={{fontSize:11,color:"var(--muted)",marginTop:2}}>{a.date}</div></div></div>
            ))}
            <button className="btn btn-ghost btn-sm mt12" style={{width:"100%"}} onClick={()=>onLog(cand)}>+ Log Activity</button>
          </div>
        )}
        {tab==="stage"&&(
          <div className="fu">
            <div style={{fontSize:12,color:"var(--muted)",marginBottom:12}}>Move to stage:</div>
            <div style={{display:"flex",flexDirection:"column",gap:6}}>
              {STAGES.map(st=>(
                <button key={st} onClick={()=>onUpdate({...cand,stage:st})} style={{
                  padding:"10px 14px",borderRadius:8,textAlign:"left",cursor:"pointer",fontSize:13,
                  border:`1px solid ${cand.stage===st?SCOL[st]:"var(--border)"}`,
                  background:cand.stage===st?`${SCOL[st]}22`:"transparent",
                  color:cand.stage===st?SCOL[st]:"var(--muted)",
                  fontWeight:cand.stage===st?600:400,transition:"all .15s"
                }}>{cand.stage===st?"✓ ":""}{st}</button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Client Panel ───────────────────────────────────────────────────────────
function ClientPanel({ cl, cands, onClose, onLog }) {
  const [tab,setTab]=useState("overview");
  const linked=cands.filter(c=>c.clientId==cl.id);
  const tc=CTCOL[cl.type]||"muted";
  return (
    <div className="panel si">
      <div style={{padding:"20px 20px 0",borderBottom:"1px solid var(--border)",paddingBottom:16}}>
        <div className="flb">
          <div className="fla g12">
            <Avatar name={cl.name} size={44}/>
            <div>
              <div style={{fontWeight:600,fontSize:15}}>{cl.name}</div>
              <div style={{display:"flex",gap:5,marginTop:5}}>
                <span className={`pill pill-${tc}`}>{cl.type}</span>
                <span className={`pill ${cl.status==="Active"?"pill-green":cl.status==="Prospect"?"pill-gold":"pill-muted"}`}>{cl.status}</span>
              </div>
            </div>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={onClose}>✕</button>
        </div>
        <div style={{marginTop:14}} className="tab-bar">
          {["overview","mandates","activity"].map(t=><button key={t} className={`tab-btn${tab===t?" active":""}`} onClick={()=>setTab(t)}>{t[0].toUpperCase()+t.slice(1)}</button>)}
        </div>
      </div>
      <div style={{padding:20}}>
        {tab==="overview"&&(
          <div className="fu">
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:14}}>
              {[["👤 Contact",cl.contact],["📍 Location",cl.location],["✉️ Email",cl.email],["📞 Phone",cl.phone],["💼 AUM",cl.aum],["💰 Fee",cl.fee]].map(([l,v])=>(
                <div key={l} className="card" style={{padding:"9px 12px"}}><div style={{fontSize:10,color:"var(--muted)",textTransform:"uppercase",letterSpacing:".5px",marginBottom:2}}>{l}</div><div style={{fontSize:12}}>{v||"—"}</div></div>
              ))}
            </div>
            <div><div className="label mb8">Notes</div><div style={{fontSize:13,lineHeight:1.6,opacity:.85}}>{cl.notes||"No notes."}</div></div>
            <button className="btn btn-ghost btn-sm mt16" style={{width:"100%"}} onClick={()=>onLog(cl)}>+ Log Activity</button>
          </div>
        )}
        {tab==="mandates"&&(
          <div className="fu">
            <div className="label mb8">Open Roles</div>
            {cl.openRoles.length===0?<div style={{fontSize:13,color:"var(--muted)"}}>No open roles.</div>:cl.openRoles.map((r,i)=><div key={i} className="pill pill-gold mb8" style={{display:"block",width:"fit-content"}}>{r}</div>)}
            <div className="label mb8 mt16">Linked Candidates ({linked.length})</div>
            {linked.length===0?<div style={{fontSize:13,color:"var(--muted)"}}>None linked.</div>:linked.map(c=>(
              <div key={c.id} className="card fla g10 mb8" style={{padding:"9px 12px"}}>
                <Avatar name={c.name} size={28}/>
                <div style={{flex:1}}><div style={{fontSize:13,fontWeight:500}}>{c.name}</div><div style={{fontSize:11,color:"var(--muted)"}}>{c.title}</div></div>
                <span className="pill pill-muted" style={{fontSize:10}}>{c.stage}</span>
              </div>
            ))}
          </div>
        )}
        {tab==="activity"&&(
          <div className="fu">
            {[...cl.activity].reverse().map((a,i)=>(
              <div key={i} className="act-item"><div style={{fontSize:16,flexShrink:0}}>{AICON[a.type]||"📝"}</div><div><div style={{fontSize:13}}>{a.text}</div><div style={{fontSize:11,color:"var(--muted)",marginTop:2}}>{a.date}</div></div></div>
            ))}
            <button className="btn btn-ghost btn-sm mt12" style={{width:"100%"}} onClick={()=>onLog(cl)}>+ Log Activity</button>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Kanban ─────────────────────────────────────────────────────────────────
function Kanban({ cands, onSelect }) {
  return (
    <div style={{display:"flex",gap:10,overflowX:"auto",paddingBottom:12,alignItems:"flex-start"}}>
      {STAGES.map(stage=>{
        const cols=cands.filter(c=>c.stage===stage);
        return (
          <div key={stage} className="kanban-col">
            <div style={{padding:"11px 13px 9px",borderBottom:"1px solid var(--border)",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
              <div className="fla g6"><div style={{width:8,height:8,borderRadius:"50%",background:SCOL[stage]}}/><span style={{fontSize:12,fontWeight:600}}>{stage}</span></div>
              <span className="pill pill-muted" style={{padding:"1px 7px",fontSize:10}}>{cols.length}</span>
            </div>
            <div style={{padding:"0 0 8px"}}>
              {cols.map(c=>(
                <div key={c.id} className="kcard" onClick={()=>onSelect(c)}>
                  <div className="fla g8 mb8"><Avatar name={c.name} size={26}/><div><div style={{fontSize:12,fontWeight:600,lineHeight:1.2}}>{c.name}</div><div style={{fontSize:10,color:"var(--muted)",marginTop:1}}>{c.firm}</div></div></div>
                  <div style={{fontSize:11,color:"var(--muted)",marginBottom:4}}>{c.title}</div>
                  <div className="fla g4" style={{flexWrap:"wrap"}}>
                    {c.tags.slice(0,2).map(t=><span key={t} className="pill pill-muted" style={{fontSize:9,padding:"1px 6px"}}>{t}</span>)}
                    {c.linkedinUrl&&<LiLogo size={11}/>}
                  </div>
                  {c.salary&&<div style={{fontSize:11,color:"var(--gold)",marginTop:5}}>{c.salary}</div>}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── Candidates view ────────────────────────────────────────────────────────
function CandsView({ cands, clients, onAdd, onLI, onSelect }) {
  const [q,setQ]=useState(""); const [sf,setSf]=useState("All"); const [vm,setVm]=useState("table");
  const filtered=useMemo(()=>{
    let r=cands;
    if(q) r=r.filter(c=>`${c.name} ${c.firm} ${c.title} ${c.tags.join(" ")}`.toLowerCase().includes(q.toLowerCase()));
    if(sf!=="All") r=r.filter(c=>c.stage===sf);
    return r;
  },[cands,q,sf]);

  return (
    <div>
      <div className="fla g8 mb16" style={{flexWrap:"wrap"}}>
        <div className="sw" style={{flex:1,minWidth:200}}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          <input placeholder="Search candidates…" value={q} onChange={e=>setQ(e.target.value)}/>
        </div>
        <select value={sf} onChange={e=>setSf(e.target.value)} style={{width:"auto",minWidth:130}}>
          <option>All</option>{STAGES.map(s=><option key={s}>{s}</option>)}
        </select>
        <div className="tab-bar" style={{width:"auto"}}>
          <button className={`tab-btn${vm==="table"?" active":""}`} style={{padding:"6px 14px"}} onClick={()=>setVm("table")}>☰ List</button>
          <button className={`tab-btn${vm==="kanban"?" active":""}`} style={{padding:"6px 14px"}} onClick={()=>setVm("kanban")}>⊞ Board</button>
        </div>
        <button className="btn btn-li btn-sm" onClick={onLI}><LiLogo size={13}/> LinkedIn Import</button>
        <button className="btn btn-gold btn-sm" onClick={onAdd}>+ Add Candidate</button>
      </div>

      {vm==="kanban" ? <Kanban cands={filtered} onSelect={onSelect}/> : (
        <div className="card" style={{overflow:"hidden"}}>
          <table className="tbl">
            <thead><tr><th>Candidate</th><th>Current Role</th><th>Stage</th><th>Comp</th><th>Tags</th><th>Client</th><th>Added</th></tr></thead>
            <tbody>
              {filtered.map(c=>{
                const cl=clients.find(x=>x.id==c.clientId);
                return (
                  <tr key={c.id} style={{cursor:"pointer"}} onClick={()=>onSelect(c)}>
                    <td>
                      <div className="fla g10">
                        <Avatar name={c.name} size={30}/>
                        <div>
                          <div className="fla g6" style={{fontWeight:500,fontSize:13}}>
                            {c.name}
                            {c.linkedinUrl&&<a href={c.linkedinUrl} target="_blank" rel="noopener noreferrer" onClick={e=>e.stopPropagation()} title="LinkedIn"><LiLogo size={12}/></a>}
                          </div>
                          <div style={{fontSize:11,color:"var(--muted)"}}>{c.firm} · {c.location}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{fontSize:12,color:"var(--muted)"}}>{c.title}</td>
                    <td><span className="pill" style={{background:`${SCOL[c.stage]}22`,color:SCOL[c.stage],border:`1px solid ${SCOL[c.stage]}44`,fontSize:11}}>{c.stage}</span></td>
                    <td style={{fontSize:12,color:"var(--gold)"}}>{c.salary}</td>
                    <td><div className="fla g4" style={{flexWrap:"wrap"}}>{c.tags.slice(0,2).map(t=><span key={t} className="pill pill-muted" style={{fontSize:10}}>{t}</span>)}</div></td>
                    <td style={{fontSize:12,color:"var(--muted)"}}>{cl?.name||"—"}</td>
                    <td style={{fontSize:11,color:"var(--muted)"}}>{c.added}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {!filtered.length&&<div style={{padding:30,textAlign:"center",color:"var(--muted)",fontSize:13}}>No candidates match your search.</div>}
        </div>
      )}
    </div>
  );
}

// ── Clients view ───────────────────────────────────────────────────────────
function ClientsView({ clients, cands, onAdd, onSelect }) {
  const [q,setQ]=useState(""); const [sf,setSf]=useState("All");
  const filtered=useMemo(()=>{
    let r=clients;
    if(q) r=r.filter(c=>`${c.name} ${c.contact} ${c.type} ${c.location}`.toLowerCase().includes(q.toLowerCase()));
    if(sf!=="All") r=r.filter(c=>c.status===sf);
    return r;
  },[clients,q,sf]);

  return (
    <div>
      <div className="fla g8 mb16" style={{flexWrap:"wrap"}}>
        <div className="sw" style={{flex:1,minWidth:200}}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          <input placeholder="Search clients…" value={q} onChange={e=>setQ(e.target.value)}/>
        </div>
        <select value={sf} onChange={e=>setSf(e.target.value)} style={{width:"auto",minWidth:130}}>
          <option>All</option>{["Active","Prospect","On Hold","Closed"].map(s=><option key={s}>{s}</option>)}
        </select>
        <button className="btn btn-gold btn-sm" onClick={onAdd}>+ Add Client</button>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))",gap:12}}>
        {filtered.map(cl=>{
          const linked=cands.filter(c=>c.clientId==cl.id);
          const tc=CTCOL[cl.type]||"muted";
          return (
            <div key={cl.id} className="card" style={{padding:"16px 18px",cursor:"pointer",transition:"border-color .15s"}}
              onClick={()=>onSelect(cl)}
              onMouseEnter={e=>e.currentTarget.style.borderColor="rgba(201,168,76,.4)"}
              onMouseLeave={e=>e.currentTarget.style.borderColor="var(--border)"}
            >
              <div className="fla g12">
                <Avatar name={cl.name} size={40}/>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontWeight:600,fontSize:14,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{cl.name}</div>
                  <div className="fla g5 mt8" style={{flexWrap:"wrap"}}>
                    <span className={`pill pill-${tc}`} style={{fontSize:10}}>{cl.type}</span>
                    <span className={`pill ${cl.status==="Active"?"pill-green":cl.status==="Prospect"?"pill-gold":"pill-muted"}`} style={{fontSize:10}}>{cl.status}</span>
                  </div>
                </div>
              </div>
              <div style={{marginTop:12,display:"grid",gridTemplateColumns:"1fr 1fr",gap:5}}>
                <div style={{fontSize:11,color:"var(--muted)"}}>👤 {cl.contact}</div>
                <div style={{fontSize:11,color:"var(--muted)"}}>📍 {cl.location}</div>
                <div style={{fontSize:11,color:"var(--gold)"}}>💼 {cl.aum}</div>
                <div style={{fontSize:11,color:"var(--muted)"}}>🎯 {cl.openRoles.length} open roles</div>
              </div>
              {linked.length>0&&<div style={{marginTop:10,paddingTop:10,borderTop:"1px solid var(--border)",fontSize:11,color:"var(--muted)"}}>{linked.length} candidate{linked.length!==1?"s":""} · {linked.filter(c=>c.stage==="Placed").length} placed</div>}
            </div>
          );
        })}
      </div>
      {!filtered.length&&<div style={{textAlign:"center",color:"var(--muted)",fontSize:13,padding:30}}>No clients found.</div>}
    </div>
  );
}

// ── Activity feed ──────────────────────────────────────────────────────────
function ActivityFeed({ acts }) {
  return (
    <div className="card" style={{padding:"0 0 4px"}}>
      <div style={{padding:"15px 20px",borderBottom:"1px solid var(--border)"}}>
        <div style={{fontSize:13,fontWeight:600}}>Team Activity Feed</div>
        <div style={{fontSize:11,color:"var(--muted)",marginTop:2}}>All recent actions</div>
      </div>
      {acts.map(a=>(
        <div key={a.id} className="fla g14" style={{padding:"13px 20px",borderBottom:"1px solid rgba(201,168,76,.07)",alignItems:"flex-start"}}>
          <div style={{fontSize:20,flexShrink:0,marginTop:1}}>{AICON[a.type]||"📝"}</div>
          <div style={{flex:1}}>
            <div style={{fontSize:13}}>{a.text}</div>
            <div className="fla g10 mt8">
              <span className="pill pill-muted" style={{fontSize:10}}>{a.ref}</span>
              <span style={{fontSize:11,color:"var(--muted)"}}>{a.date}</span>
              <span style={{fontSize:11,color:"var(--muted)"}}>by {a.user}</span>
            </div>
          </div>
          <span className="pill pill-muted" style={{fontSize:10,flexShrink:0}}>{a.type}</span>
        </div>
      ))}
    </div>
  );
}

// ── Dashboard ──────────────────────────────────────────────────────────────
function Dashboard({ cands, clients, acts, onNav }) {
  const placed=cands.filter(c=>c.stage==="Placed").length;
  const inOffer=cands.filter(c=>c.stage==="Offer").length;
  const pipeline=cands.filter(c=>!["Placed","Archived"].includes(c.stage)).length;
  const withLi=cands.filter(c=>c.linkedinUrl).length;

  return (
    <div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(155px,1fr))",gap:10,marginBottom:20}}>
        {[
          {num:cands.length,lbl:"Total Candidates",d:"↑ 3 this week",dc:"var(--green)"},
          {num:pipeline,lbl:"Active Pipeline",d:`${inOffer} in offer`,dc:"var(--gold)"},
          {num:placed,lbl:"Placed YTD",d:"↑ 1 this month",dc:"var(--green)"},
          {num:clients.filter(c=>c.status==="Active").length,lbl:"Active Clients",d:`${clients.filter(c=>c.status==="Prospect").length} prospects`,dc:"var(--blue)"},
          {num:withLi,lbl:"LinkedIn Linked",d:`${cands.length-withLi} without profile`,dc:"#5BA4E5"},
        ].map((s,i)=>(
          <div key={i} className="card stat-card">
            <div className="stat-num">{s.num}</div>
            <div className="stat-lbl">{s.lbl}</div>
            <div className="stat-delta" style={{color:s.dc}}>{s.d}</div>
          </div>
        ))}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
        <div className="card" style={{padding:"16px 18px"}}>
          <div style={{fontSize:13,fontWeight:600,marginBottom:14}}>Pipeline by Stage</div>
          {STAGES.slice(0,-1).map(st=>{
            const cnt=cands.filter(c=>c.stage===st).length;
            const pct=cands.length?Math.round(cnt/cands.length*100):0;
            return (
              <div key={st} style={{marginBottom:9}}>
                <div className="flb" style={{fontSize:11,marginBottom:3}}><span style={{color:"var(--muted)"}}>{st}</span><span>{cnt}</span></div>
                <div style={{height:4,background:"rgba(255,255,255,.06)",borderRadius:2}}><div style={{height:"100%",width:`${pct}%`,background:SCOL[st],borderRadius:2,transition:"width .4s"}}/></div>
              </div>
            );
          })}
        </div>
        <div className="card" style={{padding:"16px 18px"}}>
          <div className="flb mb16">
            <div style={{fontSize:13,fontWeight:600}}>Recent Activity</div>
            <button className="btn btn-ghost btn-sm" onClick={()=>onNav("activity")}>View All</button>
          </div>
          {acts.slice(0,5).map(a=>(
            <div key={a.id} className="act-item" style={{padding:"8px 0"}}>
              <div style={{fontSize:14,flexShrink:0}}>{AICON[a.type]||"📝"}</div>
              <div><div style={{fontSize:12,lineHeight:1.3}}>{a.text}</div><div style={{fontSize:10,color:"var(--muted)",marginTop:2}}>{a.date} · {a.user}</div></div>
            </div>
          ))}
        </div>
        <div className="card" style={{padding:"16px 18px"}}>
          <div style={{fontSize:13,fontWeight:600,marginBottom:14}}>Active Clients</div>
          {clients.filter(c=>c.status==="Active").slice(0,4).map(c=>(
            <div key={c.id} className="fla g10 mb10">
              <Avatar name={c.name} size={28}/>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontSize:12,fontWeight:500,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{c.name}</div>
                <div style={{fontSize:10,color:"var(--muted)"}}>AUM {c.aum} · {c.openRoles.length} open</div>
              </div>
              <span className="pill pill-green" style={{fontSize:10}}>Active</span>
            </div>
          ))}
        </div>
        <div className="card" style={{padding:"16px 18px"}}>
          <div style={{fontSize:13,fontWeight:600,marginBottom:14}}>Quick Insights</div>
          {[
            {lbl:"Candidates in Offer Stage",val:inOffer,c:"var(--green)"},
            {lbl:"Candidates Interviewing",val:cands.filter(c=>c.stage==="Interviewing").length,c:"var(--blue)"},
            {lbl:"Candidates Submitted",val:cands.filter(c=>c.stage==="Client Submitted").length,c:"var(--gold)"},
            {lbl:"New (Sourced)",val:cands.filter(c=>c.stage==="Sourced").length,c:"var(--muted)"},
            {lbl:"Candidates w/ LinkedIn",val:withLi,c:"#5BA4E5"},
          ].map((r,i)=>(
            <div key={i} className="flb" style={{padding:"7px 0",borderBottom:"1px solid rgba(201,168,76,.07)",fontSize:12}}>
              <span style={{color:"var(--muted)"}}>{r.lbl}</span>
              <span style={{color:r.c,fontWeight:600}}>{r.val}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── App ────────────────────────────────────────────────────────────────────
export default function App() {
  const [view,setView]=useState("dashboard");
  const [cands,setCands]=useState(SEED_C);
  const [clients,setClients]=useState(SEED_CL);
  const [acts,setActs]=useState(SEED_A);
  const [selCand,setSelCand]=useState(null);
  const [selClient,setSelClient]=useState(null);
  const [showAddC,setShowAddC]=useState(false);
  const [showAddCl,setShowAddCl]=useState(false);
  const [showLI,setShowLI]=useState(false);
  const [logTarget,setLogTarget]=useState(null);
  const [toast,setToast]=useState(null);

  const showToast=msg=>{setToast(msg);setTimeout(()=>setToast(null),4000);};

  const addCand=c=>{setCands(p=>[c,...p]);setActs(p=>[{id:uid(),type:"note",text:`Candidate added: ${c.name}`,ref:c.name,date:tod(),user:"You"},...p]);};
  const addClient=c=>{setClients(p=>[c,...p]);setActs(p=>[{id:uid(),type:"note",text:`Client added: ${c.name}`,ref:c.name,date:tod(),user:"You"},...p]);};

  const updateCand=u=>{setCands(p=>p.map(c=>c.id===u.id?u:c));setSelCand(u);};

  const logCand=(id,e)=>{
    setCands(p=>p.map(c=>c.id===id?{...c,activity:[...c.activity,e]}:c));
    setActs(p=>[{id:uid(),...e,ref:cands.find(c=>c.id===id)?.name||"",user:"You"},...p]);
    if(selCand?.id===id) setSelCand(p=>({...p,activity:[...p.activity,e]}));
  };
  const logClient=(id,e)=>{
    setClients(p=>p.map(c=>c.id===id?{...c,activity:[...c.activity,e]}:c));
    setActs(p=>[{id:uid(),...e,ref:clients.find(c=>c.id===id)?.name||"",user:"You"},...p]);
    if(selClient?.id===id) setSelClient(p=>({...p,activity:[...p.activity,e]}));
  };

  const handleLIImport=list=>{
    list.forEach(c=>addCand(c));
    setActs(p=>[{id:uid(),type:"import",text:`${list.length} candidate${list.length!==1?"s":""} imported from LinkedIn`,ref:"LinkedIn Import",date:tod(),user:"You"},...p]);
    showToast(`✓ ${list.length} candidate${list.length!==1?"s":""} imported from LinkedIn`);
  };

  const nav=v=>{setView(v);setSelCand(null);setSelClient(null);};
  const panelOpen=selCand||selClient;

  const VIEWS=[{id:"dashboard",label:"Dashboard"},{id:"candidates",label:"Candidates"},{id:"clients",label:"Clients"},{id:"activity",label:"Activity"}];

  return (
    <div style={{minHeight:"100vh",background:"var(--navy)"}}>
      <style>{STYLES}</style>

      {/* Toast */}
      {toast&&(
        <div style={{position:"fixed",bottom:24,left:"50%",transform:"translateX(-50%)",zIndex:200,
          background:"var(--navy3)",border:"1px solid var(--border)",borderRadius:10,
          padding:"11px 20px",fontSize:13,color:"#5FD49A",fontWeight:500,
          display:"flex",alignItems:"center",gap:8,boxShadow:"0 8px 24px rgba(0,0,0,.4)"}}>
          <LiLogo size={13}/> {toast}
        </div>
      )}

      {/* Header */}
      <div style={{background:"rgba(11,22,40,.95)",borderBottom:"1px solid var(--border)",backdropFilter:"blur(12px)",position:"sticky",top:0,zIndex:40,display:"flex",alignItems:"center",padding:"0 20px",height:54,gap:0}}>
        <div className="fla g10" style={{marginRight:24}}>
          <div style={{width:28,height:28,borderRadius:7,background:"linear-gradient(135deg,var(--gold),#8B6914)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:14}}>⬡</div>
          <div>
            <div className="serif" style={{fontSize:14,color:"var(--gold)",letterSpacing:".3px",lineHeight:1}}>Apex</div>
            <div style={{fontSize:9,color:"var(--muted)",letterSpacing:"1.5px",textTransform:"uppercase"}}>Recruiting</div>
          </div>
        </div>
        <nav className="fla g2">
          {VIEWS.map(v=><button key={v.id} className={`nav-item${view===v.id?" active":""}`} onClick={()=>nav(v.id)}>{v.label}</button>)}
        </nav>
        <button className="btn btn-li btn-sm" style={{marginLeft:14}} onClick={()=>setShowLI(true)}><LiLogo size={13}/> LinkedIn</button>
        <div className="fla g8" style={{marginLeft:"auto"}}>
          <div style={{fontSize:11,color:"var(--muted)"}}>Financial Services Division</div>
          <Avatar name="Team User" size={28}/>
        </div>
      </div>

      {/* Main */}
      <div style={{padding:"24px 20px",maxWidth:1400,margin:"0 auto",paddingRight:panelOpen?"444px":"20px",transition:"padding-right .25s"}}>
        <div className="flb mb20">
          <div>
            <h1 className="serif" style={{fontSize:26,color:"var(--cream)",letterSpacing:"-.3px"}}>
              {view==="dashboard"?"Overview":view==="candidates"?"Candidates":view==="clients"?"Clients":"Activity Feed"}
            </h1>
            <div style={{fontSize:12,color:"var(--muted)",marginTop:3}}>
              {view==="dashboard"&&`${cands.length} candidates · ${clients.filter(c=>c.status==="Active").length} active clients`}
              {view==="candidates"&&`${cands.length} candidates · ${STAGES.length-1} pipeline stages`}
              {view==="clients"&&`${clients.length} client accounts`}
              {view==="activity"&&`${acts.length} logged activities`}
            </div>
          </div>
          <div className="fla g8">
            {view==="candidates"&&<button className="btn btn-gold btn-sm" onClick={()=>setShowAddC(true)}>+ Add Candidate</button>}
            {view==="clients"&&<button className="btn btn-gold btn-sm" onClick={()=>setShowAddCl(true)}>+ Add Client</button>}
          </div>
        </div>

        {view==="dashboard"&&<Dashboard cands={cands} clients={clients} acts={acts} onNav={nav}/>}
        {view==="candidates"&&<CandsView cands={cands} clients={clients} onAdd={()=>setShowAddC(true)} onLI={()=>setShowLI(true)} onSelect={c=>{setSelCand(c);setSelClient(null);}}/>}
        {view==="clients"&&<ClientsView clients={clients} cands={cands} onAdd={()=>setShowAddCl(true)} onSelect={c=>{setSelClient(c);setSelCand(null);}}/>}
        {view==="activity"&&<ActivityFeed acts={acts}/>}
      </div>

      {/* Side panels */}
      {selCand&&<CandPanel cand={selCand} clients={clients} onClose={()=>setSelCand(null)} onUpdate={updateCand} onLog={e=>setLogTarget({entity:e,kind:"cand"})}/>}
      {selClient&&<ClientPanel cl={selClient} cands={cands} onClose={()=>setSelClient(null)} onLog={e=>setLogTarget({entity:e,kind:"client"})}/>}

      {/* Modals */}
      {showAddC&&<AddCandModal onClose={()=>setShowAddC(false)} onSave={addCand} clients={clients} pre={{}}/>}
      {showAddCl&&<AddClientModal onClose={()=>setShowAddCl(false)} onSave={addClient}/>}
      {showLI&&<LinkedInModal onClose={()=>setShowLI(false)} onImport={handleLIImport}/>}
      {logTarget&&(
        <LogModal entity={logTarget.entity} onClose={()=>setLogTarget(null)}
          onSave={(id,e)=>{ logTarget.kind==="cand"?logCand(id,e):logClient(id,e); setLogTarget(null); }}/>
      )}
    </div>
  );
}
