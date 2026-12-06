/* JFA Digital Shop v0.0 — demo interactions; no backend or live transactions */
(() => {
  const products = [
    {id:"JFA-SAMPLE-001",name:"Digital Starter Pack",category:"Digital",description:"Sample catalogue item for layout testing.",status:"Sample"},
    {id:"JFA-SAMPLE-002",name:"Creative Asset Bundle",category:"Assets",description:"Placeholder for downloadable creative resources.",status:"Sample"},
    {id:"JFA-SAMPLE-003",name:"Business Support Session",category:"Services",description:"Placeholder for a service listing and enquiry.",status:"Sample"}
  ];
  const grid = document.querySelector("#productGrid");
  const search = document.querySelector("#productSearch");
  const filter = document.querySelector("#categoryFilter");
  function render(){
    if(!grid) return;
    const q=(search?.value||"").trim().toLowerCase();
    const cat=filter?.value||"all";
    const shown=products.filter(p=>(cat==="all"||p.category===cat)&&(`${p.name} ${p.description} ${p.category}`.toLowerCase().includes(q)));
    grid.innerHTML=shown.map(p=>`<article class="card"><span class="tag">${p.category}</span><h3>${p.name}</h3><p class="muted">${p.description}</p><small>${p.id} · ${p.status}</small></article>`).join("") || '<p class="muted">No sample items match your search.</p>';
  }
  search?.addEventListener("input",render);
  filter?.addEventListener("change",render);
  render();

  const form=document.querySelector("#contactForm");
  const status=document.querySelector("#formStatus");
  form?.addEventListener("submit",e=>{
    e.preventDefault();
    const data=new FormData(form);
    const name=String(data.get("name")||"").trim();
    const email=String(data.get("email")||"").trim();
    const message=String(data.get("message")||"").trim();
    if(!name||!email||!message){status.textContent="Please complete all fields.";return;}
    status.textContent="Demo only: your message has been validated in this browser but has not been sent. Add an authorised communication provider during implementation.";
    form.reset();
  });
  const year=document.querySelector("#year");
  if(year) year.textContent=new Date().getFullYear();
})();
