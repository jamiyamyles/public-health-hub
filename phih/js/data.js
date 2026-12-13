/* ===== DATA LAYER: swap these objects for API/database responses later ===== */
const DATA = {
  nav: [["home","Home"],["diseases","Disease Explorer"],["household","Household Preparedness"],["community","Community Actions"],["about","About & Sources"]],
  snapshot: [
    {title:"Respiratory Activity", value:"--", note:"Overall respiratory illness activity in Minnesota.", period:"Reporting period: not yet connected"},
    {title:"Hospitalizations", value:"--", note:"Hospital admissions linked to tracked respiratory illnesses.", period:"Reporting period: not yet connected"},
    {title:"Disease Trends", value:"--", note:"Whether activity is rising, steady or falling.", period:"Reporting period: not yet connected"},
    {title:"Geographic Coverage", value:"--", note:"Areas of Minnesota the data currently covers.", period:"Reporting period: not yet connected"}
  ],
  viz: [
    {id:"activity", title:"Disease Activity Over Time", what:"Shows how reported activity for one illness changes week to week.", slot:"Power BI embed: activity trend", type:"line", controls:true},
    {id:"compare", title:"Disease Comparison", what:"Compares respiratory illness indicators side by side, including ARI (acute respiratory illness), a broad surveillance indicator rather than a single disease.", slot:"Power BI embed: indicator comparison", type:"bars"},
    {id:"geo", title:"Geographic Activity", what:"Will show activity across Minnesota regions. County-level views will appear only if the data supports them.", slot:"Power BI embed: Minnesota regional map", type:"map"}
  ],
  periods:["Last 4 weeks","Last 12 weeks","Last 52 weeks"],
  /* Power BI: paste a report URL per disease id. Empty = placeholder shows. Example: powerbi.rsv = {embedUrl:"https://app.powerbi.com/view?r=...", title:"RSV activity"} */
  powerbi: {covid19:{},influenza:{},rsv:{},norovirus:{},hfmd:{},pneumonia:{}},
  diseases: [
    {id:"covid19",name:"COVID-19",abbr:"C19",cat:"Respiratory",color:"#13304b",desc:"A respiratory illness caused by the SARS-CoV-2 virus, ranging from mild to severe."},
    {id:"influenza",name:"Influenza",abbr:"Flu",cat:"Respiratory",color:"#0e7c86",desc:"A contagious seasonal respiratory illness that often causes fever, aches and cough."},
    {id:"rsv",name:"RSV",abbr:"RSV",cat:"Respiratory",color:"#4f8a67",desc:"Respiratory syncytial virus. Usually cold-like, but can be serious for infants and older adults."},
    {id:"norovirus",name:"Norovirus",abbr:"Noro",cat:"Gastrointestinal",color:"#2f6f8f",desc:"A highly contagious stomach illness causing vomiting and diarrhea."},
    {id:"hfmd",name:"Hand-Foot-and-Mouth Disease",abbr:"HFMD",cat:"Viral, common in children",color:"#5b7f3f",desc:"A viral illness with mouth sores and a skin rash, most common in young children."},
    {id:"pneumonia",name:"Pneumonia",abbr:"Pna",cat:"Lung infection",color:"#3a4f7a",desc:"An infection that inflames the lungs. It can follow other respiratory illnesses."}
  ],
  /* One fully developed example. Other diseases render the same template with empty fields. */
  detail: {
    rsv: {
      label:"Illustrative educational content. Pending medical review.",
      overview:"RSV is a common respiratory virus. Most people recover in a week or two, but it can cause serious breathing problems in young infants and older adults.",
      spread:["Droplets from coughing and sneezing","Direct contact, such as kissing a child’s face","Touching contaminated surfaces, then the face"],
      symptoms:["Runny nose","Cough","Fever","Wheezing","Decreased appetite"],
      incubation:"Symptoms commonly begin several days after exposure. Confirm exact ranges with CDC or MDH before publishing.",
      risk:["Infants, especially young babies","Adults 60 and older","People with chronic heart or lung conditions","People with weakened immune systems"],
      activity:{stats:[["Reported activity","--"],["Trend","--"],["Hospitalizations","--"]],period:"Not yet connected",source:"Source to be connected (MDH / CDC)",updated:"Not yet available"},
      household:[
        {t:"Children and Infants",d:"Babies can have trouble feeding or sleeping while congested. Caregivers may need extra time for feeding, comfort and monitoring."},
        {t:"Older Adults",d:"Older relatives may need help with errands, medication routines or reaching care. Visits may need planning around illness."},
        {t:"Household Transmission",d:"RSV can pass between family members sharing space, toys and surfaces. Handwashing and cleaning shared items help reduce spread."},
        {t:"Daily Routine Disruptions",d:"Illness can mean missed school or childcare days and changes to work schedules. Planning backup care ahead can ease the strain."}
      ],
      help:["Medically reviewed warning signs will be added here.","Link to official guidance on when to seek care."],
      resources:[["CDC: RSV","https://www.cdc.gov/rsv/"],["Minnesota Department of Health: Diseases A–Z","https://www.health.state.mn.us/diseases/"]]
    }
  },
  actions:[
    {t:"Prevent Transmission",d:"Wash hands often, cover coughs and stay home when sick.",icon:"shield",href:"https://www.cdc.gov/rsv/prevention/",ext:true,cta:"CDC prevention guidance"},
    {t:"Prepare Your Household",d:"Plan supplies, care contacts and backup childcare or work coverage.",icon:"home",href:"#household",cta:"Household Preparedness"},
    {t:"Share Trusted Information",d:"Pass along official sources, not rumors, to family and neighbors.",icon:"share",href:"#community",cta:"Community Actions"}
  ],
  stubs:{
    household:{title:"Household Preparedness",items:["Household Readiness (with interactive checklist)","Preventing the Spread of Illness","Caring for Someone Who Is Sick","Finding Healthcare and Community Support"]},
    community:{title:"Community Actions",items:["Community Health Insights and data limitations","Action suggestions for families, schools, childcare providers and community organizations","Printable resources and a planning checklist"]},
    about:{title:"About & Sources",items:["Purpose and Minnesota-first focus","Data sources, reporting periods and update dates","Data limitations and medical disclaimer"]}
  }
};
