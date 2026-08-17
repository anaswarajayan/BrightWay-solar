const heroSlides = [
  { image:'assets/hero-residential.png', label:'RESIDENTIAL SOLAR', title:'Power Your Home<br><i>with the Sun.</i>', text:'Smart, reliable and affordable solar solutions for Kerala homes.', cta:'Explore Residential Solar', href:'services.html' },
  { image:'assets/hero-solar-farm.png', label:'SOLAR FOR BUSINESS', title:'Turn Sunshine Into<br><i>Sustainable Power.</i>', text:'High-performance solar solutions for businesses and industries.', cta:'Explore Solar Solutions', href:'services.html' },
  { image:'assets/hero-customer-success.png', label:'CUSTOMER SUCCESS', title:'Lower Bills. Greater Savings.<br><i>A Brighter Future.</i>', text:'Join hundreds of customers who have switched to clean solar energy.', cta:'Get a Free Consultation', href:'#contact' },
  { image:'assets/hero-sustainability.png', label:'THE BRIGHTWAY WAY', title:'Building a Cleaner<br><i>Tomorrow, Today.</i>', text:'9 years of experience delivering reliable solar energy solutions.', cta:'Why Brightway', href:'#projects' }
];
const slidesRoot = document.querySelector('#slides');
const dotsRoot = document.createElement('div');
dotsRoot.className = 'slider-dots';
dotsRoot.setAttribute('aria-label', 'Choose hero slide');
heroSlides.forEach((item, i) => {
  const slide = document.createElement('div');
  slide.className = `slide${i === 0 ? ' active' : ''}`;
  slide.style.backgroundImage = `url("${item.image}")`;
  slidesRoot.append(slide);
  const dot = document.createElement('button');
  dot.type = 'button';
  dot.className = i === 0 ? 'active' : '';
  dot.setAttribute('aria-label', `Show slide ${i + 1}`);
  dot.addEventListener('click', () => { render(i); play(); });
  dotsRoot.append(dot);
});
document.querySelector('.slider').append(dotsRoot);
const slides = [...document.querySelectorAll('.slide')];
const dots = [...dotsRoot.querySelectorAll('button')];
const title = document.querySelector('#heroTitle');
const text = document.querySelector('#heroText');
const label = document.querySelector('#heroLabel');
const heroCta = document.querySelector('.hero-actions .solid-button');
const progress = document.querySelector('#progress');
let active = 0; let timer; let elapsed = 0;
function render(next) {
  active = (next + slides.length) % slides.length;
  slides.forEach((slide, i) => slide.classList.toggle('active', i === active));
  dots.forEach((dot, i) => dot.classList.toggle('active', i === active));
  const item = heroSlides[active];
  label.textContent = item.label; title.innerHTML = item.title; text.textContent = item.text;
  heroCta.innerHTML = `${item.cta} <b>→</b>`; heroCta.href = item.href;
  elapsed = 0; progress.style.width = '0';
}
function play() { clearInterval(timer); timer = setInterval(() => { elapsed += 100; progress.style.width = `${elapsed / 65}%`; if (elapsed >= 6500) render(active + 1); }, 100); }
document.querySelector('#next').addEventListener('click', () => { render(active + 1); play(); });
document.querySelector('#prev').addEventListener('click', () => { render(active - 1); play(); });
document.querySelector('#showServices')?.addEventListener('click', () => window.location.href = 'services.html');
document.querySelector('#hideServices').addEventListener('click', () => document.querySelector('#services').classList.remove('visible'));
document.querySelector('.header nav a[href="#workflow"]').href = '#process';
['⌂', '⚙', '✎', '☀', '✓', '↯', '✦'].forEach((icon, index) => { const box = document.querySelectorAll('.flow article div')[index]; if (box) box.textContent = icon; });
render(0);
play();

