import { Fragment } from "react";
import { Link } from "react-router";
import Container from "./container";

export default function Breadcrumb(
  { items }: { items: { label: string; to?: string }[] },
) {
  return (
    <Container>
      <nav aria-label="Breadcrumb" className="pt-4">
        <ol className="flex flex-wrap items-center gap-2 text-[14.5px] font-bold">
          {items.map((item, i) => (
            <Fragment key={item.label}>
              {i > 0 && <li aria-hidden className="text-[#9A99AE]">/</li>}
              <li>
                {item.to
                  ? (
                    <Link
                      to={item.to}
                      className="inline-flex min-h-11 items-center text-indigo-dark hover:underline"
                    >
                      {item.label}
                    </Link>
                  )
                  : <span aria-current="page">{item.label}</span>}
              </li>
            </Fragment>
          ))}
        </ol>
      </nav>
    </Container>
  );
}
