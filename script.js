// DT Digital site content. Update these arrays to add or edit projects and resources.
// Replace YOUR_FORM_ID with the endpoint ID from your Formspree form.
const FORMSPREE_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID";

const projects = [
  {name:"Create MY CV",type:"CV builder",glyph:"CV",description:"Create and customize a professional CV with editable templates and PDF export.",url:"https://createmycv.vercel.app/",code:""},
  {name:"MyEasyBill",type:"Restaurant billing",glyph:"₨",description:"A lightweight restaurant billing and order management app for everyday operations.",url:"https://myeasybill.vercel.app/",code:"https://github.com/dipesh-timilsina/RestaurantBilling"},
  {name:"BuyList",type:"Shopping list app",glyph:"✓",description:"An offline-first shopping list for organizing items, budgets and shared lists.",url:"https://yourbuylist.vercel.app/",code:"https://github.com/dipesh-timilsina/BuyList"},
  {name:"MyAppointment",type:"Appointment scheduler",glyph:"◷",description:"A clinic appointment platform with patient booking and administration features.",url:"https://appointmentscheduler.ethiodeploy.app/",code:"https://github.com/dipesh-timilsina/AppointmentScheduler"},
  {name:"SyncText",type:"Real-time collaboration",glyph:"↔",description:"A shared-room experience for exchanging text and files in real time.",url:"https://synctext.vercel.app/",code:"https://github.com/dipesh-timilsina/LiveText"},
  {name:"Personal Portfolio",type:"Portfolio website",glyph:"DT",description:"A personal portfolio showcasing projects, skills and digital work.",url:"https://timilsinadipesh.com.np/",code:"https://github.com/dipesh-timilsina"}
];

const products = [
  {name:"Create MY CV",desc:"Build and customize a professional CV with editable templates.",url:"https://createmycv.vercel.app/",symbol:"CV"},
  {name:"BuyList",desc:"Keep shopping lists organized, anywhere.",url:"https://yourbuylist.vercel.app/",symbol:"BL"},
  {name:"MyEasyBill",desc:"Simple billing for restaurants and cafés.",url:"https://myeasybill.vercel.app/",symbol:"MB"},
  {name:"SyncText",desc:"Share text and files in real time.",url:"https://synctext.vercel.app/",symbol:"ST"},
  {name:"MyAppointment",desc:"A simpler way to manage clinic appointments.",url:"https://appointmentscheduler.ethiodeploy.app/",symbol:"MA"}
];

const resources = [
  ["Figma","Design","Design interfaces, wireframes and prototypes.","FG","https://www.figma.com/"],
  ["Canva","Design","Create graphics, presentations and social content.","CA","https://www.canva.com/"],
  ["Photopea","Image","Edit images in a browser with a familiar editor.","P","https://www.photopea.com/"],
  ["TinyPNG","Image","Compress PNG, JPEG and WebP images.","TP","https://tinypng.com/"],
  ["Remove.bg","Image","Remove image backgrounds automatically.","RB","https://www.remove.bg/"],
  ["Google Fonts","Design","Browse open-source fonts for your projects.","GF","https://fonts.google.com/"],
  ["Coolors","Design","Explore and generate color palettes.","CO","https://coolors.co/"],
  ["Lucide","Design","A clean library of open-source icons.","LU","https://lucide.dev/"],
  ["MDN Web Docs","Development","Documentation and guides for web technologies.","MD","https://developer.mozilla.org/"],
  ["CodePen","Development","Experiment with HTML, CSS and JavaScript.","CP","https://codepen.io/"],
  ["JSFiddle","Development","Quickly test and share front-end snippets.","JS","https://jsfiddle.net/"],
  ["GitHub","Development","Host code and collaborate on software projects.","GH","https://github.com/"],
  ["Stack Overflow","Development","Find answers to programming questions.","SO","https://stackoverflow.com/"],
  ["Can I use","Development","Check browser support for web features.","CI","https://caniuse.com/"],
  ["Postman","Development","Build, test and document APIs.","PM","https://www.postman.com/"],
  ["JSON Formatter","Development","Format and validate JSON data.","{}","https://jsonformatter.org/"],
  ["PageSpeed Insights","Testing","Measure website performance and user experience.","PS","https://pagespeed.web.dev/"],
  ["GTmetrix","Testing","Analyze page speed and performance.","GT","https://gtmetrix.com/"],
  ["Google Search Console","SEO","Monitor search presence and indexing.","SC","https://search.google.com/search-console/"],
  ["Google Analytics","SEO","Understand website traffic and engagement.","GA","https://analytics.google.com/"],
  ["ChatGPT","AI","An AI assistant for ideas, writing and problem solving.","AI","https://chatgpt.com/"],
  ["Claude","AI","An AI assistant for writing, analysis and coding.","CL","https://claude.ai/"],
  ["Perplexity","AI","Explore topics with AI-assisted web research.","PE","https://www.perplexity.ai/"],
  ["Vercel","Hosting","Deploy front-end projects and web applications.","VE","https://vercel.com/"],
  ["Netlify","Hosting","Build and deploy modern websites.","NE","https://www.netlify.com/"],
  ["Cloudflare","Hosting","DNS, security and performance services.","CF","https://www.cloudflare.com/"],
  ["Unsplash","Media","Discover photos for creative projects.","UN","https://unsplash.com/"],
  ["Pexels","Media","Free stock photos and videos.","PX","https://www.pexels.com/"],
  ["MDN Learn","Learning","Structured web development learning resources.","ML","https://developer.mozilla.org/en-US/docs/Learn"],
  ["freeCodeCamp","Learning","Learn coding through interactive lessons.","FC","https://www.freecodecamp.org/"]
].map(([name,category,description,icon,url])=>({name,category,description,icon,url}));

