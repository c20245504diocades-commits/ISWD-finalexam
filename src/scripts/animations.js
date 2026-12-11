import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function initAnimations() {
	const motion = gsap.matchMedia();
	motion.add('(prefers-reduced-motion: no-preference)', () => {
		const progressBar = document.querySelector('[data-scroll-progress]');
		if (progressBar) {
			gsap.to(progressBar, {
				scaleX: 1,
				ease: 'none',
				scrollTrigger: {
					trigger: document.documentElement,
					start: 'top top',
					end: () => ScrollTrigger.maxScroll(window),
					scrub: true,
					onUpdate: ({ progress }) => {
						progressBar.setAttribute('aria-valuenow', String(Math.round(progress * 100)));
					},
				},
			});
		}

		const homeHero = document.querySelector('[data-home-hero]');
		if (homeHero) {
			const introItems = gsap.utils.toArray('[data-home-intro]', homeHero);
			if (introItems.length > 0) {
				gsap.timeline({ defaults: { ease: 'power2.out' } }).from(introItems, {
					autoAlpha: 0,
					y: 24,
					duration: 0.8,
					stagger: 0.13,
				});
			}
		}

		document.querySelectorAll('[data-page-header]').forEach((header) => {
			const content = header.querySelector('[data-page-header-content]');
			if (content) {
				gsap.from(content, {
					autoAlpha: 0,
					y: 24,
					duration: 0.8,
					ease: 'power2.out',
				});
			}
		});

		gsap.utils.toArray('.reveal').forEach((element) => {
			gsap.from(element, {
				autoAlpha: 0,
				y: 18,
				duration: 0.7,
				ease: 'power2.out',
				scrollTrigger: {
					trigger: element,
					start: 'top 88%',
					once: true,
				},
			});
		});
	});
}

if (document.readyState === 'loading') {
	document.addEventListener('DOMContentLoaded', initAnimations, { once: true });
} else {
	initAnimations();
}
