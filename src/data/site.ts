export const site = {
  name: "Ishaan Sharma",
  role: "Multidisciplinary Visual Creator",
  location: "India",
  // TODO: replace with real contact details
  email: "hello@example.com",
  socials: [
    { name: "Instagram", url: "#" },
    { name: "LinkedIn", url: "#" },
    { name: "Behance", url: "#" },
    { name: "YouTube", url: "#" },
  ],
  resumeUrl: "",
};

export interface Discipline {
  title: string;
  blurb: string;
  services: string[];
}

export const disciplines: Discipline[] = [
  {
    title: "Motion & Title Design",
    blurb:
      "Logo reveals, product films and animated openers built frame by frame, with timing treated as part of the brand.",
    services: ["Logo animation", "Title design", "2D animation", "Product film"],
  },
  {
    title: "Video Editing & Grading",
    blurb:
      "Short-form cuts, brand reels and long-form conversation edits — assembled for rhythm, then graded for mood.",
    services: ["Short-form / reels", "Brand reels", "Long-form & podcast", "Colour grading"],
  },
  {
    title: "Graphic Design & Poster Art",
    blurb:
      "Key art, campaign creatives and typographic experiments where composition carries the whole message.",
    services: ["Poster & key art", "Social campaigns", "Typography", "Advertising creatives"],
  },
  {
    title: "Photo Manipulation & Retouch",
    blurb:
      "Relighting, compositing, colourisation and product retouch — rebuilding a photograph until it reads the way it should.",
    services: ["Retouch & relight", "Compositing", "Colourisation", "Product retouch"],
  },
  {
    title: "Brand Identity",
    blurb:
      "Marks drawn on grid and documented as systems: construction, clear space, palette and lockups included.",
    services: ["Logo design", "Identity systems", "Brand guidelines", "Applications"],
  },
  {
    title: "Editorial, Print & Digital Layout",
    blurb:
      "Magazines, newspapers, menus and web layouts held together by grids that survive real content.",
    services: ["Magazine & editorial", "Newspaper layout", "Print & menus", "Web layouts"],
  },
];

export const toolkit = [
  {
    group: "Graphic Design",
    tools: ["Adobe Photoshop", "Adobe Illustrator", "Adobe InDesign", "CorelDRAW", "Adobe Lightroom", "Figma"],
  },
  {
    group: "Video & Motion",
    tools: ["Adobe Premiere Pro", "Adobe After Effects", "DaVinci Resolve", "Adobe Audition", "Adobe Media Encoder"],
  },
];
