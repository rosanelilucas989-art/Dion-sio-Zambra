export function formatSpanishDate(date: Date): string {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
}

export function isExternalCheckoutConfigured(url: string): boolean {
  const trimmed = url.trim();
  return /^https?:\/\/.+/i.test(trimmed);
}

export function getNextPrinterIndex(currentIndex: number, totalModels: number): number {
  if (totalModels <= 0) return 0;
  return (currentIndex + 1) % totalModels;
}

export function formatPrinterCounter(index: number, total: number): { current: string; total: string } {
  const safeTotal = Math.max(0, total);
  const safeCurrent = safeTotal > 0 ? (index % safeTotal) + 1 : 0;
  return {
    current: String(safeCurrent).padStart(2, '0'),
    total: String(safeTotal).padStart(2, '0'),
  };
}

export function toggleFaqItem(openIndices: ReadonlySet<number>, index: number): Set<number> {
  const next = new Set(openIndices);
  if (next.has(index)) {
    next.delete(index);
  } else {
    next.add(index);
  }
  return next;
}
