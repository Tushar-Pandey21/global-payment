import { useParams } from "react-router";
import Breadcrumb from "@/components/breadcrumb";
import { getSolution } from "@/data/solutions";
import NotFound from "@/pages/not-found";
import RelatedSolutions from "./components/related-solutions";
import SolutionAudience from "./components/solution-audience";
import SolutionFeatures from "./components/solution-features";
import SolutionHero from "./components/solution-hero";
import SolutionProof from "./components/solution-proof";
import SolutionSteps from "./components/solution-steps";

/** /solutions/:slug */
const SolutionDetail = () => {
  const { slug } = useParams();
  const solution = getSolution(slug);
  if (!solution) return <NotFound />;

  return (
    <div>
      <Breadcrumb
        items={[{ label: "Solutions", to: "/solutions" }, {
          label: solution.name,
        }]}
      />
      <SolutionHero solution={solution} />
      <SolutionAudience audience={solution.audience} />
      <SolutionSteps solution={solution} />
      <SolutionFeatures features={solution.features} />
      <SolutionProof solution={solution} />
      <RelatedSolutions current={solution.slug} />
    </div>
  );
};

export default SolutionDetail;
