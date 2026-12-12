/* =====================================================================
   ZORIVA PRODUCT LIST  -  edit this file to add, remove or change products.

   One entry per Amazon listing (ASIN). Colour versions of the same product
   share a "family" and are shown as ONE card with colour swatches.

     name     : product name (same for every colour in a family)
     family   : short id that groups colour versions together
     color    : colour name shown on the swatch ("" if only one colour)
     swatch   : swatch colour as a hex code
     asin     : Amazon code; links go to https://www.amazon.com/dp/<ASIN>
     price    : Amazon price, e.g. "59.99" ("" to hide)
     category : one of the four Zoriva moments (filter buttons)
     blurb    : one short line
     image    : photo (path inside images/products/, or a full https:// link)
     featured : true = colour shown first
     buy_url  : (optional) full link for the Buy now button, e.g. an Amazon
                Attribution link for ads. Leave out to use amazon.com/dp/<ASIN>
     rating   : Amazon star rating, typed exactly as Amazon shows it, e.g. "4.4"
                ("" = not shown, e.g. no reviews yet)
     reviews  : number of Amazon ratings, e.g. "128" ("" = not shown)
     status   : "live"   = on sale, with its own product page
                "soon"   = shown in the Coming Soon section, no cart
                "hidden" = not shown anywhere
   ===================================================================== */

const AMAZON_DOMAIN = "https://www.amazon.com"; // change for .co.uk, .ca, etc.

// Your website address, e.g. "https://www.zoriva.com" (no slash at the end).
// Needed for Google (canonical links, sitemap.xml) and link previews.
const SITE_URL = "https://z0riva.github.io/Zoriva";

// After changing this file, rebuild the pages:  python3 build/build.py

// Prices are typed in by hand from Amazon. Update them (and this date)
// whenever you change a price on Amazon, so the site never disagrees.
const PRICES_AS_OF = "10 Dec 2026";
const CURRENCY = "$";

// Star ratings are typed in by hand from each Amazon product page.
// Update them (and this date) now and then so the site never overstates them.
const RATINGS_AS_OF = "";

