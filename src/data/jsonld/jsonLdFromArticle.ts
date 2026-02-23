// src/data/jsonld/jsonLdFromArticle.ts

import type { Article } from '../article'; // ou copie a interface diretamente

export const generateJsonLdFromArticle = (article: Article) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": `${article.slug}`
  },
  "headline": article.title,
  "description": article.description,
  "image": article.image ? [article.image] : [],
  "author": article.author
    ? {
        "@type": "Person",
        "name": article.author.name,
        "url": article.author.profileUrl,
        "sameAs": article.author.sameAs
      }
    : undefined,
  "publisher": {
    "@type": "Organization",
    "name": article.author?.name || "Sua Empresa",
    "logo": {
      "@type": "ImageObject",
      "url": "https://www.seusite.com.br/imagens/logo.png"
    }
  },
  "datePublished": article.createdAt,
  "dateModified": article.updatedAt,
  "keywords": article.tags?.map((tag) => tag.name).join(', ') || ''
});
