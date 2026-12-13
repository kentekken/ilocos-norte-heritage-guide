import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let activeMedia;

export function cleanupAnimations() {
	activeMedia?.revert();
	activeMedia = undefined;
}

export function initAnimations() {
	cleanupAnimations();

	const media = gsap.matchMedia();
	activeMedia = media;

	media.add('(prefers-reduced-motion: no-preference)', () => {
		const context = gsap.context(() => {
			const hero = document.querySelector('.hero');

			if (hero) {
				const intro = gsap.timeline({ defaults: { ease: 'power2.out' } });
				intro
					.from('.site-header', { autoAlpha: 0, y: -16, duration: 0.55 })
					.from('.hero-copy .eyebrow', { autoAlpha: 0, y: 12, duration: 0.45 }, '-=0.25')
					.from('#hero-title', { autoAlpha: 0, y: 30, duration: 0.75 }, '-=0.12')
					.from('.hero-tagline, .hero-copy > .button', {
						autoAlpha: 0,
						y: 16,
						duration: 0.5,
						stagger: 0.12,
					}, '-=0.28')
					.from('.hero-art', { autoAlpha: 0, scale: 0.97, duration: 0.85 }, '-=0.45');
			} else {
				gsap.from('.site-header', {
					autoAlpha: 0,
					y: -16,
					duration: 0.55,
					ease: 'power2.out',
				});
				const header = document.querySelector('.page-header');
				if (header) {
					gsap.from(header.querySelectorAll('.header-copy > *'), {
						autoAlpha: 0,
						y: 16,
						duration: 0.55,
						stagger: 0.08,
						ease: 'power2.out',
					});
				}
			}

			gsap.utils.toArray('.reveal').forEach((element) => {
				gsap.fromTo(
					element,
					{ autoAlpha: 0, y: 24 },
					{
						autoAlpha: 1,
						y: 0,
						duration: 0.65,
						ease: 'power2.out',
						scrollTrigger: {
							trigger: element,
							start: 'top 88%',
							toggleActions: 'play none none none',
							once: true,
						},
					},
				);
			});

			const progress = document.querySelector('[data-scroll-progress]');
			if (progress) {
				gsap.set(progress, { scaleX: 0, transformOrigin: 'left center' });
				gsap.to(progress, {
					scaleX: 1,
					ease: 'none',
					scrollTrigger: {
						trigger: document.documentElement,
						start: 'top top',
						end: 'bottom bottom',
						scrub: true,
					},
				});
			}
		});

		return () => context.revert();
	});
}
