import Container from "@/components/container";
import PillLink from "@/components/pill-link";

export default function NotFound() {
  return (
    <section>
      <Container className="flex flex-col items-start gap-6 py-28">
        <p className="text-lg font-bold text-purple-deep">404</p>
        <h1 className="text-[clamp(40px,5vw,68px)] leading-[1.04] font-heading font-semibold tracking-[-0.04em]">
          We couldn’t find that page
        </h1>
        <p className="max-w-xl text-lg text-ink-soft">
          The link may be old or mistyped. Try the home page, or browse the
          countries we pay into.
        </p>
        <div className="flex flex-wrap gap-3">
          <PillLink to="/">Back to home</PillLink>
          <PillLink to="/countries" variant="outline">See countries</PillLink>
        </div>
      </Container>
    </section>
  );
}
