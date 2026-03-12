// src/data/config.ts

export const API_URL = "https://back-dev.qualitysmi.com.br/api";
export const API_KEY = "QSMI-dMgusZNNTkABNT7Vhfiydy3N4Lvoq81zipo5gbRR_qu25W5Qie98yEPdh1DGcEaD";

//export const API_URL = "https://sybkmis.qualitysmi.com.br/api";
//export const API_KEY = "QSMI-BrVW4U-c5BX38lebKAjbZ7T4C72l0VIj87ER9v1NYnPKOOvn0Q12aTUhWBOmEOiC";

export const config = {
  company: {
    name: "Best Clima",
    url: "https://bestclimaclimatizadores.com.br",
    logo: "https://bestclimaclimatizadores.com.br/images/logo.png",
    title: "Sistema de Marketing para Internet - Quality SMI",
    description: "",

    contact: {
      phones: {
        fixo: {
          label: "(11) 98392-4544",
          url: "tel:5511983924544",
        },
        whatsapp: {
          label: "(11) 5052-3371",
          url: "https://wa.me/5511983924544",
          share: "https://api.whatsapp.com/send?&text=Olá%2C%20gostaria%20de%20saber%20mais%20informações.",
        },
      },
      email: {
        label: "contato@bestdoors.com.br",
        url: "mailto:contato@bestdoors.com.br",
        share: "mailto:?subject=Veja%20isso!&body=Achei%20que%20você%20gostaria%20dessa%20página:%20https://", // trocar o final da url
      },
      contactType: "customer service",
      availableLanguage: ["Portuguese", "English"],
    },

    address: {
      street: "Rua Francisco Antônio Miranda, 58",
      neighborhood: "Jardim Guarulhos",
      city: "Guarulhos",
      region: "SP",
      postalCode: "07090-140",
      country: "BR",
      url: "https://www.google.com/maps/place/Rua+Francisco+Ant%C3%B4nio+Miranda,+58+Jardim+Guarulhos,+Guarulhos+-+SP+CEP:+07090-140/@-23.4694302,-46.5336887,3a,75y,254.45h,90t/data=!3m4!1e1!3m2!1s5knOqz1wQluVYUhBYeFW0A!2e0!4m2!3m1!1s0x94cef55dc8f3aec3:0x852a3f3031760710?sa=X&ved=1t:3780&ictx=111",
    },

    areaServed: {
      name: "Brazil"
    },

    social: {
      facebook: {
        url: "https://facebook.com/",
        share: "https://www.facebook.com/sharer/sharer.php?u=https://",
        label: "Facebook",
      },
      instagram: {
        url: "https://www.instagram.com/bestcliima",
        label: "Instagram",
      },
      linkedin: "https://www.linkedin.com/company/",
      twitter: {
        url: "",
        share: "https://twitter.com/intent/tweet?url=https://",
        label: "Twitter",
      },
      youtube: "https://www.youtube.com/channel/UCYODxAvV3QlJu0rrJg1m1MQ",
    },
  },

  meta: {
    author: "Quality SMI",
    copyright: "© 2025 Quality SMI",
    robots: "index, follow",
    canonical: "https://www.seusite.com",
    keywords: "tecnologia, inovação, automação, AI",
    geo: {
      region: "BR-SP",
      placename: "São Paulo",
      position: "-23.5505;-46.6333",
    },
    social: {
      type: "website",
      image: "/images/image.jpg",
      title: "Título para Redes Sociais",
      description: "Descrição otimizada para Facebook e LinkedIn.",
    },
  }
};
