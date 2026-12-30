/** What a later build may switch on. Today the app is local only. */
export const appConfig = {
  /** Base address of an optional server. null: everything comes from the app itself. */
  remote: null as { baseUrl: string } | null,
  /** Stays false until there is a consent screen and somewhere lawful to send events. */
  analyticsConsent: false,
};
