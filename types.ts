
export type Language = 'ar' | 'en';

export interface Founder {
  id: string;
  name: { ar: string; en: string };
  image: string;
  bio: { ar: string; en: string };
  link: string;
}

export interface StoryEntry {
  id: string;
  name: string;
  type: string;
  plant: string;
  content: string;
  date: string;
}
