// Enhanced interactions: mobile nav toggle, scroll reveal, and gallery lightbox

document.addEventListener('DOMContentLoaded', async function(){
	// call loadPartials defensively in case something else altered scope
	try{ if(typeof window.loadPartials === 'function') await window.loadPartials(); }catch(e){ console.warn('loadPartials failed', e); }
	// Mobile nav toggle
	const navToggle = document.querySelector('.nav-toggle');
	const mainNav = document.querySelector('.main-nav');
	if(navToggle && mainNav){
		navToggle.addEventListener('click', ()=>{
			mainNav.classList.toggle('open');
			navToggle.classList.toggle('open');
			// close search if open when toggling menu
			const header = document.querySelector('.site-header');
			if(header && header.classList.contains('search-open')) header.classList.remove('search-open');
		});
	}

	// Enhanced Search functionality
	const navSearch = document.querySelector('.nav-search');
	const siteHeader = document.querySelector('.site-header');
	const searchInput = document.querySelector('.nav-search-input');
	
	// Create search results container
	const searchResults = document.createElement('div');
	searchResults.className = 'search-results';
	if(document.querySelector('.search-wrap')){
		document.querySelector('.search-wrap').appendChild(searchResults);
	}

	// Search data - pages and content
	const searchData = [
		{
			title: 'Home',
			page: 'index.html',
			description: 'Welcome to Dantuan Resort - Discover Serenity, Experience Nature, Create Memories',
			keywords: 'home welcome resort dantuan'
		},
		{
			title: 'About Us - History',
			page: 'about.html',
			description: 'Learn about Dantuan Resort history, established in 2015 by Miguel Vesorde',
			keywords: 'about history fortuna upland resort miguel vesorde clemencio gan'
		},
		{
			title: 'About Us - Vision & Mission',
			page: 'about.html',
			description: 'Our vision to be guests first choice with unmatched personalized service',
			keywords: 'vision mission values hospitality service'
		},
		{
			title: 'Services - Activities',
			page: 'services.html',
			description: 'Kayaking, river crossing, floating, videoke, and WiFi available',
			keywords: 'services activities kayaking river crossing videoke wifi piso'
		},
		{
			title: 'Services - Accommodations',
			page: 'services.html',
			description: 'Floating cottages, cottage tents, and family-size cottages with various rates',
			keywords: 'accommodations rates floating cottage tent family videoke kayak'
		},
		{
			title: 'Services - Products & Souvenirs',
			page: 'services.html',
			description: 'Customizable bracelets, necklaces, t-shirts, and ballpen holders',
			keywords: 'products souvenirs customizable bracelet necklace shirt ballpen'
		},
		{
			title: 'Gallery - Photos',
			page: 'gallery.html',
			description: 'View photos of resort entrance, floating cottages, riverside views, and products',
			keywords: 'gallery photos pictures images cottages entrance riverside bridge'
		},
		{
			title: 'Visitor Information - Directions',
			page: 'visitor.html',
			description: 'Get directions to Dantuan Resort in La Fortuna, Socorro',
			keywords: 'visitor directions location map fortuna socorro oriental mindoro'
		},
		{
			title: 'Visitor Information - Tips & Safety',
			page: 'visitor.html',
			description: 'Important tips for guests, safety guidelines, and what to bring',
			keywords: 'tips safety guidelines reminders what to bring recommendations'
		},
		{
			title: 'Contact Us',
			page: 'contact.html',
			description: 'Contact Dantuan Resort - Phone: 0991-973-7022, Email available',
			keywords: 'contact phone email facebook hours operating jether oliver gan'
		}
	];

	if(navSearch && siteHeader && searchInput){
		// Toggle search
		navSearch.addEventListener('click', ()=>{
			siteHeader.classList.toggle('search-open');
			if(siteHeader.classList.contains('search-open')){
				searchInput.focus();
			} else {
				searchResults.classList.remove('active');
				searchInput.value = '';
			}
		});

		// Search input handler
		let selectedIndex = -1;
		searchInput.addEventListener('input', (e)=>{
			const query = e.target.value.toLowerCase().trim();
			selectedIndex = -1;
			
			if(query.length < 2){
				searchResults.classList.remove('active');
				return;
			}

			// Filter search data
			const results = searchData.filter(item => {
				return item.title.toLowerCase().includes(query) ||
				       item.description.toLowerCase().includes(query) ||
				       item.keywords.toLowerCase().includes(query);
			});

			displaySearchResults(results, query);
		});

		// Keyboard navigation
		searchInput.addEventListener('keydown', (e)=>{
			const items = searchResults.querySelectorAll('.search-result-item');
			
			if(e.key === 'ArrowDown'){
				e.preventDefault();
				selectedIndex = Math.min(selectedIndex + 1, items.length - 1);
				updateSelectedItem(items, selectedIndex);
			} else if(e.key === 'ArrowUp'){
				e.preventDefault();
				selectedIndex = Math.max(selectedIndex - 1, -1);
				updateSelectedItem(items, selectedIndex);
			} else if(e.key === 'Enter' && selectedIndex >= 0){
				e.preventDefault();
				items[selectedIndex].click();
			}
		});

		// Close on Escape
		document.addEventListener('keydown', (e)=>{
			if(e.key === 'Escape' && siteHeader.classList.contains('search-open')){
				siteHeader.classList.remove('search-open');
				searchResults.classList.remove('active');
				searchInput.value = '';
				selectedIndex = -1;
			}
		});

		// Close when clicking outside
		document.addEventListener('click', (e)=>{
			if(!e.target.closest('.search-wrap')){
				searchResults.classList.remove('active');
				selectedIndex = -1;
			}
		});
	}

	function updateSelectedItem(items, index){
		items.forEach((item, i) => {
			if(i === index){
				item.classList.add('selected');
				item.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
			} else {
				item.classList.remove('selected');
			}
		});
	}

	function displaySearchResults(results, query){
		if(results.length === 0){
			searchResults.innerHTML = `
				<div class="search-no-results">
					<p>No results found for "${query}"</p>
					<p style="font-size: 12px; margin-top: 8px;">Try searching for services, accommodations, or contact info</p>
				</div>
			`;
			searchResults.classList.add('active');
			return;
		}

		const resultsHTML = `
			<div class="search-results-header">
				Found ${results.length} result${results.length !== 1 ? 's' : ''}
			</div>
			${results.map(result => `
				<a href="${result.page}" class="search-result-item">
					<div class="search-result-title">${highlightText(result.title, query)}</div>
					<div class="search-result-description">${highlightText(result.description, query)}</div>
					<div class="search-result-page">
						<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
							<path d="M9 18l6-6-6-6"/>
						</svg>
						${result.page.replace('.html', '').replace('index', 'home')}
					</div>
				</a>
			`).join('')}
		`;

		searchResults.innerHTML = resultsHTML;
		searchResults.classList.add('active');
	}

	function highlightText(text, query){
		const regex = new RegExp(`(${query})`, 'gi');
		return text.replace(regex, '<mark style="background: rgba(116,158,102,0.2); padding: 1px 3px; border-radius: 3px; font-weight: 600;">$1</mark>');
	}

	// Page enter animation: curtain wipe effect
	document.body.classList.add('page-enter');
	setTimeout(()=>{
		document.body.classList.remove('page-enter');
		document.body.classList.add('page-ready');
	}, 50);

	// Enhanced Scroll Reveal - observe all content sections
	const scrollRevealObserver = new IntersectionObserver((entries)=>{
		entries.forEach(entry=>{
			if(entry.isIntersecting){
				entry.target.classList.add('revealed');
			}
		});
	}, {
		threshold: 0.1,
		rootMargin: '0px 0px -50px 0px'
	});

	// Select all elements with scroll-reveal classes
	const scrollRevealElements = document.querySelectorAll(
		'.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .scroll-reveal-fade, .scroll-reveal-scale, ' +
		'.about-section, .bridge-section, .visitor-section, .contact-section, ' +
		'.gallery-grid, .two-col, .tips-grid, .visit-grid, .carousel, ' +
		'.hero-content h1, .hero-content p'
	);
	
	scrollRevealElements.forEach(el => {
		// Don't animate hero content on page load
		if(el.closest('.hero')){
			return;
		}
		// Add appropriate animation class if not already present
		if(!el.classList.contains('scroll-reveal') && 
		   !el.classList.contains('scroll-reveal-left') && 
		   !el.classList.contains('scroll-reveal-right') &&
		   !el.classList.contains('scroll-reveal-fade') &&
		   !el.classList.contains('scroll-reveal-scale')){
			el.classList.add('scroll-reveal');
		}
		scrollRevealObserver.observe(el);
	});

	// Legacy scroll reveal for backwards compatibility
	const revealElements = document.querySelectorAll('.card, .content section, .rates, .booking');
	const io = new IntersectionObserver((entries)=>{
		entries.forEach(e=>{
			if(e.isIntersecting) e.target.classList.add('reveal');
		});
	},{threshold:0.12});
	revealElements.forEach(el=>io.observe(el));

	// Enhanced button ripple effect
	const buttons = document.querySelectorAll('.btn');
	buttons.forEach(button => {
		button.addEventListener('click', function(e) {
			const ripple = document.createElement('span');
			ripple.classList.add('ripple');
			
			const rect = this.getBoundingClientRect();
			const size = Math.max(rect.width, rect.height);
			const x = e.clientX - rect.left - size / 2;
			const y = e.clientY - rect.top - size / 2;
			
			ripple.style.width = ripple.style.height = size + 'px';
			ripple.style.left = x + 'px';
			ripple.style.top = y + 'px';
			
			this.appendChild(ripple);
			
			setTimeout(() => ripple.remove(), 600);
		});
	});

	// Gallery lightbox
	const gallery = document.getElementById('gallery');
	const lightbox = document.getElementById('lightbox');
	const lightboxImg = lightbox && lightbox.querySelector('.lightbox-img');
	const lightboxCaption = lightbox && lightbox.querySelector('.lightbox-caption');
	const closeBtn = lightbox && lightbox.querySelector('.lightbox-close');

	if(gallery && lightbox){
		gallery.addEventListener('click', (e)=>{
			const figure = e.target.closest('figure.gallery-item');
			if(!figure) return;
			const img = figure.querySelector('img');
			const src = img.getAttribute('src');
			const alt = img.getAttribute('alt') || '';
			if(lightboxImg) lightboxImg.src = src;
			if(lightboxImg) lightboxImg.alt = alt;
			if(lightboxCaption) lightboxCaption.textContent = alt;
			lightbox.classList.add('open');
			lightbox.setAttribute('aria-hidden','false');
			document.body.style.overflow = 'hidden';
		});

		function closeLightbox(){
			lightbox.classList.remove('open');
			lightbox.setAttribute('aria-hidden','true');
			if(lightboxImg) lightboxImg.src = '';
			if(lightboxCaption) lightboxCaption.textContent = '';
			document.body.style.overflow = '';
		}

		if(closeBtn) closeBtn.addEventListener('click', closeLightbox);
		lightbox.addEventListener('click', (e)=>{ if(e.target===lightbox) closeLightbox(); });
		document.addEventListener('keyup', (e)=>{ if(e.key==='Escape') closeLightbox(); });
	}

	// Highlight current nav link
	const navLinks = document.querySelectorAll('.main-nav a');
	navLinks.forEach(a=>{
		try{ const href = a.getAttribute('href'); if(location.pathname.endsWith(href) || (location.pathname.endsWith('/') && href==='index.html')){
			a.classList.add('active');
		}}catch(e){}
	});
  
	// Floating CTA behavior: scroll to #book on index, otherwise open contact
	const floating = document.querySelector('.floating-book');
	if(floating){
		floating.addEventListener('click', function(e){
			const href = this.getAttribute('href') || '';
			if(href.startsWith('#')){
				const el = document.querySelector(href);
				if(el){ el.scrollIntoView({behavior:'smooth',block:'center'}); }
			} else if(href && href.endsWith('contact.html')){
				// default link behavior (navigate)
				return;
			}
		});
	}
  
	// Intercept same-origin internal links to animate page exit, then navigate
	document.querySelectorAll('a[href]').forEach(a=>{
		const href = a.getAttribute('href');
		if(!href) return;
		// only intercept local html links (not anchors and not external)
		if(href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return;
		try{
			const url = new URL(href, location.href);
			if(url.origin === location.origin){
				a.addEventListener('click', function(ev){
					// let the floating CTA and normal nav behave; intercept only left-click without modifier
					if(ev.button!==0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
				ev.preventDefault();
				document.body.classList.remove('page-ready');
				// Professional curtain wipe exit animation
				document.body.classList.add('page-exit');
				setTimeout(()=>{ location.href = url.href; }, 650);
				});
			}
		}catch(e){}
	});

	// Simple parallax for hero overlay
	const hero = document.querySelector('.hero');
	const heroOverlay = document.querySelector('.hero-overlay');
	if(hero && heroOverlay){
		window.addEventListener('scroll', ()=>{
			const rect = hero.getBoundingClientRect();
			const offset = Math.max(0, -rect.top);
			// smaller factor for subtle movement
			heroOverlay.style.transform = `translateY(${offset * 0.12}px)`;
		}, {passive:true});
	}

	// hero-arrow: click scroll to next section
	const heroArrow = document.querySelector('.hero-arrow');
	if(heroArrow){
		heroArrow.setAttribute('role','button');
		heroArrow.setAttribute('tabindex','0');
		heroArrow.addEventListener('click', ()=>{
			// find the next section after .hero
			let next = hero.nextElementSibling;
			while(next && next.nodeType===1 && next.tagName.toLowerCase()!== 'section') next = next.nextElementSibling;
			if(next){ next.scrollIntoView({behavior:'smooth', block:'start'}); }
		});
		heroArrow.addEventListener('keydown', (e)=>{ if(e.key==='Enter' || e.key===' '){ e.preventDefault(); heroArrow.click(); }});
	}

	// Bridge carousel (autoplay, medium speed, pause on hover)
	(function(){
		const carousel = document.getElementById('bridgeCarousel');
		if(!carousel) return;
		const slidesWrap = carousel.querySelector('.carousel-slides');
		const slides = Array.from(slidesWrap.querySelectorAll('.slide'));
		const captionEl = carousel.querySelector('.carousel-caption');
		const dotsWrap = carousel.querySelector('.carousel-dots');
		const prevBtn = carousel.querySelector('.carousel-prev');
		const nextBtn = carousel.querySelector('.carousel-next');
		let idx = 0;
		let timer = null;
		const interval = 3500; // medium autoplay speed

		function renderDots(){
			slides.forEach((s,i)=>{
				const btn = document.createElement('button');
				if(i===0) btn.classList.add('active');
				btn.addEventListener('click', ()=>{ goTo(i); restart(); });
				dotsWrap.appendChild(btn);
			});
		}

		function show(i){
			// translate the slides container to show the selected slide (left-to-right)
			slidesWrap.style.transform = `translateX(-${i * 100}%)`;
			Array.from(dotsWrap.children).forEach((d,di)=>d.classList.toggle('active', di===i));
			// update caption from data-caption on the slide
			if(captionEl){
				const cap = slides[i] && slides[i].dataset && slides[i].dataset.caption ? slides[i].dataset.caption : '';
				captionEl.textContent = cap;
			}
		}

		function next(){ idx = (idx+1) % slides.length; show(idx); }
		function goTo(i){ idx = i % slides.length; show(idx); }

		function start(){ if(timer) return; timer = setInterval(next, interval); }
		function stop(){ if(timer){ clearInterval(timer); timer = null; } }
		function restart(){ stop(); start(); }

		// wire arrow buttons
		if(prevBtn){
			prevBtn.addEventListener('click', ()=>{
				stop();
				idx = (idx - 1 + slides.length) % slides.length;
				show(idx);
				restart();
			});
		}
		if(nextBtn){
			nextBtn.addEventListener('click', ()=>{
				stop();
				next();
				restart();
			});
		}

		renderDots();
		show(0);
		start();

		carousel.addEventListener('mouseenter', stop);
		carousel.addEventListener('mouseleave', start);
	})();

	// Generic carousel function for multiple carousels
	function initCarousel(carouselId) {
		const carousel = document.getElementById(carouselId);
		if(!carousel) return;
		const slidesWrap = carousel.querySelector('.carousel-slides');
		const slides = Array.from(slidesWrap.querySelectorAll('.slide'));
		const captionEl = carousel.querySelector('.carousel-caption');
		const dotsWrap = carousel.querySelector('.carousel-dots');
		const prevBtn = carousel.querySelector('.carousel-prev');
		const nextBtn = carousel.querySelector('.carousel-next');
		let idx = 0;
		let timer = null;
		const interval = 3500; // medium autoplay speed

		function renderDots(){
			slides.forEach((s,i)=>{
				const btn = document.createElement('button');
				if(i===0) btn.classList.add('active');
				btn.addEventListener('click', ()=>{ goTo(i); restart(); });
				dotsWrap.appendChild(btn);
			});
		}

		function show(i){
			slidesWrap.style.transform = `translateX(-${i * 100}%)`;
			Array.from(dotsWrap.children).forEach((d,di)=>d.classList.toggle('active', di===i));
			if(captionEl){
				const cap = slides[i] && slides[i].dataset && slides[i].dataset.caption ? slides[i].dataset.caption : '';
				captionEl.textContent = cap;
			}
		}

		function next(){ idx = (idx+1) % slides.length; show(idx); }
		function goTo(i){ idx = i % slides.length; show(idx); }

		function start(){ if(timer) return; timer = setInterval(next, interval); }
		function stop(){ if(timer){ clearInterval(timer); timer = null; } }
		function restart(){ stop(); start(); }

		if(prevBtn){
			prevBtn.addEventListener('click', ()=>{
				stop();
				idx = (idx - 1 + slides.length) % slides.length;
				show(idx);
				restart();
			});
		}
		if(nextBtn){
			nextBtn.addEventListener('click', ()=>{
				stop();
				next();
				restart();
			});
		}

		renderDots();
		show(0);
		start();

		carousel.addEventListener('mouseenter', stop);
		carousel.addEventListener('mouseleave', start);
	}

	// Initialize all carousels
	initCarousel('productsCarousel');
	initCarousel('allGalleryCarousel');
});
