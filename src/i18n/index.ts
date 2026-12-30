import { en } from './en';
import { ar } from './ar';

export type Lang = 'en' | 'ar';
export type Copy = typeof en;

const copies: Record<Lang, Copy> = { en, ar };

export const getCopy = (lang: Lang): Copy => copies[lang];
export const other = (lang: Lang): Lang => (lang === 'en' ? 'ar' : 'en');

/** Both languages come from the same page files: "/" is English, "/ar/" is Arabic. */
export const langPaths = () => [
  { params: { lang: undefined }, props: { lang: 'en' as Lang } },
  { params: { lang: 'ar' }, props: { lang: 'ar' as Lang } },
];

const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

/** Path to a page: page('en', 'work/menuflow/') */
export const page = (lang: Lang, path = '') => `${base}${lang === 'ar' ? 'ar/' : ''}${path}`;

/** Path to a file in /public: asset('favicon.svg') */
export const asset = (path: string) => `${base}${path}`;
