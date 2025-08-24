import { useEffect } from 'react';

const MetaTags = () => {
  useEffect(() => {
    // Thiết lập title
    document.title = "Best Vietnam Tours & Travel Packages 2025/2026 | BestPrice Travel";

    // Thêm meta tags (giữ nguyên như trước)
    const metaTags = [
      { charset: "UTF-8" },
      { "http-equiv": "content-type", content: "text/html; charset=utf-8" },
      { "http-equiv": "X-UA-Compatible", content: "IE=edge" },
      { name: "viewport", content: "width=device-width, initial-scale=1.0, user-scalable=0, maximum-scale=1.0" },
      { name: "format-detection", content: "telephone=no" },
      { name: "description", content: "Discover best Vietnam tours & travel packages for 2025/2026: private and small group trips. Best price & Money-back guarantee. Customize by local experts!" },
      { name: "robots", content: "index,follow" },
      { name: "robots", content: "max-image-preview:large" },
      { name: "dmca-site-verification", content: "bFNjTDF6QnEzVWNKZmNCR01xRWlibGplWE14SmJsNHc3YnZ4bWgvb244ND01" },
      { property: "fb:app_id", content: "2252326611719040" },
      { property: "article:section", content: "Travel" },
      { property: "og:site_name", content: "BestPrice Travel" },
      { property: "og:url", content: "https://www.bestpricetravel.com/vietnam-tours" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_US" },
      { property: "og:title", content: "Best Vietnam Tours & Travel Packages 2025/2026 | BestPrice Travel" },
      { property: "og:image", content: "/images/bestpricetravel-logo-fb-2024.png" },
      { property: "og:description", content: "Discover best Vietnam tours & travel packages for 2025/2026: private and small group trips. Best price & Money-back guarantee. Customize by local experts!" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:site", content: "@Bestpricevn" },
      { name: "twitter:title", content: "Best Vietnam Tours & Travel Packages 2025/2026 | BestPrice Travel" },
      { name: "twitter:description", content: "Discover best Vietnam tours & travel packages for 2025/2026: private and small group trips. Best price & Money-back guarantee. Customize by local experts!" },
      { name: "twitter:image", content: "https://d13jio720g7qcs.cloudfront.net/assets/img/bestpricetravel-logo-fb-2024.png" },
      { name: "twitter:image:alt", content: "Best Vietnam Tours & Travel Packages 2025/2026 | BestPrice Travel" },
      { name: "p:domain_verify", content: "09471827cf5e18fe3ccdb29d66f33fe1" },
    ];

    metaTags.forEach(tag => {
      const existing = document.head.querySelector(`meta[${Object.keys(tag)[0]}="${Object.keys(tag)[0] === 'charset' ? 'charset' : Object.keys(tag)[0]}"][content="${tag.content || ''}"]`);
      if (existing) {
        if (tag.content) existing.content = tag.content;
      } else {
        const meta = document.createElement('meta');
        if (tag.charset) meta.charset = tag.charset;
        if (tag["http-equiv"]) meta.httpEquiv = tag["http-equiv"];
        if (tag.name) meta.name = tag.name;
        if (tag.property) meta.property = tag.property;
        if (tag.content) meta.content = tag.content;
        document.head.appendChild(meta);
      }
    });

    // Thêm link tags (cập nhật đường dẫn CSS từ public)
    const linkTags = [
      { rel: "icon", type: "image/png", href: "/images/favicon.png" },
      { rel: "icon", type: "image/png", href: "/images/dmca.png" },
      { rel: "canonical", href: "https://www.bestpricetravel.com/vietnam-tours" },
      { rel: "alternate", href: "https://www.bestpricetravel.com/vietnam-tours", hreflang: "en" },
      { rel: "alternate", href: "https://www.bestpricetravel.com/vietnam-tours", hreflang: "x-default" },
      { rel: "alternate", href: "https://www.bestpricetravel.com/en-au/vietnam-tours", hreflang: "en-au" },
      { rel: "alternate", href: "https://www.bestpricetravel.com/en-sg/vietnam-tours", hreflang: "en-sg" },
      { rel: "alternate", href: "https://www.bestpricetravel.com/en-eu/vietnam-tours", hreflang: "en-eu" },
      { rel: "alternate", href: "https://www.bestpricetravel.com/en-uk/vietnam-tours", hreflang: "en-uk" },
      { rel: "alternate", href: "https://www.bestpricetravel.com/en-us/vietnam-tours", hreflang: "en-us" },
      { rel: "alternate", href: "https://www.bestpricetravel.com/en-ca/vietnam-tours", hreflang: "en-ca" },
      { rel: "alternate", href: "https://www.bestpricetravel.com/en-in/vietnam-tours", hreflang: "en-in" },
      { rel: "alternate", href: "https://www.bestpricetravel.com/es-es/vietnam-tours", hreflang: "es-es" },
      { rel: "stylesheet", href: "/src/assets/css/styles/tour.min.93afbe8755.css" },
      { rel: "stylesheet", href: "/src/assets/css/styles/tour_detail.min.ec7d16f33b.css" },
      { rel: "stylesheet", href: "https://cdn.jsdelivr.net/npm/flatpickr/dist/flatpickr.min.css" },
      { rel: "stylesheet", href: "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" },
      { rel: "stylesheet", href: "https://cdnjs.cloudflare.com/ajax/libs/OwlCarousel2/2.3.4/assets/owl.carousel.min.css" },
      { rel: "stylesheet", href: "https://cdnjs.cloudflare.com/ajax/libs/OwlCarousel2/2.3.4/assets/owl.theme.default.min.css" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Roboto:wght@400;500&display=swap" },
    ];

    linkTags.forEach(tag => {
      const existing = document.head.querySelector(`link[rel="${tag.rel}"][href="${tag.href}"]`);
      if (!existing) {
        const link = document.createElement('link');
        link.rel = tag.rel;
        if (tag.type) link.type = tag.type;
        link.href = tag.href;
        if (tag.hreflang) link.hreflang = tag.hreflang;
        document.head.appendChild(link);
      }
    });

    // Dọn dẹp khi component unmount
    return () => {
      metaTags.forEach(tag => {
        const key = Object.keys(tag)[0];
        const existing = document.head.querySelector(`meta[${key}="${key === 'charset' ? 'charset' : tag[key]}"][content="${tag.content || ''}"]`);
        if (existing && !document.head.querySelectorAll(`meta[${key}="${key === 'charset' ? 'charset' : tag[key]}"]`).length > 1) {
          document.head.removeChild(existing);
        }
      });
      linkTags.forEach(tag => {
        const existing = document.head.querySelector(`link[rel="${tag.rel}"][href="${tag.href}"]`);
        if (existing) document.head.removeChild(existing);
      });
    };
  }, []);

  return null;
};

export default MetaTags;