const projectGrid=document.querySelector("#projectGrid");
projectGrid.innerHTML=projects.map(p=>`<article class="project-card"><div class="project-visual"><div class="project-glyph">${p.glyph}</div></div><div class="project-body"><span class="project-type">${p.type}</span><h3>${p.name}</h3><p>${p.description}</p><div class="project-links">${p.url?`<a href="${p.url}" target="_blank" rel="noopener noreferrer">Visit project ↗</a>`:""}${p.code?`<a href="${p.code}" target="_blank" rel="noopener noreferrer">Source code ↗</a>`:""}</div></div></article>`).join("");

document.querySelector("#productList").innerHTML=products.map(p=>`<article class="product-item"><div class="product-symbol">${p.symbol}</div><div><strong>${p.name}</strong><span>${p.desc}</span>${p.url?`<a href="${p.url}" target="_blank" rel="noopener noreferrer">Explore product ↗</a>`:'<span>In development</span>'}</div></article>`).join("");

const categories=["All",...new Set(resources.map(r=>r.category))];
let activeCategory="All";
const filters=document.querySelector("#resourceFilters");
const grid=document.querySelector("#resourceGrid");
const search=document.querySelector("#resourceSearch");
function renderFilters(){filters.innerHTML=categories.map(c=>`<button class="filter-button ${c===activeCategory?"active":""}" type="button" data-category="${c}">${c}</button>`).join("");}
function renderResources(){const term=search.value.trim().toLowerCase();const filtered=resources.filter(r=>(activeCategory==="All"||r.category===activeCategory)&&[r.name,r.category,r.description].join(" ").toLowerCase().includes(term));grid.innerHTML=filtered.length?filtered.map(r=>`<article class="resource-card"><div class="resource-top"><span class="resource-icon">${r.icon}</span><span class="resource-category">${r.category}</span></div><h3>${r.name}</h3><p>${r.description}</p><a href="${r.url}" target="_blank" rel="noopener noreferrer">Visit website ↗</a></article>`).join(""):'<p class="section-intro">No resources match that search. Try another keyword or category.</p>';}
renderFilters();renderResources();
filters.addEventListener("click",e=>{const btn=e.target.closest("button[data-category]");if(!btn)return;activeCategory=btn.dataset.category;renderFilters();renderResources();});
search.addEventListener("input",renderResources);

const toggle=document.querySelector("#menuToggle"),nav=document.querySelector("#navLinks");
toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");});
nav.addEventListener("click",e=>{if(e.target.closest("a")){nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");}});
document.querySelector("#year").textContent=new Date().getFullYear();

const contactForm=document.querySelector("#contactForm");
const formNote=document.querySelector("#formNote");
const formSubmit=document.querySelector("#formSubmit");
contactForm.addEventListener("submit",async e=>{
  e.preventDefault();
  if(contactForm.elements._gotcha.value)return;
  if(FORMSPREE_ENDPOINT.includes("YOUR_FORM_ID")){
    formNote.textContent="The form layout is ready, but Formspree is not connected yet. Add your Formspree endpoint ID in script.js to receive enquiries.";
    return;
  }
  const originalLabel=formSubmit.innerHTML;
  formSubmit.disabled=true;
  formSubmit.textContent="Sending…";
  formNote.textContent="Sending your enquiry securely…";
  try{
    const response=await fetch(FORMSPREE_ENDPOINT,{method:"POST",body:new FormData(contactForm),headers:{Accept:"application/json"}});
    if(response.ok){
      contactForm.reset();
      formNote.textContent="Thanks! Your enquiry has been sent successfully. We'll be in touch.";
    }else{
      const result=await response.json().catch(()=>({}));
      formNote.textContent=result.errors?.map(error=>error.message).join(" ")||"Sorry, your message could not be sent. Please try again.";
    }
  }catch(error){
    formNote.textContent="A network error occurred. Please check your connection and try again.";
  }finally{
    formSubmit.disabled=false;
    formSubmit.innerHTML=originalLabel;
  }
});
