import { StoreState } from './types';

// Hero Selectors
export const selectHeroIdentity = (s: StoreState) => ({
  name: s.firmDetails.name,
  dealsIn: s.firmDetails.deals_in,
  established: s.firmDetails.established,
  location: s.firmDetails.location,
  slug: s.firmDetails.slug,
  domesticPresence: s.firmDetails.domestic_presence,
  identityAnchored: s.firmDetails.identity_anchored,
  globalPresence: s.firmDetails.global_presence,
  isEditMode: s.isEditMode,
});

export const selectHeroBadges = (s: StoreState) => ({
  multiFirm: s.multiFirm,
  multiVerifications: s.multiVerifications,
  trustScore: s.firmDetails.trust_score,
  iecStatus: s.firmDetails.iec_status,
});

// Corporate Profile Selectors
export const selectMetricsLedger = (s: StoreState) => ({
  iecStatus: s.firmDetails.iec_status,
  shipments: s.firmDetails.shipments,
  yearsInTrade: s.firmDetails.years_in_trade,
  location: s.firmDetails.location,
  globalRank: s.firmDetails.global_rank,
  netWorth: s.firmDetails.net_worth,
  slug: s.firmDetails.slug,
  isEditMode: s.isEditMode,
});

export const selectStatusCardsData = (s: StoreState) => ({
  iecStatus: s.firmDetails.iec_status,
  identityAnchored: s.firmDetails.identity_anchored,
  moq: s.firmDetails.domestic_presence?.moq,
  documentsVerifiedCount: s.documents.filter(d => d.status === 'VERIFIED' || d.status === 'ACTIVE').length,
});

// Manufacturing Selectors
export const selectFactoryMetrics = (s: StoreState) => ({
  factoryArea: s.firmDetails.factory_area,
  skilledWorkers: s.firmDetails.skilled_workers,
  monthlyCapacity: s.firmDetails.monthly_capacity,
  qualityYield: s.firmDetails.quality_yield,
  machineUtilization: s.firmDetails.machine_utilization,
  isEditMode: s.isEditMode,
});

export const selectTrustBadgesData = (s: StoreState) => ({
  iecStatus: s.firmDetails.iec_status,
  identityAnchored: s.firmDetails.identity_anchored,
  multiVerifications: s.multiVerifications,
});

// Ticker Selectors
export const selectTickerData = (s: StoreState) => ({
  performanceMetrics: s.multiFirm?.metrics,
  trustScore: s.firmDetails.trust_score,
  shipments: s.firmDetails.shipments,
  globalRank: s.firmDetails.global_rank,
  globalPresenceCount: Object.keys(s.firmDetails.global_presence || {}).length,
  moq: s.firmDetails.domestic_presence?.moq,
});

