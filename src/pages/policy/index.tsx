import { useParams } from "react-router";
import { getPolicy } from "@/data/policies";
import NotFound from "@/pages/not-found";
import PolicyBody from "./components/policy-body";
import PolicyHero from "./components/policy-hero";

/** /policies/:slug */
const PolicyPage = () => {
  const { slug } = useParams();
  const policy = getPolicy(slug);
  if (!policy) return <NotFound />;

  return (
    <div>
      <PolicyHero />
      <PolicyBody policy={policy} />
    </div>
  );
};

export default PolicyPage;
