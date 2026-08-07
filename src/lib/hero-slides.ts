export type HeroSlide = {
  id: string;
  image: string;
};

// Placeholder images borrowed from the category tiles — swap these for
// real hero banner images once available.
export const HERO_SLIDES: HeroSlide[] = [
  { id: "slide-1", image: "/categories/computer-science.png" },
  { id: "slide-2", image: "/categories/drawing.png" },
  { id: "slide-3", image: "/categories/general-knowledge.png" },
];
