const serviceDetails = [
  { image: 'home-service', title: 'Residential solar', what: 'A right-sized rooftop solar system designed around your family’s electricity use, roof, budget and future plans.', suitable: 'Independent homes, villas, apartments and housing communities; ideal for reducing daytime household loads such as cooling, appliances, pumps and EV charging.', benefits: ['Lower dependence on grid electricity and reduce monthly bills', 'Use your roof to generate clean power for 25+ years', 'Add battery-ready backup options for greater energy independence'], savings: 'Generate power where you use it, offset expensive grid units and track production from your phone.', care: 'Low-maintenance panels, weather-ready mounting and scheduled health checks keep the system performing reliably.', cta: 'Plan my home system' },
  { image: 'commercial-service', title: 'Commercial solar', what: 'A business-focused solar asset that turns unused roof or parking space into predictable, lower-cost electricity.', suitable: 'Offices, retail buildings, hotels, hospitals, schools, warehouses and multi-site businesses with strong daytime consumption.', benefits: ['Reduce operating costs and protect margins from tariff increases', 'Improve sustainability reporting and customer confidence', 'Choose rooftop, carport or hybrid solar configurations'], savings: 'Match generation to daytime demand to improve self-consumption and shorten the route to payback.', care: 'Remote monitoring, preventive inspections and responsive support help protect uptime without disrupting operations.', cta: 'Request a business assessment' },
  { image: 'industrial-service', title: 'Industrial solar', what: 'A high-output, engineered power system built for large roofs, demanding loads and long operating hours.', suitable: 'Factories, processing plants, cold storage, logistics hubs and large campuses needing scalable on-site generation.', benefits: ['Offset substantial daytime loads at scale', 'Improve long-term energy cost certainty and resilience', 'Engineer around structural, safety and production constraints'], savings: 'Large generation capacity can materially reduce grid draw and the energy cost per unit across the system life.', care: 'Industrial-grade components, performance monitoring and planned maintenance support dependable production year after year.', cta: 'Discuss an industrial project' }
];

document.querySelectorAll('.service-list article').forEach((card, index) => {
  const detail = serviceDetails[index];
  const detailId = `service-detail-${index + 1}`;
  card.classList.add('service-item');
  card.tabIndex = 0;
  card.insertAdjacentHTML('afterbegin', `<div class="service-image ${detail.image}" role="img" aria-label="${detail.title} installation"></div>`);
  card.insertAdjacentHTML('beforeend', `<div class="service-details" id="${detailId}"><div><small>WHAT IT IS</small><h3>${detail.title}, designed around you</h3><p>${detail.what}</p><h4>Best suited for</h4><p>${detail.suitable}</p></div><div><small>KEY BENEFITS</small><ul>${detail.benefits.map(item => `<li><b>✓</b><span>${item}</span></li>`).join('')}</ul></div><div><small>SAVINGS & ENERGY</small><p>${detail.savings}</p><h4>Maintenance & reliability</h4><p>${detail.care}</p></div><a class="detail-cta" href="index.html#contact">${detail.cta} <b>→</b></a></div><button class="details-button" type="button" aria-expanded="false" aria-controls="${detailId}">View details <b>+</b></button>`);
  const button = card.querySelector('.details-button');
  const toggle = () => {
    const shouldOpen = !card.classList.contains('open');
    document.querySelectorAll('.service-item.open').forEach(item => {
      item.classList.remove('open');
      item.querySelector('.details-button').setAttribute('aria-expanded', 'false');
    });
    if (shouldOpen) card.classList.add('open');
    button.setAttribute('aria-expanded', String(shouldOpen));
  };
  button.addEventListener('click', event => { event.stopPropagation(); toggle(); });
  card.addEventListener('click', event => { if (!event.target.closest('a')) toggle(); });
  card.addEventListener('keydown', event => { if ((event.key === 'Enter' || event.key === ' ') && event.target === card) { event.preventDefault(); toggle(); } });
});
