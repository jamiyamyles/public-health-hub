/* ===== ROUTER ===== */
function route(){
  const h = (location.hash||"#home").slice(1);
  let view, cur = h;
  if(h==="home") view=Home();
  else if(h==="diseases") view=Diseases();
  else if(h.startsWith("disease-")){view=Detail(h.slice(8));cur="diseases";}
  else if(DATA.stubs[h]) view=Stub(h);
  else {view=Home();cur="home";}
  $("#app").innerHTML = view;
  $("#nav").innerHTML = DATA.nav.map(n=>`<a href="#${n[0]}" ${n[0]===cur?'aria-current="page"':''}>${n[1]}</a>`).join("");
  document.title = "Public Health Intelligence Hub";
  window.scrollTo(0,0);
  const vd=$("#vz-d"), vp=$("#vz-p");
  if(vd){const upd=()=>{$("#viz-activity .cap").textContent=`Selected: ${vd.value}, ${vp.value}. Power BI embed: activity trend. No data connected.`};vd.onchange=vp.onchange=upd;}
  closeMenu();
}
function closeMenu(){$("header").classList.remove("open");$("#menu").setAttribute("aria-expanded","false")}
$("#menu").onclick=()=>{const o=$("header").classList.toggle("open");$("#menu").setAttribute("aria-expanded",o)};
$("#q").addEventListener("input",()=>{
  const h=location.hash.slice(1);
  if(h!=="home"&&h!=="diseases"&&h!==""){location.hash="#diseases";return}
  const g=$("#dgrid"); if(g) g.innerHTML=explorer();
});
addEventListener("hashchange",route);
route();
