declare module "virtual:grok-install-page" {
  const installPageTemplate: string;
  export default installPageTemplate;
}

declare module "virtual:grok-og-identity" {
  export const grokOgIdentity: {
    site: {
      title?: string;
      description?: string;
      type?: string;
      card?: string;
      image?: string;
      banner?: string;
      color?: string;
    };
  };
}

declare module "#grok-pwa/install-page" {
  const installPageTemplate: string;
  export default installPageTemplate;
}

declare module "#grok-pwa/og-identity" {
  export const grokOgIdentity: {
    site: {
      title?: string;
      description?: string;
      type?: string;
      card?: string;
      image?: string;
      banner?: string;
      color?: string;
    };
  };
}
