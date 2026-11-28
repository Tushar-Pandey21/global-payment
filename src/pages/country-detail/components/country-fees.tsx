import { Link } from "react-router";
import Container from "@/components/container";
import { Reveal } from "@/components/motion";
import SectionHeading from "@/components/section-heading";
import type { Country } from "@/data/countries";

interface CountryFeesProps {
  country: Country;
  fees: { label: string; send: string; receive: string }[];
}

const CountryFees = ({ country, fees }: CountryFeesProps) => {
  return (
    <section className="bg-lavender py-14 sm:py-22">
      <Container className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_2fr]">
        <div className="flex flex-col gap-4">
          <SectionHeading
            title="Your cost"
            intro={`Get a quote for ${country.name} to see the fee, the exchange rate and the amount received.`}
          />
          <Link
            to="/#pricing"
            className="self-start font-bold text-indigo-dark hover:underline"
          >
            See pricing and quotes
          </Link>
        </div>
        {/* Phones: one card per fee, so both directions stay visible */}
        <Reveal as="div" className="sm:hidden">
          <dl className="flex flex-col gap-3">
            {fees.map((f) => (
              <div key={f.label} className="rounded-[22px] bg-white p-5">
                <dt className="font-bold">{f.label}</dt>
                <dd className="mt-3 grid grid-cols-2 gap-3 text-[14.5px]">
                  <span className="flex flex-col gap-0.5">
                    <span className="text-[12.5px] font-bold text-muted-ink">
                      Sending to {country.name}
                    </span>
                    {f.send}
                  </span>
                  <span className="flex flex-col gap-0.5">
                    <span className="text-[12.5px] font-bold text-muted-ink">
                      Receiving from {country.name}
                    </span>
                    {f.receive}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal className="hidden overflow-x-auto rounded-[32px] bg-white sm:block">
          <table className="w-full min-w-[520px] border-collapse text-[15.5px]">
            <thead>
              <tr className="text-left text-sm text-muted-ink">
                <th scope="col" className="px-6 py-5 font-bold">Fee</th>
                <th scope="col" className="px-6 py-5 font-bold">
                  Sending to {country.name}
                </th>
                <th scope="col" className="px-6 py-5 font-bold">
                  Receiving from {country.name}
                </th>
              </tr>
            </thead>
            <tbody>
              {fees.map((f) => (
                <tr key={f.label} className="border-t border-line">
                  <th
                    scope="row"
                    className="px-6 py-[18px] text-left font-bold"
                  >
                    {f.label}
                  </th>
                  <td className="px-6 py-[18px]">{f.send}</td>
                  <td className="px-6 py-[18px]">{f.receive}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </Container>
    </section>
  );
};

export default CountryFees;
