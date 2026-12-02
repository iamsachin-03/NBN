export type StaticPageSection = {
  heading: string;
  paragraphs: string[];
};

export type StaticPageContent = {
  title: string;
  subtitle?: string;
  lastUpdated: string;
  sections: StaticPageSection[];
};

export type ContactPageContent = StaticPageContent & {
  emailLabel: string;
  email: string;
  reportLabel: string;
  advertiseLabel: string;
  officeLabel: string;
  officeAddress: string;
  responseTime: string;
};

export type WorkflowStep = {
  title: string;
  description: string;
};

export type TrustTierExplain = {
  tierKey: string;
  label: string;
  description: string;
};

export type HowWeVerifyPageContent = StaticPageContent & {
  hindi?: string;
  workflowTitle: string;
  workflowSteps: WorkflowStep[];
  trustTitle: string;
  trustTiers: TrustTierExplain[];
  badgesTitle: string;
  badgeNotes: string[];
  correctionsTitle: string;
  correctionsParagraphs: string[];
  sourcesLink: string;
  contactCta: string;
  reportCta: string;
};

export type SourcesPageContent = {
  title: string;
  subtitle: string;
  hindi: string;
  intro: string;
  lastUpdated: string;
  statsActive: string;
  statsMonitored: string;
  statsPublished: string;
  verifyLink: string;
  newsGroupTitle: string;
  historyGroupTitle: string;
  empty: string;
  footerNote: string;
};

export type PageContentTree = {
  footer: {
    aboutUs: string;
    privacy: string;
    terms: string;
    contact: string;
    sources: string;
    howWeVerify: string;
  };
  about: StaticPageContent;
  contact: ContactPageContent;
  terms: StaticPageContent;
  privacy: StaticPageContent;
  howWeVerify: HowWeVerifyPageContent;
  sourcesPage: SourcesPageContent;
};
