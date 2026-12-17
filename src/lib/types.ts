/**
 * An image ready to render.
 * - `pos`: CSS object-position (from the Sanity hotspot or defaults)
 * - `w`: the widest it is ever shown, in px (caps the generated sizes)
 * - `srcset`, `width`, `height`: filled in by the image pipeline (lib/images.ts) or the Sanity CDN
 */
export type Img = { src: string; alt: string; pos?: string; w?: number; srcset?: string; width?: number; height?: number };
export type Link = { label: string; href: string };
export type NavItem = Link & { children?: Link[] };

/** `imageMobile`: optional portrait image served on phones (see lib/breakpoints.ts). */
/** Moving media for a hero slide. `kind` decides the element: an <img> for GIFs, a muted looping <video> for MP4/WebM. */
/** phoneMode 'button': phones show the photo plus a "watch" button that plays the film full-screen
 *  (for wide films with text in the picture, which can't fill a tall screen). */
export type SlideVideo = { kind: 'gif' | 'video'; src: string; mobileSrc?: string; phoneMode: 'autoplay' | 'button'; watchLabel: string };
export type Slide = { image: Img; imageMobile: Img | null; video?: SlideVideo | null; tag: string; title: string; short?: string; meta: string; cta: Link | null };
export type MosaicTile = { image: Img; caption: string };
export type EventCard = { image: Img; tag: string; title: string; meta: string; upcoming?: boolean };
export type Head = { eyebrow: string; heading: string; intro: string };
export type Vertical = { key: string; name: string; short: string; caption: string; description: string; status: 'active' | 'coming-soon'; image: Img | null; href: string; ctaLabel: string };
export type IndustryTile = { name: string; text: string; lead?: string };
export type Edition = { label: string; date: string; venue: string; note: string; status: 'upcoming' | 'past' };
export type Platform = { key: string; name: string; tagline: string; topics: string[]; summary: string; image: Img | null; website: string; editions: Edition[]; cta: Link };
export type Stat = { value: number; suffix: string; label: string; image: Img | null };
export type WallTile = { image: Img; full: Img; ratio: string; caption: string };
export type Industry = { name: string; text: string; count: string; image: Img | null };
export type Logo = { src: string; alt: string; plain: boolean };
export type Button = Link & { style: 'gold' | 'ghost' };

export type Seo = { title: string; description: string; canonical: string; image: string | null; noIndex: boolean; schemaType: string; schemaCustom: string };

export interface Site {
  url: string;
  title: string;
  description: string;
  shareImage: string | null;
  logo: Img;
  nav: NavItem[];
  navCta: Link;
  email: string;
  phones: { label: string; number: string }[];
  address: string;
  hours: string;
  mapQuery: string;
  announcementOn: boolean;
  announcement: { message: string; linkLabel: string; href: string };
  socials: { platform: string; url: string }[];
  floatingSocials: boolean;
  footerCols: FooterCol[];
  footer: { logo: Img; address: string; email: string; phones: { label: string; number: string }[]; hours: string; copyright: string };
}
export type FooterCol = { title: string; href: string; links: Link[] };

export interface Home {
  seo: Seo;
  hero: {
    eyebrow: string;
    heading: string;
    intro: string;
    primaryCta: Link;
    secondaryCta: Link;
    slides: Slide[];
    mosaic: MosaicTile[];
  };
  marquee: { text: string; serif?: boolean }[];
  events: { heading: string; intro: string; items: EventCard[] };
  upcoming: UpcomingSection;
  statement: { image: Img | null; words: string[] };
  stats: Stat[];
  statsHead: Head | null;
  moments: { eyebrow: string; heading: string; tiles: WallTile[] };
  whoWeAre: Head & { body: string; cta: Link };
  verticalsHead: Head;
  verticalsCta: Link | null;
  industriesHead: Head;
  industriesCta: Link | null;
  platformsHead: Head;
  platformsCta: Link | null;
  filmstrip: Img[];
  clients: { eyebrow: string; heading: string; intro: string; partnerTypes: string[]; logos: Logo[] };
  cta: { eyebrow: string; heading: string; text: string; image: Img | null; buttons: Button[] };
}

export type UpcomingEvent = {
  title: string; tag: string; date: string; day: string; month: string; startISO: string; endISO: string;
  location: string; summary: string; website: string; image: Img | null;
};
export type UpcomingSection = {
  show: boolean; eyebrow: string; heading: string; intro: string; emptyTitle: string; emptyText: string; columns: 2 | 3 | 4; limit: number;
  button: Link | null; events: UpcomingEvent[];
};
export type EventItem = { title: string; tag: string; date: string; location: string; summary: string; website: string; image: Img | null; upcoming: boolean };

export type Category = { title: string; slug: string };
export type Article = {
  slug: string; title: string; category: Category | null; date: string; dateISO: string;
  author: { name: string; role: string; photo: Img | null } | null;
  image: Img | null; excerpt: string; bodyHtml: string; seo: Seo;
};

type SectionBase = { eyebrow: string; heading: string; intro: string };
export type Section =
  | (SectionBase & { _type: 'textSection'; paragraphs: string[]; chipsLabel: string; chips: string[]; image: Img | null; cta: Link | null })
  | (SectionBase & { _type: 'groupsSection'; groups: { title: string; caption: string; items: string[] }[] })
  | (SectionBase & { _type: 'listSection'; items: string[] })
  | (SectionBase & { _type: 'featuresSection'; layout: 'auto' | 'rows' | 'grid' | 'cards'; items: { title: string; text: string; image: Img | null }[] })
  | (SectionBase & { _type: 'linkCardsSection'; cards: { title: string; text: string; href: string; image: Img | null }[] })
  | (SectionBase & { _type: 'eventsSection'; showSummaries: boolean; anchor: string; upcomingTitle: string; pastTitle: string; upcoming: EventItem[]; past: EventItem[] })
  | (SectionBase & { _type: 'verticalsSection'; picked?: Vertical[] | null })
  | (SectionBase & { _type: 'industriesSection'; picked?: IndustryTile[] | null })
  | (SectionBase & { _type: 'platformsSection'; picked?: Platform[] | null })
  | (SectionBase & { _type: 'clientsSection'; logos?: Logo[] })
  | (SectionBase & {
      _type: 'articlesSection'; categorySlug: string; showFilters: boolean; limit: number; button: Link | null; emptyText: string;
      /** filled in once every article is loaded */
      articles?: Article[]; categories?: Category[];
    })
  | (SectionBase & {
      _type: 'contactSection'; formHeading: string; formIntro: string; formKey: string; successText: string; failText: string; phoneFieldLabel: string; countryLabel: string;
      emailLabel: string; email: string; phoneLabel: string; phones: { label: string; number: string }[];
      hoursLabel: string; hours: string; addressLabel: string; address: string;
      nameLabel: string; emailFieldLabel: string; orgLabel: string; topicLabel: string; topics: string[]; messageLabel: string;
      note: string; errorText: string; buttonLabel: string;
    });

export interface Page {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  seo: Seo;
  showCta: boolean;
  /** this page's own closing-banner text (empty parts use the homepage banner) */
  pageCta: { eyebrow: string; heading: string; text: string; button: Link | null } | null;
  hero: { eyebrow: string; heading: string; intro: string; image: Img | null; imageMobile: Img | null; shade: 'left' | 'right' | 'none' };
  sections: Section[];
}
