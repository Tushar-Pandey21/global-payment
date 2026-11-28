import { Check } from "lucide-react";
import Container from "@/components/container";
import { Reveal } from "@/components/motion";
import PillLink from "@/components/pill-link";

const accounts = [
  {
    code: "USD",
    name: "US collection account",
    detail: ["Routing 026 073 150", "•••• 4821"],
    balance: "$48,250.00",
    align: "self-end",
  },
  {
    code: "EUR",
    name: "EU collection account",
    detail: ["IBAN DE89 •••• 3000", "SEPA"],
    balance: "€12,840.00",
    align: "",
  },
];

const Expansion = () => {
  return (
    <section id="expansion" className="py-16 sm:py-24">
      <Container>
        <Reveal className="grid grid-cols-1 items-center gap-12 overflow-hidden rounded-[36px] border border-line bg-lavender p-[clamp(28px,5vw,64px)] text-ink lg:grid-cols-2">
          <div className="flex flex-col gap-5">
            <h2 className="font-heading text-[clamp(30px,3.7vw,50px)] leading-[1.05] font-semibold tracking-[-0.035em] text-balance">
              Sell into new markets without opening new bank accounts
            </h2>
            <p className="max-w-xl text-[17px] leading-relaxed text-muted-ink">
              Collect payments from customers abroad with NixaFin. Your quote
              shows the fee, the exchange rate and the amount you receive before
              you confirm.
            </p>
            <PillLink
              to="/solutions/global-collections"
              variant="primary"
              size="lg"
              className="mt-2 self-start"
            >
              Open collection accounts
            </PillLink>
          </div>
          <div aria-hidden className="flex flex-col gap-3.5">
            {accounts.map((a) => (
              <div
                key={a.code}
                className={`flex w-full max-w-[360px] flex-col gap-2.5 rounded-[22px] border border-line bg-white p-5 text-ink shadow-[0_30px_60px_-30px_rgba(21,20,43,0.35)] ${a.align}`}
              >
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2.5">
                    <span className="grid size-9 place-items-center rounded-[10px] bg-indigo-tint text-xs font-bold text-indigo-dark">
                      {a.code}
                    </span>
                    <strong className="text-[15px]">{a.name}</strong>
                  </span>
                  <span className="text-xs font-bold text-emerald-700">
                    Active
                  </span>
                </div>
                <div className="flex justify-between text-[13.5px] text-muted-ink">
                  <span>{a.detail[0]}</span>
                  <span>{a.detail[1]}</span>
                </div>
                <strong className="font-heading text-2xl">{a.balance}</strong>
              </div>
            ))}
            <div className="flex items-center gap-2.5 self-end rounded-full border border-line bg-white px-4 py-3 text-sm font-bold text-ink shadow-[0_16px_30px_-20px_rgba(21,20,43,0.4)]">
              <Check className="size-[18px] text-indigo" strokeWidth={2.4} />
              Payment from Müller GmbH converted to INR
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
};

export default Expansion;
