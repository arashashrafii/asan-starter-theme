import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

export interface ImageAsset {
  src: string;
  alt: string;
  title?: string;
}

export interface InlineNode {
  type: "text" | "image";
  text?: string;
  size?: "small" | "normal" | "large";
  isBold?: boolean;
  isItalic?: boolean;
  isBoth?: boolean;
  src?: string;
  alt?: string;
  placement?: string;
}

export interface RichTextBlock {
  type: "paragraph" | "heading" | "gallery";
  align?: "start" | "center" | "end";
  size?: "small" | "normal" | "large";
  level?: number;
  children?: InlineNode[];
  images?: ImageAsset[];
}

export interface RichTextDocument {
  blocks: RichTextBlock[];
}

export interface CollectionCard {
  index: number;
  title?: string;
  date?: string;
  excerpt?: string;
  showExcerpt?: boolean;
  href: string;
  image?: ImageAsset;
  eagerLoading?: boolean;
  categoriesAttr?: string;
}

export interface CollectionListing {
  kind: "portfolio" | "gallery" | "journal" | "content";
  listLayout: "grid" | "list" | "masonry";
  loading: "all" | "show-more" | "pagination";
  pageSize: number;
  showPagination?: boolean;
  pagination?: {
    page: number;
    totalPages: number;
    pageFa: string;
    totalPagesFa: string;
    hasPrev: boolean;
    hasNext: boolean;
    prevHref?: string;
    nextHref?: string;
  };
  showMore?: boolean;
  categoryFilter?: {
    ariaLabel: string;
    categories: Array<{ id: string; name: string }>;
  };
  cards: CollectionCard[];
}

export type ItemField =
  | { kind: "richText"; document: RichTextDocument }
  | { kind: "gallery"; sectionClass: string; images: ImageAsset[] }
  | { kind: "category"; joinedNames: string }
  | { kind: "link"; href: string; label: string }
  | { kind: "date"; value: string }
  | { kind: "plain"; value: string };

export interface CollectionViewBlock {
  type: "collectionView";
  hasCollection: boolean;
  collectionName: string;
  collectionSlug: string;
  listLayout: "grid" | "list" | "masonry";
  kind: "portfolio" | "gallery" | "journal" | "content";
  cards: CollectionCard[];
  selectedItem?: {
    title: string;
    href: string;
    coverImage?: ImageAsset;
    manualDescription?: string;
    fields: ItemField[];
  };
}

export type PageBlock =
  | { type: "richText"; document: RichTextDocument }
  | { type: "gallery"; layout: "grid" | "list" | "masonry"; images: ImageAsset[] }
  | { type: "image"; align: "start" | "center" | "end"; size: "small" | "medium" | "large"; media: ImageAsset }
  | CollectionViewBlock;

export interface RouteData {
  kind?: "home" | "page" | "collection" | "item";
  title?: string;
  description?: string;
  hasHomePage?: boolean;
  heroTitle?: string;
  hasManualDescription?: boolean;
  manualDescription?: string;
  blocks?: PageBlock[];
  fallbackCollection?: CollectionViewBlock;
  pageTitle?: string;
  isMissingProjectsFallback?: boolean;
  eyebrow?: string;
  heading?: string;
  listing?: CollectionListing;
  showH1?: boolean;
  isGallery?: boolean;
  prevItemHref?: string;
  nextItemHref?: string;
  backHref?: string;
  prevArrow?: string;
  nextArrow?: string;
  coverImage?: ImageAsset;
  fields?: ItemField[];
}

export interface StudioData {
  site: {
    name: string;
    tagline: string;
    language: "fa" | "en";
    direction: "rtl" | "ltr";
    phone?: string;
    email?: string;
    logo?: string;
    icon?: string;
    favicon?: string;
  };
  tokens: {
    background: string;
    foreground: string;
    accent: string;
  };
  year: string | number;
  nav: {
    homeTitle: string;
    pages: Array<{ slug: string; title: string }>;
  };
  routes: Record<string, RouteData>;
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = fs.existsSync(path.join(__dirname, "..", "asan-starter"))
  ? path.resolve(__dirname, "..")
  : path.resolve(__dirname, "..", "..");

function loadStudioJson(filename: string): StudioData {
  const filePath = path.join(projectRoot, "asan-starter", "assets", filename);
  return JSON.parse(fs.readFileSync(filePath, "utf-8")) as StudioData;
}

export const studioDataEn: StudioData = loadStudioJson("studio.json");
export const studioDataFa: StudioData = loadStudioJson("studio.fa.json");

export function getStudioData(lang: "en" | "fa"): StudioData {
  return lang === "fa" ? studioDataFa : studioDataEn;
}
