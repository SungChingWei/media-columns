export const SITE = {
  title: '瑋話直說的媒體專欄',
  tagline: '已發表的文章、影片與短影音，都收在這裡。',
  description: '收錄在各媒體發表的專欄文章，並附上對應的 YouTube 影片與短影音。',
};

export const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const u = (p = '') => `${base}${p}`;

export function ytId(input: string): string {
  const m = input.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/);
  return m ? m[1] : input.trim();
}

export const fmt = (d: Date) =>
  d.toLocaleDateString('zh-TW', { year: 'numeric', month: '2-digit', day: '2-digit' });

export const CATEGORIES = [
  { slug: 'education', label: '教育' },
  { slug: 'current', label: '時事' },
] as const;
