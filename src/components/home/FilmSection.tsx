import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const FILM_PILLARS = [
  {
    title: 'Different banks',
    text: 'Pay into your recipient’s bank account in any of the 30 countries we cover.',
  },
  {
    title: 'Different currencies',
    text: 'Rupee, dollar, euro, pound, dirham and more, at a locked rate.',
  },
  {
    title: 'Different rails',
    text: 'UPI, SWIFT, local transfers, cards and wallets, on one route.',
  },
];

export function FilmSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const loadObserver = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (!entry.isIntersecting || video.src) return;
        const isHiRes = window.innerWidth * Math.min(window.devicePixelRatio || 1, 2) > 1280;
        video.src = isHiRes ? '/media/nixafin-film.mp4' : '/media/nixafin-film-720.mp4';
        loadObserver.disconnect();
      },
      { rootMargin: '400px 0px' }
    );
    loadObserver.observe(video);

    const playObserver = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (prefersReducedMotion) return;
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 }
    );
    playObserver.observe(video);

    return () => {
      loadObserver.disconnect();
      playObserver.disconnect();
    };
  }, []);

  return (
    <section id="film" aria-labelledby="film-title" className="border-t border-line bg-white pt-12 sm:pt-16">
      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-end gap-6 px-4 pb-10 sm:px-6 sm:pb-14 lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:px-10">
        <div className="flex max-w-2xl flex-col gap-4">
          <h2
            id="film-title"
            className="font-heading text-[clamp(30px,3.7vw,50px)] leading-[1.05] font-semibold tracking-[-0.035em] text-balance text-ink"
          >
            Moving money across borders, in under a minute
          </h2>
        </div>

        <p className="max-w-[46ch] text-[17px] leading-relaxed text-muted-ink lg:pb-2">
          People and businesses work across borders, but moving money between them is still
          complicated. NixaFin brings banks, currencies and rails together on one route from sender
          to receiver.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full overflow-hidden bg-lavender"
      >
        <video
          ref={videoRef}
          className="block aspect-video w-full object-cover"
          poster="/media/nixafin-film-poster-sm.jpg"
          width={1920}
          height={1080}
          muted
          loop
          playsInline
          preload="none"
          aria-label="NixaFin film showing how a payment moves from sender to receiver"
        />
      </motion.div>

      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <ul className="grid grid-cols-1 border-b border-line md:grid-cols-3">
          {FILM_PILLARS.map((item, idx) => (
            <li
              key={item.title}
              className={`flex flex-col gap-2 py-8 md:px-8 ${
                idx === 0 ? 'md:pl-0' : 'md:border-l md:border-line'
              } ${idx > 0 ? 'border-t border-line md:border-t-0' : ''}`}
            >
              <h3 className="font-heading text-[20px] font-semibold tracking-[-0.02em] text-ink">
                {item.title}
              </h3>
              <p className="text-[15.5px] leading-relaxed text-muted-ink">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
