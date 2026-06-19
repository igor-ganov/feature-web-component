export interface Message {
  readonly id: string;
  readonly title: string;
}

export const INBOX: readonly Message[] = [
  { id: '1', title: 'Welcome to the delegated subtree' },
  { id: '2', title: 'The URL changed without re-mounting Angular' },
  { id: '3', title: 'Navigation API intercepted this click' },
];

export const SENT: readonly Message[] = [
  { id: '101', title: 'Report: routing works in isolation' },
  { id: '102', title: 'Re: deep links survive a reload' },
];

export const findMessage = (id: string): Message | undefined =>
  [...INBOX, ...SENT].find((message) => message.id === id);
