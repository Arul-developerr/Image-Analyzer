import type { Difficulty, MemoryCard, ImageItem } from '../types';

export function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildCards(images: ImageItem[], pairs: number): MemoryCard[] {
  const selected = shuffleArray(images).slice(0, pairs);
  const doubled = [...selected, ...selected];
  const shuffled = shuffleArray(doubled);
  return shuffled.map((img, idx) => ({
    id: `card-${idx}-${img.id}`,
    imageId: img.id,
    src: img.src,
    name: img.name,
    isFlipped: false,
    isMatched: false,
    isShaking: false,
  }));
}

export function calculateScore(
  moves: number,
  timeSeconds: number,
  difficulty: Difficulty,
  totalPairs: number
): number {
  const multipliers: Record<Difficulty, number> = { easy: 1, medium: 1.5, hard: 2.5 };
  const base = totalPairs * 100;
  const movePenalty = Math.max(0, moves - totalPairs) * 5;
  const timePenalty = Math.floor(timeSeconds / 10) * 2;
  const raw = Math.max(0, base - movePenalty - timePenalty);
  return Math.round(raw * multipliers[difficulty]);
}

export function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target!.result as string);
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

export function validateImageUrl(url: string): Promise<boolean> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = url;
  });
}

/** Apply simple edge-detection style via Canvas (greyscale + contrast) */
export function applyEdgeEffect(src: string): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d')!;
      ctx.drawImage(img, 0, 0);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const d = imageData.data;
      for (let i = 0; i < d.length; i += 4) {
        const gray = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
        const val = gray > 128 ? 255 : 0;
        d[i] = d[i + 1] = d[i + 2] = val;
      }
      ctx.putImageData(imageData, 0, 0);
      resolve(canvas.toDataURL());
    };
    img.onerror = () => resolve(src);
    img.src = src;
  });
}
