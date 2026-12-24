export const SITE = {
  title: '瑋話直說的媒體專欄',
  tagline: '已發表的文章、簡報、語音與短片，都收在這裡。',
  description: '收錄在各媒體發表的專欄文章，並附上對應的簡報、語音與短片。',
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

// 手動排序：order 數字越小越前面；沒填的排在後面，再依日期由新到舊
export const byOrder = (a: any, b: any) => {
  const ao = typeof a.data.order === 'number' ? a.data.order : Infinity;
  const bo = typeof b.data.order === 'number' ? b.data.order : Infinity;
  if (ao !== bo) return ao - bo;
  return b.data.date.valueOf() - a.data.date.valueOf();
};

// 讀者計數器：到 goatcounter.com 註冊後，把你的網站代碼填在引號內（例如 'sungchingwei'）。
// 留空時，網頁底端不會顯示計數器。
export const GOATCOUNTER = 'sungchingwei';

// 即時點閱計數（Supabase）：建好專案後，把「Project URL」與「anon public / publishable key」填在引號內。
// 兩個都有填，網頁上的點閱次數就會即時更新；留空則改用 GoatCounter（最多延遲 4 小時）。
export const SUPABASE_URL = 'https://dntzsabdeybcuzkogmci.supabase.co';
export const SUPABASE_KEY = 'sb_publishable_kyl-xwnVj_9rY2u_X6omAg_nay9Iyyc';