const achievementSection = document.querySelector('.achievement-grid');
const achievementCounters = [...document.querySelectorAll('.count-up')];
function animateAchievement(counter) {
  const storedTarget = Number(counter.dataset.target);
  const target = storedTarget === 883 ? 1350 : storedTarget;
  const suffix = counter.dataset.suffix || '';
  const duration = 1600;
  const started = performance.now();
  function frame(now) {
    const progressValue = Math.min((now - started) / duration, 1);
    const eased = 1 - Math.pow(1 - progressValue, 3);
    const current = Math.round(target * eased);
    if (target === 50000) counter.textContent = `${(4.2 * eased).toFixed(1)} MW`;
    else if (target === 5000) counter.textContent = `${Math.round(4300 * eased)}+ Tons`;
    else counter.textContent = `${current.toLocaleString('en-IN')}${suffix}`;
    if (progressValue < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
const achievementObserver = new IntersectionObserver(entries => {
  if (!entries[0].isIntersecting) return;
  achievementCounters.forEach((counter, index) => setTimeout(() => animateAchievement(counter), index * 100));
  achievementObserver.disconnect();
}, { threshold: .3 });
achievementObserver.observe(achievementSection);

const projectAlbum = [
  {image:'assets/hero-residential.png',title:'5 kW Residential Solar Installation',location:'Kochi, Kerala',type:'Residential · On-Grid',description:"A rooftop solar installation designed to reduce the customer's electricity costs and generate clean energy."},
  {image:'assets/hero-solar-farm.png',title:'1 MW Industrial Solar Project',location:'Palakkad, Kerala',type:'Industrial · On-Grid',description:'A high-output installation engineered to offset substantial daytime demand for a large industrial facility.'},
  {image:'assets/hero-customer-success.png',title:'10 kW Premium Home Solar',location:'Kottayam, Kerala',type:'Residential · Hybrid Ready',description:'A carefully integrated home system built for long-term savings, monitoring and future battery expansion.'},
  {image:'assets/installation-team.png',title:'100 kW Commercial Rooftop',location:'Kollam, Kerala',type:'Commercial · On-Grid',description:'A business-ready rooftop system planned around operating hours, structural conditions and energy performance.'}
];
const galleryImages = [
  ...projectAlbum,
  {image:'assets/hero-sustainability.png',title:'Kerala Hillside Installation',location:'Idukki, Kerala'},
  {image:'assets/welcome-homeowner.png',title:'Residential Customer Project',location:'Alappuzha, Kerala'},
  {image:'assets/solar-technician-installing-panels.png',title:'Precision Panel Installation',location:'Ernakulam, Kerala'},
  {image:'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=88',title:'Rooftop Solar Array',location:'Thrissur, Kerala'},
  {image:'https://images.unsplash.com/photo-1584276433295-4b49a252e5ee?auto=format&fit=crop&w=1200&q=88',title:'Installation Quality Check',location:'Kozhikode, Kerala'},
  {image:'https://images.unsplash.com/photo-1548337138-e87d889cc369?auto=format&fit=crop&w=1200&q=88',title:'Commercial Solar System',location:'Kannur, Kerala'}
];
const featuredProject = document.querySelector('#featuredProject');
const featuredProjectImage = document.querySelector('#featuredProjectImage');
const projectCounter = document.querySelector('#projectCounter');
let projectActive = 0;
function renderProject(next) {
  projectActive = (next + projectAlbum.length) % projectAlbum.length;
  const project = projectAlbum[projectActive];
  featuredProjectImage.src = project.image; featuredProjectImage.alt = `${project.title} in ${project.location}`;
  document.querySelector('#projectType').textContent = project.type;
  document.querySelector('#projectTitle').textContent = project.title;
  document.querySelector('#projectLocation').textContent = `📍 ${project.location}`;
  document.querySelector('#projectDescription').textContent = project.description;
  projectCounter.textContent = `${String(projectActive + 1).padStart(2,'0')} / ${String(projectAlbum.length).padStart(2,'0')}`;
}
document.querySelector('#projectPrev').addEventListener('click', event => { event.stopPropagation(); renderProject(projectActive - 1); });
document.querySelector('#projectNext').addEventListener('click', event => { event.stopPropagation(); renderProject(projectActive + 1); });
const projectModal = document.querySelector('#projectModal');
document.querySelector('#masonryGallery').innerHTML = galleryImages.map(item => `<figure><img src="${item.image}" alt="${item.title}"><figcaption><strong>${item.title}</strong><span>📍 ${item.location}</span></figcaption></figure>`).join('');
function openProjectGallery() { projectModal.classList.add('open'); projectModal.setAttribute('aria-hidden','false'); document.body.classList.add('modal-open'); document.querySelector('#projectModalClose').focus(); }
function closeProjectGallery() { projectModal.classList.remove('open'); projectModal.setAttribute('aria-hidden','true'); document.body.classList.remove('modal-open'); featuredProject.focus(); }
featuredProject.addEventListener('click', event => { if (!event.target.closest('.project-nav')) openProjectGallery(); });
featuredProject.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openProjectGallery(); } });
document.querySelector('#projectModalClose').addEventListener('click', closeProjectGallery);
projectModal.addEventListener('click', event => { if (event.target === projectModal) closeProjectGallery(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && projectModal.classList.contains('open')) closeProjectGallery(); });

