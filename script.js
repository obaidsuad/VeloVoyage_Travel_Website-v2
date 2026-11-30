// Image Fallback Handler for Reliable Loading
document.querySelectorAll('img').forEach(img => {
  img.addEventListener('error', () => {
    if (img.dataset.fallbackApplied) return;
    img.dataset.fallbackApplied = 'true';
    img.src = img.dataset.fallback || 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1000&q=80';
  });
});

// Mobile Navigation Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});

mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
});

// Lag-Free IntersectionObserver for Scroll Reveal Animations
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

// Live Currency Switcher (USD, EUR, GBP, BDT)
const currencyRates = {
  USD: { symbol: '$', rate: 1, decimals: 0 },
  EUR: { symbol: '€', rate: 0.92, decimals: 0 },
  GBP: { symbol: '£', rate: 0.79, decimals: 0 },
  BDT: { symbol: '৳', rate: 119.5, decimals: 0 }
};

const currencyDesktop = document.getElementById('currency-select');
const currencyMobile = document.getElementById('currency-select-mobile');

function updatePrices(currencyCode) {
  const cfg = currencyRates[currencyCode] || currencyRates.USD;
  document.querySelectorAll('.price-tag').forEach(el => {
    const usdVal = parseFloat(el.dataset.usd);
    const converted = Math.round(usdVal * cfg.rate);
    el.textContent = `${cfg.symbol}${converted.toLocaleString('en-US')}`;
  });
  if (currencyDesktop) currencyDesktop.value = currencyCode;
  if (currencyMobile) currencyMobile.value = currencyCode;
}

if (currencyDesktop) {
  currencyDesktop.addEventListener('change', (e) => updatePrices(e.target.value));
}
if (currencyMobile) {
  currencyMobile.addEventListener('change', (e) => updatePrices(e.target.value));
}

// Package Region + Style Filter Logic
const filterBtns = document.querySelectorAll('.filter-btn');
const packageCards = document.querySelectorAll('.package-card');
const noPackagesMsg = document.getElementById('no-packages-msg');

let activeRegion = 'all';
let activeStyle = 'all';

function applyPackageFilters() {
  let visibleCount = 0;

  filterBtns.forEach(btn => {
    const isMatch = btn.dataset.filter === activeRegion;
    btn.classList.toggle('bg-brand-dark', isMatch);
    btn.classList.toggle('text-white', isMatch);
    btn.classList.toggle('bg-slate-100', !isMatch);
    btn.classList.toggle('text-slate-600', !isMatch);
  });

  packageCards.forEach(card => {
    const regionMatch = activeRegion === 'all' || card.dataset.region === activeRegion;
    const styleMatch = activeStyle === 'all' || card.dataset.style === activeStyle;
    if (regionMatch && styleMatch) {
      card.style.display = 'flex';
      visibleCount++;
    } else {
      card.style.display = 'none';
    }
  });

  if (noPackagesMsg) {
    noPackagesMsg.classList.toggle('hidden', visibleCount > 0);
  }
}

function resetAllFilters() {
  activeRegion = 'all';
  activeStyle = 'all';
  document.getElementById('search-region').value = 'all';
  document.getElementById('search-style').value = 'all';
  applyPackageFilters();
}

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    activeRegion = btn.dataset.filter;
    applyPackageFilters();
  });
});

// Hero Search Form -> Filters Region & Style + Smooth Scroll
const heroSearchForm = document.getElementById('hero-search-form');
heroSearchForm.addEventListener('submit', (e) => {
  e.preventDefault();
  activeRegion = document.getElementById('search-region').value;
  activeStyle = document.getElementById('search-style').value;
  applyPackageFilters();
  document.getElementById('packages').scrollIntoView({ behavior: 'smooth' });
});

