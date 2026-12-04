import type { Project } from "@/data/projects";

/** Pretty host for a project link: "https://theneyaclinic.co.uk/x" → "theneyaclinic.co.uk". */
export const linkHost = (url: string) => new URL(url).hostname.replace(/^www\./, "");

/** The project's outcome line: its own `outcome`, else the first "Business impact" in its case study. */
export const projectOutcome = (project: Project) =>
  project.outcome ?? project.caseStudy?.find((slide) => slide.impact)?.impact;

/** Images for the on-page composition, falling back to the cover image. */
export const projectVisuals = (project: Project) =>
  project.gallery ?? [{ src: project.image, alt: project.name }];

/** Opens a project's case study, optionally at a specific slide. */
export type OpenProject = (slug: string, slide?: number) => void;

/**
 * Every image in /img ships as a full WebP (≤1600px) plus a `-sm` 640px
 * variant. `responsiveImage` lets the browser pick; `thumbSrc` is for frames
 * that never render wider than ~320px.
 */
export const thumbSrc = (src: string) => src.replace(/\.webp$/, "-sm.webp");

export const responsiveImage = (src: string, sizes: string) => ({
  src,
  srcSet: `${thumbSrc(src)} 640w, ${src} 1600w`,
  sizes,
});
