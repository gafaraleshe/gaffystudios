/*
 * Films, listed on the home page. Add a project by appending to `work`:
 *
 *   slug      the URL: /work/<slug>
 *   title     e.g. "BRAND 'Film Title'"
 *   video     the YouTube link, embedded on the project page
 *   director  optional, shown as "dir NAME"
 *   credits   optional label/value pairs for the project page
 *
 * Projects render in array order, so put the newest first.
 */

export type Project = {
  slug: string;
  title: string;
  video: string;
  director?: string;
  credits?: [string, string][];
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

export const projectOf = (slug: string) => work.find(p => p.slug === slug);
