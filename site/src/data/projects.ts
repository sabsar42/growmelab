import { getCollection } from 'astro:content';

// Published projects, in order. Files in src/content/projects/ without `"placeholder": false` stay unpublished.
// To bring one back: add its real image, set `"placeholder": false`, and delete its lines in public/_redirects.
export const getProjects = async () =>
  (await getCollection('projects', (p) => !p.data.placeholder)).sort((a, b) => a.data.order - b.data.order);

// Website and app designs only. Social posts are left out where images are cropped to a wide shape.
export const getDesigns = async () =>
  (await getProjects()).filter((p) => p.data.image && p.data.category !== 'Social Media');