const workflowIcons = [
  '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 42V13h21v29M29 21h11v21M14 19h5m4 0h1m-10 7h5m4 0h1m-10 7h5m4 0h1m11-5h2m-2 7h2M5 42h38"/></svg>',
  '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M16 18a8 8 0 0 1 16 0v3H16zm-3 3h22M18 27c1 5 3 8 6 8s5-3 6-8M18 35l-7 4v3h26v-3l-7-4M24 10v8"/></svg>',
  '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M10 36l3-10L31 8l9 9-18 18-10 3zM29 10l9 9M14 27l8 8M9 41h30"/></svg>',
  '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="36" cy="11" r="5"/><path d="M36 2v3m0 12v3m-9-9h3m12 0h3M9 21h27l4 18H5zM13 21l-3 18m13-18v18m10-18 3 18M7 30h31M19 39v5m12-5v5M14 44h22"/></svg>',
  '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="21" cy="21" r="12"/><path d="M30 30l11 11M16 21l4 4 7-8"/></svg>',
  '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="13" cy="24" r="5"/><circle cx="34" cy="11" r="5"/><circle cx="34" cy="37" r="5"/><path d="M17 21l12-7M17 27l12 7"/></svg>',
  '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="7" width="36" height="29" rx="2"/><path d="M12 28l7-7 6 5 10-12M12 14h7M19 36v6m10-6v6M14 42h20"/></svg>'
];
document.querySelectorAll('.process-steps article>div').forEach((icon, index) => {
  icon.innerHTML = workflowIcons[index] || '';
});
const whyBrightwayNav = document.querySelector('.header nav a:nth-child(2)');
if (whyBrightwayNav) {
  whyBrightwayNav.textContent = 'Why Brightway';
  whyBrightwayNav.setAttribute('href', '#why-brightway');
}
const socialIcons = [
  '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" class="fill-dot"/></svg>',
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 21v-8h3l.5-4H14V7c0-1.2.4-2 2.2-2H18V1.5c-.7-.1-1.6-.2-2.8-.2C12.4 1.3 10 3 10 6.5V9H7v4h3v8z" class="fill-icon"/></svg>'
];
document.querySelectorAll('.social-pending li').forEach((item, index) => {
  item.textContent = '';
  item.setAttribute('aria-label', index === 0 ? 'Instagram' : 'Facebook');
  item.setAttribute('title', index === 0 ? 'Instagram' : 'Facebook');
  const icon = document.createElement('span');
  icon.className = 'social-icon';
  icon.innerHTML = socialIcons[index] || '';
  item.prepend(icon);
});
const workingHours = document.querySelector('.contact-list li:nth-child(4) span:last-child');
if (workingHours) workingHours.textContent = '9 AM–7 PM';
const headerBrand = document.querySelector('.header .brand');
if (headerBrand) {
  headerBrand.innerHTML = '<img src="assets/brightway-logo.png" alt="Bright Way Solar">';
  headerBrand.setAttribute('aria-label', 'Bright Way Solar home');
}
const headerNav = document.querySelector('.header nav');
if (headerNav) {
  headerNav.innerHTML = '<a href="#services">Our Services</a><a href="#why-brightway">Why Brightway</a><a href="#contact">Contact</a>';
}
const headerQuote = document.querySelector('.header .quote-button');
if (headerQuote) headerQuote.innerHTML = 'Get Free Quote <b>→</b>';
const consultationForm = document.querySelector('#contact form');
if (consultationForm) {
  const formLabels = [...consultationForm.querySelectorAll('label')];
  [formLabels[0], formLabels[1]].forEach(label => {
    if (!label) return;
    const input = label.querySelector('input');
    if (input) input.required = true;
    const requiredMark = document.createElement('span');
    requiredMark.className = 'required-mark';
    requiredMark.textContent = ' *';
    label.insertBefore(requiredMark, input);
  });
  if (formLabels[1] && formLabels[2]) {
    const billLabel = document.createElement('label');
    billLabel.innerHTML = 'Average Electricity Bill<span class="required-mark"> *</span><input type="number" name="averageElectricityBill" min="0" step="1" inputmode="numeric" placeholder="Average monthly bill (₹)" required>';
    consultationForm.insertBefore(billLabel, formLabels[2]);
  }
}
