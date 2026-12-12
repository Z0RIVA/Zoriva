ZORIVA WEBSITE, VERSION 2 (new style)
=====================================
Plain static site: upload everything in this folder to your web host
(GitHub Pages: replace the files in the Zoriva repository with these).

Pages
  index.html                      homepage (hero, shop, collections, coming soon, FAQ)
  products/<name>/index.html      one distraction-free page per product (for ads)

Amazon star ratings  ->  ratings.json
  Each page reads ratings.json when it opens, so replacing this ONE file
  updates the ratings on every page. No rebuild needed.
  Copy each rating exactly as Amazon shows it and set "as_of" to the date:
     "B0HMDLVTVC": {"rating": "4.3", "reviews": "128"}
  A product with an empty rating shows no stars. Refresh about once a month.

Prices, products, links  ->  products.js, then rebuild with build/build_v2.py
FAQs                     ->  build/faq_v2.py, then rebuild
