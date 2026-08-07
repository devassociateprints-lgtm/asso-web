const SUPABASE_IMAGE_BASE =
  "https://epesoncmxadqeznheycq.supabase.co/storage/v1/object/public/images/category/";

export type Category = {
  slug: string;
  name: string;
  image: string;
};

export const CATEGORIES: Category[] = [
  {
    slug: "prekg-books",
    name: "PreKG Books",
    image: `${SUPABASE_IMAGE_BASE}PreKG.png`,
  },
  {
    slug: "lkg-ukg-term-books",
    name: "LKG & UKG Term Books",
    image: `${SUPABASE_IMAGE_BASE}LKG_UKG.png`,
  },
  {
    slug: "english-writing",
    name: "English Writing",
    image: `${SUPABASE_IMAGE_BASE}English_Writing.png`,
  },
  {
    slug: "tamil-series",
    name: "Tamil Series",
    image: `${SUPABASE_IMAGE_BASE}Tamil_Series.png`,
  },
  {
    slug: "tamil-writing",
    name: "Tamil Writing",
    image: `${SUPABASE_IMAGE_BASE}Tamil_Writing.png`,
  },
  {
    slug: "general-knowledge",
    name: "General Knowledge",
    image: `${SUPABASE_IMAGE_BASE}General_Knowledge.png`,
  },
  {
    slug: "hindi",
    name: "Hindi",
    image: `${SUPABASE_IMAGE_BASE}Hindi.png`,
  },
  {
    slug: "hindi-writing",
    name: "Hindi Writing",
    image: `${SUPABASE_IMAGE_BASE}Hindi_Writing.png`,
  },
  {
    slug: "computer-science",
    name: "Computer Science",
    image: `${SUPABASE_IMAGE_BASE}Computer_Science.png`,
  },
  {
    slug: "drawing",
    name: "Drawing",
    image: `${SUPABASE_IMAGE_BASE}Drawing.png`,
  },
  {
    slug: "other-books",
    name: "Other Books",
    image: `${SUPABASE_IMAGE_BASE}Other_Books.png`,
  },
  {
    slug: "registers",
    name: "Registers",
    image: `${SUPABASE_IMAGE_BASE}Registers.png`,
  },
];
