// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.bonzaiseaadventures.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.bonzaiseaadventures.com/","title_tag":"Ocean Adventure Ucluelet Charters | Bonzai Sea Adventures","meta_description":"Exclusive ocean adventure in Ucluelet. Salmon charters, halibut fishing, wildlife tours and scenic Broken Group Islands trips with Bonzai Sea Adventures."},{"page_url":"https://www.bonzaiseaadventures.com/services","title_tag":"Wildlife Tours Ucluelet & Scenic Trips | Bonzai Sea","meta_description":"Explore wildlife tours Ucluelet, scenic Broken Group Islands tours, evening ocean adventures and salmon fishing experiences with Bonzai Sea Adventures."},{"page_url":"https://www.bonzaiseaadventures.com/salmon-and-halibut-charters","title_tag":"Salmon Charters Ucluelet & Halibut Fishing | Bonzai","meta_description":"Guided salmon charters Ucluelet and halibut fishing trips. Local sportfishing for Chinook, Coho, lingcod and more on fully equipped Bonzai Sea Adventures boat."},{"page_url":"https://www.bonzaiseaadventures.com/evening-adventures-1","title_tag":"Broken Group Islands Tours & Scenic Cruises | Bonzai","meta_description":"Relaxing Broken Group Islands tours and scenic evening ocean cruises from Ucluelet. Private custom tours for up to 6 guests with Bonzai Sea Adventures."},{"page_url":"https://www.bonzaiseaadventures.com/wildlife-adventures","title_tag":"Whale Watching Ucluelet & Wildlife Tours | Bonzai","meta_description":"Whale watching Ucluelet and wildlife tours in the Broken Group Islands. Search for whales, bears, eagles, otters and more with Bonzai Sea Adventures."},{"page_url":"https://www.bonzaiseaadventures.com/blog","title_tag":"Salmon Fishing Ucluelet Reports Blog | Bonzai Sea","meta_description":"Latest salmon fishing Ucluelet and halibut charter reports, ocean adventure updates and wildlife sightings from Bonzai Sea Adventures blog."}],"keywords":["Salmon Charters Ucluelet","Halibut Fishing Ucluelet","Wildlife Tours Ucluelet","Ocean Adventure Ucluelet","Salmon Fishing Ucluelet","Custom Tours Ucluelet","Fishing Charters Ucluelet","Broken Group Islands Tours","Fishing Charter","Whale Watching Ucluelet"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "TouristTrip",
  "@id": "https://www.bonzaiseaadventures.com/#touristtrip",
  "name": "Bonzai Sea Adventures – Ocean Charters in Ucluelet, BC",
  "description": "Bonzai Sea Adventures offers exclusive West Coast ocean charters from Ucluelet, BC. Services include salmon and halibut sportfishing charters, wildlife adventures for whale watching and bear viewing, scenic cruises, and custom boat tours in the Broken Group Islands and Pacific Rim National Park.",
  "url": "https://www.bonzaiseaadventures.com/",
  "image": [
    "https://static.wixstatic.com/media/74d78f_06205775b8404d3fb0f88d0a0443a08f~mv2.jpeg/v1/fill/w_114,h_110,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/74d78f_06205775b8404d3fb0f88d0a0443a08f~mv2.jpeg",
    "https://static.wixstatic.com/media/74d78f_2a97c4fcffd3452da2c5a79843e088f5~mv2.jpg/v1/fill/w_122,h_103,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/74d78f_2a97c4fcffd3452da2c5a79843e088f5~mv2.jpg",
    "https://static.wixstatic.com/media/74d78f_fcdb1a4a7fee43509fee76d3b8658425~mv2.jpeg/v1/fill/w_123,h_92,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/74d78f_fcdb1a4a7fee43509fee76d3b8658425~mv2.jpeg"
  ],
  "touristType": "Family-friendly private ocean charters, fishing trips, wildlife viewing and scenic cruises",
  "itinerary": [
    {
      "@type": "TouristAttraction",
      "name": "Salmon and Halibut Charters",
      "description": "Sportfishing charters targeting Chinook salmon, Coho salmon, halibut, lingcod, rockfish and crab with options for 4, 6, 8 and 10 hour trips using local techniques and downriggers.",
      "url": "https://www.bonzaiseaadventures.com/salmon-and-halibut-charters"
    },
    {
      "@type": "TouristAttraction",
      "name": "Wildlife Adventures",
      "description": "3.5–4 hour wildlife charters for whale watching, bear viewing and spotting sealions, seals, porpoises, eagles and otters in Ucluelet harbour, the Broken Group Islands and Pacific Rim National Park.",
      "url": "https://www.bonzaiseaadventures.com/wildlife-adventures"
    },
    {
      "@type": "TouristAttraction",
      "name": "Scenic Adventures",
      "description": "2 hour scenic cruises exploring Ucluelet harbour, the lighthouse from the ocean and the Broken Group Islands with flexible departure times and space for up to 6 guests.",
      "url": "https://www.bonzaiseaadventures.com/evening-adventures-1"
    },
    {
      "@type": "TouristAttraction",
      "name": "Custom Tours",
      "description": "Custom ocean tours, kayak drop offs, diving excursions and taxi services by boat tailored to guest preferences. Available by request.",
      "url": "https://www.bonzaiseaadventures.com/services"
    }
  ],
  "provider": {
    "@type": "LocalBusiness",
    "@id": "https://www.bonzaiseaadventures.com/#localbusiness",
    "name": "Bonzai Sea Adventures",
    "description": "Locally owned, family-operated charter company providing licensed and certified ocean tours, sportfishing trips, wildlife adventures and scenic cruises from Ucluelet, BC.",
    "url": "https://www.bonzaiseaadventures.com/",
    "telephone": "+1-250-574-9325",
    "email": "mailto:davidfrasersemail@gmail.com",
    "image": "https://static.wixstatic.com/media/74d78f_06205775b8404d3fb0f88d0a0443a08f~mv2.jpeg/v1/fill/w_114,h_110,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/74d78f_06205775b8404d3fb0f88d0a0443a08f~mv2.jpeg",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Ucluelet",
      "addressRegion": "BC",
      "addressCountry": "CA"
    },
    "areaServed": {
      "@type": "Place",
      "name": "Ucluelet and Tofino, British Columbia"
    },
    "paymentAccepted": [
      "Credit Card",
      "Debit Card",
      "Cash",
      "Bank Transfer"
    ],
    "priceRange": "$$",
    "foundingDate": "2023",
    "sameAs": []
  },
  "offers": [
    {
      "@type": "Offer",
      "name": "4 Hour Fishing Charter",
      "description": "Half-day salmon and halibut fishing charter targeting Chinook, Coho, halibut, lingcod and rockfish. Includes the option to pull crab traps.",
      "price": "750",
      "priceCurrency": "CAD",
      "url": "https://www.bonzaiseaadventures.com/salmon-and-halibut-charters",
      "availability": "https://schema.org/InStock"
    },
    {
      "@type": "Offer",
      "name": "8 Hour Fishing Charter",
      "description": "Full-day salmon and halibut fishing charter with local techniques and opportunities to target multiple species and pull crab traps.",
      "price": "1350",
      "priceCurrency": "CAD",
      "url": "https://www.bonzaiseaadventures.com/salmon-and-halibut-charters",
      "availability": "https://schema.org/InStock"
    },
    {
      "@type": "Offer",
      "name": "2 Hour Scenic Charter",
      "description": "Scenic cruise through Ucluelet harbour, the lighthouse and Broken Group Islands with up to 6 guests.",
      "price": "350",
      "priceCurrency": "CAD",
      "url": "https://www.bonzaiseaadventures.com/evening-adventures-1",
      "availability": "https://schema.org/InStock"
    },
    {
      "@type": "Offer",
      "name": "3.5–4 Hour Wildlife Charter",
      "description": "Wildlife viewing charter searching for whales, bears, sealions, eagles, porpoises, otters and more in Ucluelet and the Broken Group Islands.",
      "price": "600",
      "priceCurrency": "CAD",
      "url": "https://www.bonzaiseaadventures.com/wildlife-adventures",
      "availability": "https://schema.org/InStock"
    }
  ]
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
