export interface Item {
  readonly id: string;
  readonly title: string;
}

export const ITEMS: readonly Item[] = [
  { id: '1', title: 'The URL changed without re-mounting Angular' },
  { id: '2', title: 'Navigation API intercepted this click' },
  { id: '3', title: 'Deep links survive a reload' },
];

export const findItem = (id: string): Item | undefined => ITEMS.find((item) => item.id === id);
