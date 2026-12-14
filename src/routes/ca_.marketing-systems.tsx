import { createFileRoute } from "@tanstack/react-router";
import CountryServicePage from "@/components/CountryServicePage";
import { getCountryServicePage } from "@/data/countries";
import { buildSeoHead, SITE_URL } from "@/seo/metadata";

const data = getCountryServicePage("ca", "marketing-systems");

export const Route = createFileRoute("/ca_/marketing-systems")({
  head: () =>
    buildSeoHead({
      title: data.metaTitle,
      description: data.metaDescription,
      url: ``,
    }),
  component: () => <CountryServicePage data={data} />,
});
