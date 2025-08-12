import messages from '../../messages/vi.d.json';

declare module 'next-intl' {
  interface AppConfig {
    Messages: typeof messages;
  }
}
