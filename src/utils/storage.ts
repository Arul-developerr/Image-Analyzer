import { DEFAULT_SETTINGS, type AppData, type AppSettings, type ImageItem, type LeaderboardEntry } from '../types';

const STORAGE_KEY = 'memory_app_data';

const SEED_IMAGES: ImageItem[] = [
  { id: 'seed-1', src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80', name: 'Mountain Lake', tags: ['nature', 'mountain', 'lake'], addedAt: Date.now(), isCustom: false },
  { id: 'seed-2', src: 'https://images.unsplash.com/photo-1504214208698-ea1916a2195a?w=400&q=80', name: 'Golden Forest', tags: ['nature', 'forest', 'autumn'], addedAt: Date.now(), isCustom: false },
  { id: 'seed-3', src: 'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=400&q=80', name: 'Playful Dog', tags: ['animal', 'dog', 'cute'], addedAt: Date.now(), isCustom: false },
  { id: 'seed-4', src: 'https://images.unsplash.com/photo-1529778873920-4da4926a72c2?w=400&q=80', name: 'Fluffy Cat', tags: ['animal', 'cat', 'cute'], addedAt: Date.now(), isCustom: false },
  { id: 'seed-5', src: 'https://images.unsplash.com/photo-1471513671800-b09c87e1497c?w=400&q=80', name: 'Sunflower Field', tags: ['nature', 'flower', 'yellow'], addedAt: Date.now(), isCustom: false },
  { id: 'seed-6', src: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=400&q=80', name: 'City Skyline', tags: ['city', 'architecture', 'night'], addedAt: Date.now(), isCustom: false },
  { id: 'seed-7', src: 'https://images.unsplash.com/photo-1484291470158-b8f8d608850d?w=400&q=80', name: 'Ocean Wave', tags: ['nature', 'ocean', 'wave'], addedAt: Date.now(), isCustom: false },
  { id: 'seed-8', src: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400&q=80', name: 'Aerial Mountains', tags: ['nature', 'mountain', 'aerial'], addedAt: Date.now(), isCustom: false },
  { id: 'seed-9', src: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=400&q=80', name: 'Green Hills', tags: ['nature', 'green', 'hills'], addedAt: Date.now(), isCustom: false },
  { id: 'seed-10', src: 'https://images.unsplash.com/photo-1533038590840-1cde6e668a91?w=400&q=80', name: 'Snowy Peak', tags: ['nature', 'snow', 'mountain'], addedAt: Date.now(), isCustom: false },
  { id: 'seed-11', src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80', name: 'Portrait', tags: ['people', 'portrait'], addedAt: Date.now(), isCustom: false },
  { id: 'seed-12', src: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&q=80', name: 'Cute Kitten', tags: ['animal', 'cat', 'kitten'], addedAt: Date.now(), isCustom: false },
];

function getDefaultData(): AppData {
  return {
    images: SEED_IMAGES,
    leaderboard: [],
    settings: DEFAULT_SETTINGS,
  };
}

export function loadAppData(): AppData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultData();
    const parsed = JSON.parse(raw) as Partial<AppData>;
    return {
      images: parsed.images?.length ? parsed.images : SEED_IMAGES,
      leaderboard: parsed.leaderboard ?? [],
      settings: { ...DEFAULT_SETTINGS, ...(parsed.settings ?? {}) },
    };
  } catch {
    return getDefaultData();
  }
}

export function saveAppData(data: AppData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error('Failed to save app data:', e);
  }
}

export function exportData(data: AppData): void {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `memory-game-backup-${Date.now()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function importData(file: File): Promise<AppData> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target!.result as string) as AppData;
        resolve(data);
      } catch {
        reject(new Error('Invalid file format'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
}

export function updateSettings(current: AppData, settings: Partial<AppSettings>): AppData {
  return { ...current, settings: { ...current.settings, ...settings } };
}

export function addImage(current: AppData, image: ImageItem): AppData {
  return { ...current, images: [image, ...current.images] };
}

export function removeImage(current: AppData, id: string): AppData {
  return { ...current, images: current.images.filter(img => img.id !== id) };
}

export function addLeaderboardEntry(current: AppData, entry: LeaderboardEntry): AppData {
  const updated = [entry, ...current.leaderboard]
    .sort((a, b) => b.score - a.score)
    .slice(0, 50);
  return { ...current, leaderboard: updated };
}
