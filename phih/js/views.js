/* ===== VIEWS ===== */
function explorer(){
  const q = $("#q").value.trim().toLowerCase();
  const list = DATA.diseases.filter(d => !q || (d.name+" "+d.cat+" "+d.desc).toLowerCase().includes(q));
  return list.length ? list.map(DiseaseCard).join("") : `<div class="empty" style="grid-column:1/-1">No illness matches “${q.replace(/[<>&]/g,"")}”. Try a different name, such as flu or RSV.</div>`;
}
function Home(){
  return `<div class="hero"><div class="wrap"><h1>Understand What’s Happening. Know What to Do Next.</h1><p>Explore infectious disease trends, understand how illnesses affect households, and access practical health information for your community.</p><div class="btns"><a class="btn p" href="#diseases">Explore Diseases</a><a class="btn s" href="#community">View Community Actions</a></div></div></div>`
  + Section("Current public health snapshot",`<div class="grid g4">${DATA.snapshot.map(StatCard).join("")}</div>`,"Values show “--” until real data sources are connected.")
  + Section("Disease activity and trends",`<div class="grid g2">${DATA.viz.map(VizContainer).join("")}</div>`,"Each container below is reserved for a future Power BI report.")
  + Section("Disease Explorer",`<div class="grid g3" id="dgrid">${explorer()}</div>`,"Choose an illness to learn how it spreads, who is most affected and what you can do.");
}
function Diseases(){return Section("Disease Explorer",`<div class="grid g3" id="dgrid">${explorer()}</div><p class="meta" style="margin-top:16px">ARI (acute respiratory illness) is tracked as a broad respiratory indicator in the trend charts. It is not listed as a single disease.</p>`,"Search by name in the top bar, or browse below.");}
function Detail(id){
  const d = DATA.diseases.find(x=>x.id===id); if(!d) return Section("Illness not found",`<a class="btn d" href="#diseases">Back to Disease Explorer</a>`);
  const x = DATA.detail[id];
  const empty = `<p class="meta">Content for this section has not been added yet.</p>`;
  const o = x ? `<div class="grid g2"><div class="card"><h3>Overview</h3><p>${x.overview}</p><h3>How it spreads</h3>${List(x.spread)}</div><div class="card"><h3>Common symptoms</h3>${List(x.symptoms)}<h3 style="margin-top:12px">Incubation</h3><p>${x.incubation}</p><h3>Higher-risk groups</h3>${List(x.risk)}</div></div>` : `<div class="card">${empty}</div>`;
  const a = x ? `<div class="card"><div class="grid g3" style="margin-bottom:16px">${x.activity.stats.map(s=>`<div class="stat"><small>${s[0]}</small><div class="v">${s[1]}</div></div>`).join("")}</div>${Source(x.activity.source,x.activity.updated)}<p class="meta">Reporting period: ${x.activity.period}</p><p class="meta">The graph for this illness is at the top of the page.</p></div>` : `<div class="card">${empty}</div>`;
  const h = x ? `<div class="grid g2">${x.household.map(c=>`<article class="card"><h3>${c.t}</h3><p>${c.d}</p></article>`).join("")}</div><p class="meta" style="margin-top:10px">These cards describe general effects. They do not predict what will happen to any one person.</p>` : `<div class="card">${empty}</div>`;
  return `<section><div class="wrap"><a class="crumb" href="#diseases">Back to Disease Explorer</a><div style="display:flex;gap:14px;align-items:center;margin:10px 0"><div class="badge" style="background:${d.color}" aria-hidden="true">${d.abbr}</div><div><span class="tag">${d.cat}</span>${x?`<span class="ph">${x.label}</span>`:`<span class="ph">Template only</span>`}<h1 style="margin-top:6px">${d.name}</h1></div></div><p class="lead">${d.desc}</p></div></section>`
  + HeroGraph(d) + Section("Disease overview",o) + Section("Current disease activity",a)
  + Section("Household impact",h,"How this illness can touch family life, caregiving, school and work.")
  + `<section><div class="wrap"><div class="band"><h2>Three things you can do</h2><div class="grid g3" style="margin-top:14px">${DATA.actions.map(ActionCard).join("")}</div></div></div></section>`
  + Section("When to seek additional help",`<div class="notice">${x?x.help.join("<br>"):"Warning signs will be added after medical review."}<br><strong>This site does not diagnose illness.</strong> For emergencies, call 911.</div>`)
  + Section("Trusted resources",`<div class="card res">${x?x.resources.map(r=>`<a href="${r[1]}" target="_blank" rel="noopener noreferrer">${r[0]}</a>`).join(""):empty}</div>`);
}
function Stub(k){const s=DATA.stubs[k];return Section(s.title,`<div class="card"><span class="ph">Next milestone</span><p style="margin-top:10px">This page is planned after the homepage and disease pages are working. It will include:</p>${List(s.items)}<div class="btns"><a class="btn d" href="#home">Back to Home</a></div></div>`);}
