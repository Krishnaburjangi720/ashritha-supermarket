import type { StoreEntry } from '@/data/stores';

export const ALL_AREAS_VALUE = 'all';

export function getUniqueAreas(stores: readonly StoreEntry[]): string[] {
  const seen = new Set<string>();
  const areas: string[] = [];

  for (const store of stores) {
    if (!seen.has(store.area)) {
      seen.add(store.area);
      areas.push(store.area);
    }
  }

  return areas;
}

export function filterStores(
  stores: readonly StoreEntry[],
  query: string,
  selectedArea: string,
): StoreEntry[] {
  const normalizedQuery = query.trim().toLowerCase();
  const normalizedArea = selectedArea.trim();

  return stores.filter((store) => {
    const matchesArea =
      normalizedArea === '' ||
      normalizedArea === ALL_AREAS_VALUE ||
      store.area === normalizedArea;

    if (!matchesArea) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      store.name,
      store.area,
      store.summary,
      ...store.highlights,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}
