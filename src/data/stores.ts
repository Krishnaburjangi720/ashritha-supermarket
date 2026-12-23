export interface StoreEntry {
  readonly id: string;
  readonly name: string;
  readonly isSample: boolean;
  readonly sampleLabel: string;
  readonly area: string;
  readonly summary: string;
  readonly address: string | null;
  readonly addressPlaceholder: string;
  readonly openingHours: string | null;
  readonly hoursPlaceholder: string;
  readonly facilities: readonly string[] | null;
  readonly facilitiesPlaceholder: string;
  readonly directionsUrl: string | null;
  readonly directionsPlaceholder: string;
  readonly highlights: readonly string[];
}

export const SAMPLE_STORES: readonly StoreEntry[] = [
  {
    id: 'demo-market-a',
    name: 'Demo Market A',
    isSample: true,
    sampleLabel: 'Sample Store',
    area: 'Sample Area — North',
    summary:
      'Fictional sample store entry illustrating a full-format neighbourhood Ashritha Supermarket layout across all six core departments.',
    address: null,
    addressPlaceholder: 'Verified street address — pending client input',
    openingHours: null,
    hoursPlaceholder: 'Verified opening hours — pending client input',
    facilities: null,
    facilitiesPlaceholder: 'In-store facilities — to be confirmed when verified',
    directionsUrl: null,
    directionsPlaceholder: 'Directions link — added once verified address is supplied',
    highlights: [
      'Demonstrates full six-department editorial card',
      'Sample entry — fictional data for layout preview',
    ],
  },
  {
    id: 'demo-market-b',
    name: 'Demo Market B',
    isSample: true,
    sampleLabel: 'Sample Store',
    area: 'Sample Area — South',
    summary:
      'Fictional sample store entry demonstrating multi-branch store discovery, search matching, and local area filtering.',
    address: null,
    addressPlaceholder: 'Verified street address — pending client input',
    openingHours: null,
    hoursPlaceholder: 'Verified opening hours — pending client input',
    facilities: null,
    facilitiesPlaceholder: 'In-store facilities — to be confirmed when verified',
    directionsUrl: null,
    directionsPlaceholder: 'Directions link — added once verified address is supplied',
    highlights: [
      'Demonstrates area filter and directory search',
      'Sample entry — fictional data for layout preview',
    ],
  },
] as const;

export const DIRECTORY_NOTICE = {
  title: 'Sample Store Directory Preview',
  body: 'Demo Market A and Demo Market B are fictional sample stores included to demonstrate directory search and area filtering. Verified store names, addresses, opening hours, facilities, and map links will replace these entries once provided by Ashritha Supermarket.',
} as const;
