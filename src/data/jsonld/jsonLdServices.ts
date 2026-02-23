import { generateJsonLdCoverageFromApi } from "../../utils/getApiCoverage";
import { config } from "../config";

const coverage = await generateJsonLdCoverageFromApi();

const areaServed = coverage.map(place => ({
  ...place
}));

export const jsonLdServices = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Consultoria em SEO",
    "provider": {
      "@type": "Organization",
      "name": config.company.name,
      "url": config.company.url,
      "logo": config.company.logo,
    },
    "areaServed": areaServed,
    "description": "Serviços especializados em SEO para melhorar a visibilidade e classificação do seu site nos motores de busca.",
    "url": `${config.company.url}/consultoria-seo`,
  }
];
