import { API_URL, API_KEY } from '../data/config';
import { config } from '../data/config';

let urlSite = config.company.url;

function slugify(...args: string[]) {
  return args
    .filter(Boolean)
    .map(str => str
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "") // remove acentos
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]/g, "") // remove caracteres especiais
    )
    .join("-");
}

export async function generateJsonLdCoverageFromApi() {
  try {
    const response = await fetch(`${API_URL}/enterprises/coverage/${API_KEY}`);
    
    if (!response.ok) {
      console.warn("Erro ao buscar dados da API:", response.statusText);
      return []; // retorna vazio para não quebrar a aplicação
    }

    const data = await response.json();

    if (!data || !Array.isArray(data.countries) || data.countries.length === 0) {
      return []; // Nenhum dado relevante, evita o erro
    }

    const jsonLdList: any[] = [];

    data.countries.forEach((country: any) => {
      if (!country.states) return;

      country.states.forEach((state: any) => {
        if (!state.cities) return;

        state.cities.forEach((city: any) => {
          if (!city.districts) return;

          city.districts.forEach((district: string) => {
            const id = `${urlSite}/#place-${slugify(state.state, city.city, district)}`;

            const place = {
              "@type": "Place",
              "@id": id,
              "name": `${district}, ${city.city} - ${state.state}`,
              "address": {
                "@type": "PostalAddress",
                "addressCountry": country.country,
                "addressRegion": state.state,
                "addressLocality": city.city,
                "streetAddress": district,
              }
            };

            jsonLdList.push(place);
          });
        });
      });
    });

    console.log(jsonLdList);

    return jsonLdList;

  } catch (error) {
    console.error("Erro ao gerar JSON-LD de cobertura:", error);
    return [];
  }
}