// Day-by-Day Itinerary Modal Data & Controls
const itineraryData = {
  amalfi: {
    title: 'Amalfi Coastal & Heritage Escape',
    subtitle: '7 Days / 6 Nights • Rome & Amalfi Coast, Italy',
    days: [
      { day: 'Day 1–2', detail: 'Arrival in Rome, private transfer to boutique hotel, and skip-the-line evening Vatican & Colosseum tour.' },
      { day: 'Day 3–5', detail: 'High-speed rail to Naples & coastal transfer to Positano; private boat charter along Amalfi & Ravello cliffs.' },
      { day: 'Day 6–7', detail: 'Coastal cooking class, seaside leisure, and private departure transfer.' }
    ]
  },
  bali: {
    title: 'Bali Jungle & Ocean Sanctuary',
    subtitle: '6 Days / 5 Nights • Ubud & Uluwatu, Indonesia',
    days: [
      { day: 'Day 1–2', detail: 'VIP airport arrival, check-in at jungle pool villa in Ubud, and Tegallalang rice terrace walk.' },
      { day: 'Day 3–4', detail: 'Early sunrise Mount Batur experience, traditional spa ritual, and sacred water temple visit.' },
      { day: 'Day 5–6', detail: 'Transfer to Uluwatu clifftop resort, sunset oceanfront dinner, and departure transfer.' }
    ]
  },
  dubai: {
    title: 'Dubai Skyline & Royal Desert',
    subtitle: '5 Days / 4 Nights • Downtown Dubai & Desert Reserve, UAE',
    days: [
      { day: 'Day 1–2', detail: 'Downtown 5-star check-in, Burj Khalifa observation deck, and Dubai Fountain dining.' },
      { day: 'Day 3', detail: 'Private luxury SUV desert conservation safari, camel trek, and starlit camp experience.' },
      { day: 'Day 4–5', detail: 'Sunset marina yacht cruise, souk & design district exploration, and smooth departure.' }
    ]
  }
};

const itineraryModal = document.getElementById('itinerary-modal');
const itinTitle = document.getElementById('itin-title');
const itinSubtitle = document.getElementById('itin-subtitle');
const itinDays = document.getElementById('itin-days');
const itinReserveBtn = document.getElementById('itin-reserve-btn');

function openItineraryModal(pkgId) {
  const data = itineraryData[pkgId];
  if (!data) return;
  itinTitle.textContent = data.title;
  itinSubtitle.textContent = data.subtitle;
  itinDays.innerHTML = data.days.map(d => `
    <div class="p-4 rounded-2xl bg-brand-light border border-slate-200/80">
      <span class="text-xs font-bold uppercase tracking-wider text-brand-teal">${d.day}</span>
      <p class="text-sm text-slate-700 mt-1 leading-relaxed">${d.detail}</p>
    </div>
  `).join('');
  itinReserveBtn.onclick = () => {
    closeItineraryModal();
    openBookingModal(data.title);
  };
  itineraryModal.classList.remove('hidden');
  itineraryModal.classList.add('flex');
}

function closeItineraryModal() {
  itineraryModal.classList.add('hidden');
  itineraryModal.classList.remove('flex');
}

itineraryModal.addEventListener('click', (e) => {
  if (e.target === itineraryModal) closeItineraryModal();
});

// FAQ Accordion
document.querySelectorAll('.faq-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const content = item.querySelector('.faq-content');
    const icon = item.querySelector('.faq-icon');
    const isOpen = !content.classList.contains('hidden');

    document.querySelectorAll('.faq-content').forEach(c => c.classList.add('hidden'));
    document.querySelectorAll('.faq-icon').forEach(i => i.textContent = '+');

    if (!isOpen) {
      content.classList.remove('hidden');
      icon.textContent = '−';
    }
  });
});

// Booking Modal Controls
const bookingModal = document.getElementById('booking-modal');
const modalPackageInput = document.getElementById('modal-package-name');
const modalForm = document.getElementById('modal-booking-form');
const modalSuccess = document.getElementById('modal-success');

function openBookingModal(packageName) {
  modalPackageInput.value = packageName;
  modalForm.classList.remove('hidden');
  modalSuccess.classList.add('hidden');
  bookingModal.classList.remove('hidden');
  bookingModal.classList.add('flex');
}

function closeBookingModal() {
  bookingModal.classList.add('hidden');
  bookingModal.classList.remove('flex');
}

bookingModal.addEventListener('click', (e) => {
  if (e.target === bookingModal) closeBookingModal();
});

modalForm.addEventListener('submit', (e) => {
  e.preventDefault();
  modalForm.classList.add('hidden');
  modalSuccess.classList.remove('hidden');
  setTimeout(() => {
    closeBookingModal();
    modalForm.reset();
  }, 2400);
});

// Newsletter Feedback
document.getElementById('newsletter-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = e.target.querySelector('button');
  const originalText = btn.textContent;
  btn.textContent = 'Subscribed ✓';
  e.target.reset();
  setTimeout(() => {
    btn.textContent = originalText;
  }, 2500);
});
