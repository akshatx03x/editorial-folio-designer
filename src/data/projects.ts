import { m } from "./media";

export type MediaType = "image" | "video";
export type Ratio = "portrait" | "landscape" | "square" | "tall";

export interface MediaItem {
  type: MediaType;
  src: string;
  poster?: string;
  ratio: Ratio;
  caption?: string;
}

export interface Project {
  id: string;
  title: string;
  discipline: string;
  tags: string[];
  year: string;
  client?: string;
  tools: string[];
  summary: string;
  description: string;
  rationale?: string;
  featured?: boolean;
  cover: MediaItem;
  media: MediaItem[];
}

const img = (key: string, ratio: Ratio = "landscape", caption?: string): MediaItem => ({
  type: "image",
  src: m(key),
  ratio,
  caption,
});

const vid = (key: string, ratio: Ratio = "landscape", caption?: string): MediaItem => ({
  type: "video",
  src: m(`${key}.mp4`),
  poster: m(`${key}_poster.jpg`),
  ratio,
  caption,
});

export const DISCIPLINE_FILTERS = [
  "everything",
  "motion graphics",
  "video editing",
  "graphic design",
  "photo manipulation",
  "brand identity",
  "editorial & print",
  "digital",
];

export const projects: Project[] = [
  {
    id: "zara-fragrance-film",
    title: "Zara — Fragrance Film",
    discipline: "motion graphics",
    tags: ["motion graphics", "product animation", "advertising"],
    year: "2025",
    client: "Concept / Spec work",
    tools: ["After Effects", "Illustrator", "Photoshop"],
    summary: "A colour-blocked product film built entirely from animated paper-wave textures.",
    description:
      "A spec commercial for a fragrance launch, animated as a series of colour-blocked panels. Sculpted wave textures move behind the bottle so the product stays still while the world around it breathes — a rhythm that reads as luxury without a single hard cut.",
    rationale:
      "Fragrance sells atmosphere, not features. The edit leans on soft motion, tight colour pairings and typographic restraint so the bottle remains the only sharp object on screen.",
    featured: true,
    cover: vid("aftereffects__zara_main_video", "landscape"),
    media: [vid("aftereffects__zara_main_video", "landscape", "Full film — 12s")],
  },
  {
    id: "logo-reveals",
    title: "Logo Reveals — Google, ROG, Xtreme",
    discipline: "motion graphics",
    tags: ["motion graphics", "title design", "2d animation"],
    year: "2025",
    client: "Studies / Spec work",
    tools: ["After Effects", "Illustrator"],
    summary: "Three brand logos, three different animation languages.",
    description:
      "A set of short logo animations exploring how much personality can live in three seconds. The Google mark resolves through soft geometric assembly, the ROG reveal is cut with laser light and speed, and the Xtreme mark is carved out of dark, textured motion.",
    rationale:
      "Each reveal is built from the brand's own visual logic rather than a reusable template — timing, easing and sound-space all change with the mark.",
    featured: true,
    cover: vid("aftereffects__rog_logo", "landscape"),
    media: [
      vid("aftereffects__rog_logo", "landscape", "ROG — laser reveal"),
      vid("aftereffects__google_logo_animation", "landscape", "Google — geometric assembly"),
      vid("aftereffects__practical_test_after_effects", "landscape", "Xtreme — textured mark reveal"),
    ],
  },
  {
    id: "short-form-edits",
    title: "Short-Form Edits",
    discipline: "video editing",
    tags: ["video editing", "short-form content", "reels", "storytelling"],
    year: "2025",
    tools: ["Premiere Pro", "After Effects", "DaVinci Resolve"],
    summary: "Vertical edits built on rhythm, kinetic captions and hard sound cues.",
    description:
      "A run of vertical edits made for feeds: gym cuts timed to impact sounds, a night-ride sequence, a product beat and typographic openers. Each one is structured to survive the first second of a scroll.",
    rationale:
      "Short-form lives or dies on pacing. Cuts land on transients, captions are set as design rather than afterthought, and every edit holds one idea only.",
    featured: true,
    cover: vid("premiere__Video-52", "portrait"),
    media: [
      vid("premiere__Video-52", "portrait", "Kinetic caption edit"),
      vid("premiere__Video-515", "portrait", "Typographic opener"),
      vid("premiere__Video-680", "portrait", "Night ride"),
      vid("premiere__Video-768", "portrait", "Product beat"),
      vid("premiere__Video-894", "landscape", "Winter title sequence"),
    ],
  },
  {
    id: "colour-grading-studies",
    title: "Colour Grading Studies",
    discipline: "video editing",
    tags: ["colour grading", "cinematic editing", "video editing"],
    year: "2025",
    tools: ["DaVinci Resolve", "Premiere Pro", "Lumetri"],
    summary: "Three graded landscapes — teal coasts, waterfalls and deep forest.",
    description:
      "Grading exercises on landscape footage, each pushed toward a distinct emotional temperature: a cold cinematic coast, a high-contrast waterfall, and a saturated forest interior.",
    rationale:
      "The point of a grade is not a look-up table — it is deciding where the eye should rest. Each study protects skin-adjacent midtones and lets the highlights carry the mood.",
    cover: vid("premiere__color_grading_02", "landscape"),
    media: [
      vid("premiere__color_grading_02", "landscape", "Coastal — cool cinematic"),
      vid("premiere__color_grading_03", "landscape", "Falls — high contrast"),
      vid("premiere__color_grading_05", "landscape", "Forest — saturated interior"),
    ],
  },
  {
    id: "brand-reel",
    title: "Brand Reel",
    discipline: "video editing",
    tags: ["commercial video", "brand film", "video editing"],
    year: "2025",
    tools: ["Premiere Pro", "After Effects"],
    summary: "A compact brand cut-down assembled for social distribution.",
    description:
      "A short brand reel built from sport and lifestyle footage, cut to a single momentum curve — establish, escalate, resolve — and finished for muted autoplay.",
    cover: vid("premiere__brand_reel", "landscape"),
    media: [vid("premiere__brand_reel", "landscape", "Brand reel — 43s")],
  },
  {
    id: "podcast-long-form",
    title: "Long-Form Podcast Edit",
    discipline: "video editing",
    tags: ["long-form", "podcast", "multicam", "storytelling"],
    year: "2025",
    tools: ["Premiere Pro", "Audition"],
    summary: "Multicam conversation editing with typographic emphasis.",
    description:
      "A long-form interview edit: camera changes motivated by who is speaking, dead air removed without breaking cadence, and on-screen text used to lift the strongest lines.",
    rationale:
      "In conversation editing the invisible work matters most — audio levels, breath edits and reaction timing keep a viewer for minutes rather than seconds.",
    cover: vid("premiere__podcast", "landscape"),
    media: [vid("premiere__podcast", "landscape", "Interview edit — excerpt")],
  },
  {
    id: "movie-posters",
    title: "Poster Series — Film & Game",
    discipline: "graphic design",
    tags: ["poster design", "photo manipulation", "key art", "typography"],
    year: "2025",
    client: "Concept / Spec work",
    tools: ["Photoshop", "Illustrator"],
    summary: "Key-art posters spanning horror, thriller, game and product launch.",
    description:
      "Four posters, four genres. A game-cover homage built from illustrated portraits, a thriller sheet where a clock face becomes the subject, a horror one-sheet held together by dripping type, and a motorcycle launch poster lit like a night highway.",
    rationale:
      "Key art has one job: hold a wall from ten feet away and reward a second look up close. Each composition sets one dominant focal point, then hides detail in the shadows.",
    featured: true,
    cover: img("photoshop__movie_poster_3.jpg", "portrait"),
    media: [
      img("photoshop__movie_poster_3.jpg", "portrait", "Thriller one-sheet"),
      img("photoshop__movie_poster_4.jpg", "portrait", "Horror one-sheet"),
      img("photoshop__movie_poster_1.jpg", "portrait", "Game cover study"),
      img("photoshop__movie_poster_2.jpg", "portrait", "Motorcycle launch poster"),
    ],
  },
  {
    id: "magazine-covers",
    title: "Magazine Covers & Spreads",
    discipline: "editorial & print",
    tags: ["editorial design", "magazine", "typography", "layout"],
    year: "2025",
    tools: ["Photoshop", "InDesign", "Illustrator"],
    summary: "Cover systems for motorcycling and luxury watch titles.",
    description:
      "Editorial covers and inside pages built on strict grids: a motorcycling title with aggressive red-on-sand headlines, and two watch features where product photography sits inside oversized, cropped typography.",
    rationale:
      "Covers were designed as systems, not one-offs — masthead, deck and cover lines each hold a fixed position so an issue can be rebuilt in minutes.",
    featured: true,
    cover: img("photoshop__magazine_3.jpg", "portrait"),
    media: [
      img("photoshop__magazine_3.jpg", "portrait", "Watch feature — cover"),
      img("photoshop__magazine_4.jpg", "portrait", "Watch feature — spread"),
      img("photoshop__magazine_1.jpg", "portrait", "Motorcycling title — cover"),
    ],
  },
  {
    id: "typographic-portraits",
    title: "Typographic Portraits",
    discipline: "graphic design",
    tags: ["typography", "experimental", "portrait"],
    year: "2025",
    tools: ["Photoshop", "Illustrator"],
    summary: "Faces built entirely out of type, with no photographic detail left.",
    description:
      "A series where portraits are rendered only in words — weight, size and letter spacing replace tone and shadow. One is monochrome and dense, one uses typeface names as texture, one glows in ink-bleed colour.",
    rationale:
      "Type as image forces total discipline on value: legibility has to survive at the size of an eyelid while the whole face still reads across a room.",
    featured: true,
    cover: img("photoshop__typography_2.jpg", "portrait"),
    media: [
      img("photoshop__typography_2.jpg", "portrait", "Futura study"),
      img("photoshop__typography_3.jpg", "portrait", "Warm ink study"),
      img("photoshop__typography_1.jpg", "portrait", "Monochrome study"),
    ],
  },
  {
    id: "master-chef-campaign",
    title: "Master Chef — Social Campaign",
    discipline: "graphic design",
    tags: ["social media design", "advertising creatives", "campaign design"],
    year: "2025",
    client: "Master Chef (Food & Cakes)",
    tools: ["Photoshop", "Illustrator", "After Effects"],
    summary: "A food brand's promotional set, from feed posts to animated offers.",
    description:
      "Campaign creatives for a food brand: offer-led feed posts, an editorial-styled 'Off the Grid' promo, a stacked-frame product layout and short animated cuts for stories.",
    rationale:
      "Promotional design usually shouts. Here the offer stays loud while the photography is given editorial framing, so the brand still looks worth its price.",
    cover: img("photoshop__marketing_jpg_form.jpg", "landscape"),
    media: [
      img("photoshop__marketing_jpg_form.jpg", "landscape", "Summer offer creative"),
      img("photoshop__instagram_ads_jpg_form.jpg", "square", "Feed post mockup"),
      img("photoshop__pramotional_jpg.jpg", "square", "Stacked-frame promo"),
      { type: "video", src: m("photoshop__gif_1__1_.mp4"), ratio: "square", caption: "Animated story cut" },
      { type: "video", src: m("photoshop__gif_2.mp4"), ratio: "square", caption: "Animated story cut" },
    ],
  },
  {
    id: "jewellery-retouch",
    title: "Jewellery — Product Retouch",
    discipline: "photo manipulation",
    tags: ["product retouch", "photo manipulation", "advertising creatives"],
    year: "2025",
    tools: ["Photoshop", "Lightroom"],
    summary: "Gold rebuilt highlight by highlight, from flat capture to catalogue finish.",
    description:
      "Retouching work on gold jewellery: metal separated from skin, warmth rebuilt in the highlights, stones cleaned and re-lit, and background tone flattened so the piece carries the frame. Shown against the untouched capture.",
    rationale:
      "Jewellery retouching is a study in specular control — every highlight has to look cast by a real light, or the metal stops reading as gold.",
    featured: true,
    cover: img("photoshop__jewellery_highlifgt_2.jpg", "portrait"),
    media: [
      img("photoshop__jewellery_highlifgt_2.jpg", "portrait", "Necklace — before / after"),
      img("photoshop__jewellery_highlifgt_1.jpg", "portrait", "Choker — before / after"),
      img("photoshop__jewellery_highlifgt_3.jpg", "portrait", "Portrait set — before / after"),
    ],
  },
  {
    id: "retouch-before-after",
    title: "Retouch & Colour — Before / After",
    discipline: "photo manipulation",
    tags: ["photo manipulation", "colour grading", "compositing"],
    year: "2025",
    tools: ["Photoshop", "Lightroom", "Camera Raw"],
    summary: "Interiors and landscapes rebuilt with light that was never there.",
    description:
      "A set of retouch studies: an overcast coastline turned to cold night, flat interiors re-lit with directional sunset, and a forest stream pushed to a saturated, cinematic green. Each is presented as an honest before and after.",
    rationale:
      "Relighting a scene is composition work, not filter work — shadows are redrawn to match a new light source before any colour is touched.",
    cover: img("photoshop__6new.jpg", "landscape"),
    media: [
      img("photoshop__6new.jpg", "landscape", "Interior — sunset relight"),
      img("photoshop__My_Cozy_Living_Room.jpg", "landscape", "Living room — warm relight"),
      img("photoshop__13.jpg", "landscape", "Coast — day to night"),
      img("photoshop__54.jpg", "landscape", "Window portrait — relight"),
      img("photoshop__1.jpg", "landscape", "Stream — colour push"),
      img("photoshop__wotk2_new.jpg", "landscape", "Jetty — teal grade"),
    ],
  },
  {
    id: "mono-to-colour",
    title: "Mono to Colour",
    discipline: "photo manipulation",
    tags: ["photo manipulation", "colourisation", "compositing"],
    year: "2025",
    tools: ["Photoshop"],
    summary: "Black and white frames colourised by hand, one surface at a time.",
    description:
      "Colourisation studies: a black rose brought back to deep red on green, classic cars painted in candy tones, and a monochrome jetty opened into turquoise sky and water.",
    rationale:
      "Hand colourisation exposes every weakness in a mask. Surfaces are treated separately so paint, foliage and sky each keep their own material behaviour.",
    cover: img("photoshop__black_and_white_1.jpg", "landscape"),
    media: [
      img("photoshop__black_and_white_1.jpg", "landscape", "Rose"),
      img("photoshop__black_and_white_2.jpg", "landscape", "Cars"),
      img("photoshop__black_and_white_3.jpg", "landscape", "Jetty"),
    ],
  },
  {
    id: "roaming-routes-identity",
    title: "Roaming Routes — Visual Identity",
    discipline: "brand identity",
    tags: ["brand identity", "logo design", "identity system"],
    year: "2025",
    client: "Roaming Routes (concept)",
    tools: ["Illustrator"],
    summary: "A travel brand mark, drawn on grid and documented as a full system.",
    description:
      "Identity work for a travel brand: a globe-and-route monogram built from a compass form, delivered with construction geometry, clear space, typeface specification and a five-colour palette, plus mono and single-colour lockups for real-world use.",
    rationale:
      "A logo is only finished when someone else can apply it correctly. The explanation sheets exist so the mark survives contact with printers, partners and small sizes.",
    featured: true,
    cover: img("illustrator__logo_new.jpg", "landscape"),
    media: [
      img("illustrator__logo_new.jpg", "landscape", "Element explanation sheet"),
      img("illustrator__logo_new_p-1.jpg", "portrait", "Colour lockups"),
      img("illustrator__logo_new_p-2.jpg", "landscape", "Construction & clear space"),
      img("illustrator__logo_new_p-3.jpg", "landscape", "Typeface & palette"),
    ],
  },
  {
    id: "buble-drink-menu",
    title: "Buble Drink — Menu System",
    discipline: "editorial & print",
    tags: ["print design", "menu design", "layout", "illustration"],
    year: "2025",
    client: "Buble Drink (concept)",
    tools: ["CorelDRAW", "Illustrator"],
    summary: "A cocktail menu suite: covers, illustrated pages and back matter.",
    description:
      "A full print menu for a drinks brand — illustrated cover, priced cocktail and coffee pages on a shared grid, and a closing page carrying brand contact details and a QR code.",
    rationale:
      "Menus are read in low light, quickly. Prices are set on a hard right axis and illustrations are used as anchors so the eye can jump between items without losing its place.",
    cover: img("coreldraw__cover_page_p-1.jpg", "portrait"),
    media: [
      img("coreldraw__cover_page_p-1.jpg", "portrait", "Cover"),
      img("coreldraw__menu_1_p-1.jpg", "portrait", "Cocktails"),
      img("coreldraw__menu_2_p-1.jpg", "portrait", "Mojitos & coffee"),
      img("coreldraw__full_pdf_p-2.jpg", "portrait", "Inside pages"),
      img("coreldraw__full_pdf_p-3.jpg", "portrait", "Inside pages"),
      img("coreldraw__last_page_p-1.jpg", "portrait", "Back matter"),
    ],
  },
  {
    id: "hot-news-editorial",
    title: "Hot News — Newspaper Layout",
    discipline: "editorial & print",
    tags: ["editorial design", "newspaper", "layout", "typography"],
    year: "2025",
    tools: ["InDesign", "Photoshop"],
    summary: "A front page built on a true newspaper grid.",
    description:
      "A newspaper front page exercise: masthead, multi-column text flow, cut-out photo collage and boxed sidebars, all held on a strict baseline grid.",
    rationale:
      "Newspaper design is hierarchy under pressure. The page is built so a reader can enter at four different points and still find the lead story first.",
    cover: img("indesign__newspaper_p-1.jpg", "portrait"),
    media: [img("indesign__newspaper_p-1.jpg", "portrait", "Front page")],
  },
  {
    id: "mercedes-banner-set",
    title: "Automotive Web Banner Set",
    discipline: "digital",
    tags: ["advertising creatives", "web banners", "campaign design"],
    year: "2025",
    client: "Concept / Spec work",
    tools: ["Photoshop", "Illustrator"],
    summary: "One campaign idea resized across eleven standard ad formats.",
    description:
      "A display campaign for a luxury car, adapted across every common IAB banner size — from 728x90 leaderboards down to 120x240 verticals — with the headline, car and logo re-balanced for each frame.",
    rationale:
      "Resizing is redesign. Each format keeps the same idea while changing crop and type scale so nothing is squeezed into a shape it was not drawn for.",
    cover: img("photoshop__web_banner.jpg", "landscape"),
    media: [img("photoshop__web_banner.jpg", "landscape", "Full format set")],
  },
  {
    id: "web-layouts",
    title: "Web Layout Studies",
    discipline: "digital",
    tags: ["web design", "layout", "art direction"],
    year: "2025",
    tools: ["Photoshop", "Figma"],
    summary: "Three interface layouts: weddings, events and furniture retail.",
    description:
      "Layout studies for three very different products — a cinematic wedding photography site, an event discovery listing page, and a furniture store category page — each designed around its own browsing behaviour.",
    rationale:
      "Interface layout is decided by intent: dreaming, filtering or buying. The three layouts share nothing except discipline about spacing and type scale.",
    cover: img("photoshop__web_layout_1.jpg", "landscape"),
    media: [
      img("photoshop__web_layout_1.jpg", "landscape", "Wedding photography"),
      img("photoshop__web_layout_2.jpg", "landscape", "Event discovery"),
      img("photoshop__web_layout_3.jpg", "landscape", "Furniture retail"),
    ],
  },
];

export const getProjectById = (id: string) => projects.find((p) => p.id === id);

export const featuredProjects = projects.filter((p) => p.featured);
