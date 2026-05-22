export interface TelegramWebApp {
  initData: string;
  initDataUnsafe: Record<string, unknown>;
  version: string;
  platform: string;
  colorScheme: 'light' | 'dark';
  isExpanded: boolean;
  viewportHeight: number;
  viewportStableHeight: number;
  ready(): void;
  expand(): void;
  close(): void;
}

export function getTelegramWebApp(): TelegramWebApp | null {
  if (typeof window === 'undefined') return null;
  return (window as unknown as { Telegram?: { WebApp: TelegramWebApp } }).Telegram?.WebApp ?? null;
}

export function getInitData(): string {
  const app = getTelegramWebApp();
  if (!app) throw new Error('Telegram WebApp not available');
  return app.initData;
}

export function isTelegramEnvironment(): boolean {
  return getTelegramWebApp() !== null;
}