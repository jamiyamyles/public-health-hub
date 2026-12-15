/* ===== COMPONENTS ===== */
const $ = s => document.querySelector(s);
const ICON = {
  shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
  home:'<path d="M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6"/>',
  share:'<circle cx="6" cy="12" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><path d="M8.6 10.6l6.8-3.2M8.6 13.4l6.8 3.2"/>'
};
const StatCard = s => `<article class="card stat"><h3>${s.title}</h3><div class="v" aria-label="Placeholder value">${s.value}</div><p>${s.note}</p><small>${s.period}</small><br><span class="ph">Placeholder</span></article>`;
const Source = (src,upd) => `<p class="meta">Data source: ${src}<br>Last updated: ${upd}</p>`;
function VizSvg(type){
  const ax='<path d="M10 10v100h280" stroke="currentColor" stroke-opacity=".35" fill="none"/>';
  if(type==="line") return `<svg viewBox="0 0 300 120" role="img" aria-label="Empty line chart placeholder">${ax}<path d="M10 80C60 70 90 40 140 60S220 90 290 50" stroke="currentColor" stroke-opacity=".25" stroke-dasharray="5 5" fill="none"/></svg>`;
  if(type==="bars") return `<svg viewBox="0 0 300 120" role="img" aria-label="Empty bar chart placeholder">${ax}${[40,70,50,85,60].map((h,i)=>`<rect x="${30+i*52}" y="${110-h}" width="30" height="${h}" fill="none" stroke="currentColor" stroke-opacity=".3" stroke-dasharray="4 4"/>`).join("")}</svg>`;
  return `<svg viewBox="0 0 300 120" role="img" aria-label="Minnesota map placeholder"><path d="M110 8h70l6 20 22 6-10 24 8 30-26 18-12 8H128l-8-30-22-6 6-34-4-24z" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-dasharray="5 5"/></svg>`;
}
function VizContainer(v){
  const ctrls = v.controls ? `<div class="ctrl"><label>Disease<select id="vz-d">${DATA.diseases.map(d=>`<option>${d.name}</option>`).join("")}</select></label><label>Reporting period<select id="vz-p">${DATA.periods.map(p=>`<option>${p}</option>`).join("")}</select></label></div>` : "";
  return `<article class="card" id="viz-${v.id}"><h3>${v.title}</h3><p class="meta">${v.what}</p>${ctrls}<div class="viz" data-powerbi-slot="${v.id}">${VizSvg(v.type)}<div class="slot"><span class="ph">Placeholder</span><br><span class="cap">${v.slot}. No data connected.</span></div></div></article>`;
}
const DiseaseCard = d => `<article class="card dcard"><div class="badge" style="background:${d.color}" aria-hidden="true">${d.abbr}</div><span class="cat">${d.cat}</span><h3>${d.name}</h3><p>${d.desc}</p><a class="btn d" href="#disease-${d.id}" aria-label="View details for ${d.name}">View Details</a></article>`;
const ActionCard = a => `<article class="card act"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[a.icon]}</svg><h3>${a.t}</h3><p>${a.d}</p><a href="${a.href}" ${a.ext?'target="_blank" rel="noopener noreferrer"':''}>${a.cta}</a></article>`;
const Section = (title,body,lead) => `<section><div class="wrap"><h2>${title}</h2>${lead?`<p class="lead">${lead}</p>`:""}${body}</div></section>`;
const List = a => `<ul class="tight">${a.map(i=>`<li>${i}</li>`).join("")}</ul>`;

function copySnippet(id){
  const t=document.getElementById('snip-'+id).textContent,b=document.getElementById('cp-'+id);
  const done=m=>{b.textContent=m;setTimeout(()=>b.textContent='Copy snippet',1800)};
  try{navigator.clipboard.writeText(t).then(()=>done('Copied'),()=>done('Select and copy manually'))}catch(e){done('Select and copy manually')}
}
function HeroGraph(d){
  const cfg=(DATA.powerbi[d.id]||{}), slot='disease-'+d.id+'-top';
  const snippet=`DATA.powerbi.${d.id} = {\n  embedUrl: "PASTE_POWER_BI_REPORT_URL",\n  title: "${d.name} activity"\n};`;
  const body=cfg.embedUrl
    ? `<iframe title="${cfg.title||d.name+' activity'}" src="${cfg.embedUrl}" style="width:100%;height:440px;border:0;border-radius:10px" allowfullscreen loading="lazy"></iframe>`
    : `<div class="viz" style="min-height:340px" data-powerbi-slot="${slot}">${VizSvg('line')}<div class="slot"><span class="ph">Placeholder</span><br>Graph slot for ${d.name}. No Power BI report connected yet.</div></div>`;
  return `<section style="padding-top:0"><div class="wrap"><div class="card"><h2 style="font-size:1.3rem">${d.name} activity graph</h2>${body}<details style="margin-top:12px"><summary style="cursor:pointer;font-weight:600">Connection details</summary><p class="meta" style="margin-top:8px">Slot ID: <code>${slot}</code>. Suggested size: full width, 440px tall. To connect, publish the report in Power BI, copy its link, and put it in the <code>DATA.powerbi</code> block near the top of this file:</p><pre id="snip-${d.id}" style="background:var(--bg);border:1px solid var(--line);border-radius:8px;padding:10px;overflow-x:auto;font-size:.82rem">${snippet}</pre><button class="btn d" id="cp-${d.id}" onclick="copySnippet('${d.id}')" style="font-size:.85rem;padding:7px 12px">Copy snippet</button></details></div></div></section>`;
}