const PRODUCTS = [
  {
    "name": "ZORIVA AI Smart Glasses",
    "family": "glasses",
    "color": "",
    "swatch": "",
    "asin": "B0HPPDS35Y",
    "price": "79.99",
    "category": "Wanderlust",
    "blurb": "Camera, open-ear audio and real-time translation.",
    "image": "../stories/glasses-product.jpg",
    "featured": true,
    "rating": "",
    "reviews": "",
    "status": "live"
  },
  {
    "name": "ZORIVA Smart Watch",
    "family": "watch",
    "color": "Midnight Black",
    "swatch": "#1d1f24",
    "asin": "B0HMDLVTVC",
    "price": "59.99",
    "category": "Work From Home",
    "blurb": "1.83\" HD display with Bluetooth calling.",
    "image": "../stories/watch-black-product.jpg",
    "featured": true,
    "rating": "",
    "reviews": "",
    "status": "live"
  },
  {
    "name": "ZORIVA Smart Watch",
    "family": "watch",
    "color": "Blush Pink",
    "swatch": "#f2c9c4",
    "asin": "B0HMDL2XPG",
    "price": "59.99",
    "category": "Work From Home",
    "blurb": "1.8\" HD display with Bluetooth calling.",
    "image": "../stories/watch-pink-product.jpg",
    "featured": true,
    "rating": "",
    "reviews": "",
    "status": "live"
  },
  {
    "name": "ZORIVA Heated Muscle Scraper",
    "family": "scraper",
    "color": "",
    "swatch": "",
    "asin": "B0HM3Y3LPL",
    "price": "59.99",
    "category": "Unwind",
    "blurb": "Electric gua sha with heat, vibration and microcurrent.",
    "image": "../stories/scraper-product.jpg",
    "featured": true,
    "rating": "",
    "reviews": "",
    "status": "live"
  },
  {
    "name": "ZORIVA Shoulder & Neck Massager",
    "family": "massager",
    "color": "Green",
    "swatch": "#4f6b4f",
    "asin": "B0GL9B429L",
    "price": "32.99",
    "category": "Unwind",
    "blurb": "Heated 4D kneading that feels like real hands.",
    "image": "../stories/massager-green.jpg",
    "featured": true,
    "rating": "",
    "reviews": "",
    "status": "live"
  },
  {
    "name": "ZORIVA Shoulder & Neck Massager",
    "family": "massager",
    "color": "Black",
    "swatch": "#1d1f24",
    "asin": "B0GL9HCS77",
    "price": "25.95",
    "category": "Unwind",
    "blurb": "Heated 4D kneading that feels like real hands.",
    "image": "../stories/massager-black.jpg",
    "featured": false,
    "rating": "",
    "reviews": "",
    "status": "live"
  },
  {
    "name": "ZORIVA Shoulder & Neck Massager",
    "family": "massager",
    "color": "Silver",
    "swatch": "#c9cdd2",
    "asin": "B0GL9LF3PJ",
    "price": "24.99",
    "category": "Unwind",
    "blurb": "Heated 4D kneading that feels like real hands.",
    "image": "../stories/massager-silver.jpg",
    "featured": false,
    "rating": "",
    "reviews": "",
    "status": "live"
  },
  {
    "name": "ZORIVA 10x50 Binoculars",
    "family": "bino10",
    "color": "",
    "swatch": "",
    "asin": "B0FSWRMS2Q",
    "price": "30.57",
    "category": "Wanderlust",
    "blurb": "Bright 50mm optics for birding, sport and stargazing.",
    "image": "../stories/bino-main.jpg",
    "featured": false,
    "rating": "",
    "reviews": "",
    "status": "live"
  },
  {
    "name": "ZORIVA Dual Monitor Arm",
    "family": "monitor2",
    "color": "",
    "swatch": "",
    "asin": "B0G2JKRB4P",
    "price": "42.68",
    "category": "Work From Home",
    "blurb": "Gas-spring arms for two 13–34\" screens.",
    "image": "../stories/monitor-main.jpg",
    "featured": false,
    "rating": "",
    "reviews": "",
    "status": "live"
  },
  {
    "name": "ZORIVA Collapsible BBQ Prep Tub",
    "family": "bbq",
    "color": "",
    "swatch": "",
    "asin": "B0G2JMNVFX",
    "price": "19.29",
    "category": "BBQ Nights",
    "blurb": "8L tub, cutting board and meat claws in one.",
    "image": "../stories/bbq-3in1.jpg",
    "featured": false,
    "rating": "",
    "reviews": "",
    "status": "live"
  },
  /* ---- Coming soon: listed on Amazon, not yet in stock (10 Dec 2026) ---- */
  {
    "name": "ZORIVA 12x42 HD Binoculars",
    "family": "bino12",
    "color": "Black",
    "swatch": "#1d1f24",
    "asin": "B0HMS57DGX",
    "price": "",
    "category": "Wanderlust",
    "blurb": "Compact HD binoculars for the trail.",
    "image": "../stories/bino12-black.jpg",
    "featured": false,
    "rating": "",
    "reviews": "",
    "status": "soon"
  },
  {
    "name": "ZORIVA 12x42 HD Binoculars",
    "family": "bino12",
    "color": "Green",
    "swatch": "#4f6b4f",
    "asin": "B0HMDGBJ8X",
    "price": "",
    "category": "Wanderlust",
    "blurb": "Compact HD binoculars for the trail.",
    "image": "../stories/bino12-green.jpg",
    "featured": false,
    "rating": "",
    "reviews": "",
    "status": "soon"
  },
  {
    "name": "ZORIVA Laptop Sun Shade & Privacy Hood",
    "family": "shade",
    "color": "",
    "swatch": "",
    "asin": "B0HN8233QT",
    "price": "",
    "category": "Work From Home",
    "blurb": "Glare-free, private screen for 13–16\" laptops.",
    "image": "../stories/laptop-shade.jpg",
    "featured": false,
    "rating": "",
    "reviews": "",
    "status": "soon"
  },
  {
    "name": "ZORIVA Triple Monitor Mount",
    "family": "monitor3",
    "color": "",
    "swatch": "",
    "asin": "B0HT8C3GHD",
    "price": "",
    "category": "Work From Home",
    "blurb": "Three screens, one clean desk.",
    "image": "https://m.media-amazon.com/images/I/21Y13nUIA0L._AC_SL1000_.jpg",
    "featured": false,
    "rating": "",
    "reviews": "",
    "status": "soon"
  },
  {
    "name": "ZORIVA Single Monitor Arm",
    "family": "monitor1",
    "color": "",
    "swatch": "",
    "asin": "B0HT8CZLQV",
    "price": "",
    "category": "Work From Home",
    "blurb": "Adjustable arm for one 13–34\" screen.",
    "image": "https://m.media-amazon.com/images/I/41b6R-Ux38L._AC_SL1000_.jpg",
    "featured": false,
    "rating": "",
    "reviews": "",
    "status": "soon"
  },
  {
    "name": "ZORIVA Dog Car Seat",
    "family": "dogseat",
    "color": "",
    "swatch": "",
    "asin": "B0HS89J2V8",
    "price": "",
    "category": "Wanderlust",
    "blurb": "Quilted velvet booster seat for small dogs.",
    "image": "https://m.media-amazon.com/images/I/41DcJ+t339L._AC_SL1000_.jpg",
    "featured": false,
    "rating": "",
    "reviews": "",
    "status": "soon"
  },
  {
    "name": "ZORIVA Comfort Bike Seat",
    "family": "bikeseat",
    "color": "",
    "swatch": "",
    "asin": "B0HPZVHF9L",
    "price": "",
    "category": "Wanderlust",
    "blurb": "PU leather saddle for men and women.",
    "image": "https://m.media-amazon.com/images/I/31zNG9oJ3nL._AC_SL1000_.jpg",
    "featured": false,
    "rating": "",
    "reviews": "",
    "status": "soon"
  }
];

/* Brand details shown in the page. Fill in when ready. */
const BRAND = {
  tagline: "From your home desk to the open trail to BBQ night, Zoriva covers every essential, thoughtfully made and delivered through Amazon.",
  email: "",          // e.g. "support@zoriva.com"
  storefront: "",     // TODO: Amazon Brand Store link     // Amazon Brand Store link, e.g. https://www.amazon.com/stores/Zoriva/...
  instagram: "",
  facebook: "",
  tiktok: ""
};
