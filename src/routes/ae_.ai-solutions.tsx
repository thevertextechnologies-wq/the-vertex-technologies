import { createFileRoute } from "@tanstack/react-router";
import CountryServicePage from "@/components/CountryServicePage";
import { getCountryServicePage } from "@/data/countries";
import { buildSeoHead, SITE_URL } from "@/seo/metadata";

const data = getCountryServicePage("ae", "ai-solutions");

export const Route = createFileRoute("/ae_/ai-solutions")({
  head: () =>
    buildSeoHead({
      title: data.metaTitle,
      description: data.metaDescription,
      url: ``,
    }),
  component: () => <CountryServicePage data={data} />,
});
