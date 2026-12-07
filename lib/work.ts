/*
 * Film work, shown on the home page ("selected work") and on each section
 * page. Add a project by appending to `work`:
 *
 *   slug      the URL: /work/<slug>
 *   title     e.g. "BRAND 'Film Title'"
 *   section   which nav section it belongs to (see `sections`)
 *   video     the YouTube link, embedded on the project page
 *   cover     optional 16:9 still in /public; defaults to the YouTube thumbnail
 *   director  optional, shown as "dir NAME"
 *   credits   optional label/value pairs for the project page
 *   selected  true to show it on the home page
 *
 * Projects render in array order, so put the newest first.
 */

export const sections = [
  { slug: "commercial", label: "commercial" },
  { slug: "music-video", label: "music video" },
  { slug: "narrative", label: "narrative" },
  { slug: "events", label: "events" },
] as const;

export type SectionSlug = (typeof sections)[number]["slug"];

export type Project = {
  slug: string;
  title: string;
  section: SectionSlug;
  video: string;
  cover?: string;
  director?: string;
  credits?: [string, string][];
  selected?: boolean;
};

export const work: Project[] = [];

export const YOUTUBE_URL = "https://www.youtube.com/@gafaraleshe";
export const INSTAGRAM_URL = "https://instagram.com/gaffystudios";
export const EMAIL = "contact@shotbygafar.com";

export function youtubeId(url: string) {
  return url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/
  )?.[1];
}

export function embedUrl(url: string) {
  const id = youtubeId(url);
  return id
    ? `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1`
    : undefined;
}

export function coverOf(p: Project) {
  if (p.cover) return p.cover;
  const id = youtubeId(p.video);
  return id ? `https://i.ytimg.com/vi/${id}/maxresdefault.jpg` : undefined;
}

export const sectionOf = (slug: string) => sections.find(s => s.slug === slug);
export const workIn = (slug: string) => work.filter(p => p.section === slug);
export const projectOf = (slug: string) => work.find(p => p.slug === slug);
