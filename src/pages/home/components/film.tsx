import { useEffect, useRef } from "react";
import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";

const beats = [
  {
    title: "Different banks",
    text:
      "Pay into your recipient’s bank account in any of the 30 countries we cover.",
  },
  {
    title: "Different currencies",
    text: "Rupee, dollar, euro, pound, dirham and more, at a locked rate.",
  },
  {
    title: "Different rails",
    text: "UPI, SWIFT, local transfers, cards and wallets, on one route.",
  },
];

/** Section two of the home page: the NixaFin film, full width, muted autoplay. */
const Film = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Nothing is downloaded until the film is close to the screen; phones and
  // tablets get the 720p file. It plays only while on screen, and never with
  // reduced motion.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const load = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || v.src) return;
        const wide =
          window.innerWidth * Math.min(window.devicePixelRatio || 1, 2) > 1280;
        v.src = wide
          ? "/media/nixafin-film.mp4"
          : "/media/nixafin-film-720.mp4";
        load.disconnect();
      },
      { rootMargin: "400px 0px" },
    );
    load.observe(v);

    const play = new IntersectionObserver(
      ([entry]) => {
        if (still) return;
        if (entry.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.25 },
    );
    play.observe(v);

    return () => {
      load.disconnect();
      play.disconnect();
    };
  }, []);

  return (
    <section
      id="film"
      aria-labelledby="film-title"
      className="bg-white pt-16 sm:pt-24"
    >
      <Container className="grid grid-cols-1 items-end gap-6 pb-10 sm:pb-14 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <SectionHeading
          title={
            <span id="film-title">
              Moving money across borders, in under a minute
            </span>
          }
        />
        <p className="max-w-[46ch] text-[17px] leading-relaxed text-muted-ink lg:pb-2">
          People and businesses work across borders, but moving money between
          them is still complicated. NixaFin brings banks, currencies and rails
          together on one route from sender to receiver.
        </p>
      </Container>

      {/* Full-bleed film */}
      <Reveal className="relative w-full overflow-hidden bg-lavender">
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
      </Reveal>

      <Container>
        <Stagger
          as="ul"
          className="grid grid-cols-1 border-b border-line md:grid-cols-3"
        >
          {beats.map((b, i) => (
            <StaggerItem
              as="li"
              key={b.title}
              className={`flex flex-col gap-2 py-8 md:px-8 ${
                i === 0 ? "md:pl-0" : "md:border-l md:border-line"
              } ${i > 0 ? "border-t border-line md:border-t-0" : ""}`}
            >
              <h3 className="font-heading text-[20px] font-semibold tracking-[-0.02em]">
                {b.title}
              </h3>
              <p className="text-[15.5px] leading-relaxed text-muted-ink">
                {b.text}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
};

export default Film;
