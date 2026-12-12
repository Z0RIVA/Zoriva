ZORIVA WEBSITE
==============
Plain static site: upload everything in this folder to any web host.

Pages
  index.html                          landing page (short overview)
  products/<name>/index.html          one page per product, for ads and Google
     ai-smart-glasses, smart-watch, heated-muscle-scraper, neck-shoulder-massager,
     10x50-binoculars, dual-monitor-arm, collapsible-bbq-prep-tub
  Use these product page links in your ads, e.g. https://YOUR-DOMAIN/products/smart-watch/

Changing products, prices or links
  Edit products.js (price, PRICES_AS_OF date, buy_url for Amazon Attribution links,
  status "live"/"soon"/"hidden", SITE_URL). The pages are pre-built HTML, so after
  editing, the pages must be rebuilt with build/build.py (kept outside this folder).

SEO
  Each page has its own title, description, Product schema (JSON-LD), Open Graph tags
  and alt text. Once SITE_URL is set and the pages rebuilt, canonical links,
  og:image and sitemap.xml are added. Submit sitemap.xml in Google Search Console.
