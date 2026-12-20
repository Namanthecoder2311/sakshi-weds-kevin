// The painted scenes. Save a picture in src/art/ with one of these names and the page uses it by itself.
export type ArtName = 'gate' | 'gate-tall' | 'peaks' | 'divine' | 'temple' | 'shivling' | 'cobra' | 'hand-left' | 'hand-right' | 'lehenga' | 'garland' | 'closing';

const files = import.meta.glob('../art/*.{webp,png,jpg,jpeg}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const byName = new Map(Object.entries(files).map(([path, url]) => [path.split('/').pop()!.replace(/\.\w+$/, ''), url]));

export const art = (name: ArtName) => byName.get(name);
