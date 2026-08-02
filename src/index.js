// Provider
export { PitVoxPartnerProvider, usePitVox } from './provider.jsx'

// Hooks — Leaderboards
export {
  useLeaderboardIndex,
  useTrackLeaderboard,
  useDriverLaps,
  useUserLookup,
  useCarMetadata,
  useCarLeaderboard,
  useRecentLaps,
} from './hooks/useLeaderboards.js'

// Hooks — Competitions
export {
  useCompetitions,
  useCompetitionConfig,
  useCompetitionStandings,
  useCompetitionRound,
  useCompetitionAllRounds,
  useCompetitionEntryList,
  useCompetitionRoundLaps,
  useCompetitionRoundPositions,
  useCompetitionLeaderboard,
  useCompetitionRoundLeaderboard,
} from './hooks/useCompetitions.js'

// Hooks — Registration
export {
  useRegistrationStatus,
  useRegister,
  useWithdraw,
  useRegistrationMode,
  useRegistrationUrl,
} from './hooks/useRegistration.js'

// Hooks — Promotions
export {
  usePromotions,
  usePromotionConfig,
  usePromotionEntryList,
  usePromotionEntryStatus,
  useEnterPromotion,
  useWithdrawPromotionEntry,
  usePromotionMode,
  usePromotionUrl,
  getPromotionStatus,
  PROMOTION_STATUS_LABELS,
} from './hooks/usePromotions.js'

// Components — Promotions
export { PromotionExplorer } from './components/promotions/PromotionExplorer.jsx'
export { PromotionCards, PromotionCard } from './components/promotions/PromotionCards.jsx'
export { PromotionDetail } from './components/promotions/PromotionDetail.jsx'
export { EnterButton } from './components/promotions/EnterButton.jsx'
export {
  PromotionStatusBadge,
  PromotionTypeBadge,
  promotionWindowSummary,
  formatPromotionDate,
} from './components/promotions/shared.jsx'

// Components — Leaderboards
export { TracksTable } from './components/leaderboards/TracksTable.jsx'
export { CarsTable } from './components/leaderboards/CarsTable.jsx'
export { DriversTable } from './components/leaderboards/DriversTable.jsx'
export { LapHistoryTable } from './components/leaderboards/LapHistoryTable.jsx'
export { RankingsTable } from './components/leaderboards/RankingsTable.jsx'

// Components — Competitions
export { CompetitionCards, CompetitionCard } from './components/competitions/CompetitionCards.jsx'
export { StandingsTable } from './components/competitions/StandingsTable.jsx'
export { RoundResults, RoundSessionResults } from './components/competitions/RoundResults.jsx'
export { RacePositionsChart } from './components/competitions/RacePositionsChart.jsx'
export { EntryList } from './components/competitions/EntryList.jsx'
export { RegisterButton } from './components/competitions/RegisterButton.jsx'
export { RegistrationPanel } from './components/competitions/RegistrationPanel.jsx'
export { CompetitionResultsTabs } from './components/competitions/CompetitionResultsTabs.jsx'
export { WeatherIcon } from './components/competitions/WeatherIcon.jsx'
export { CompletedBadge } from './components/competitions/CompletedBadge.jsx'

// Hooks — Dashboard
export { useDriverStats } from './hooks/useDriverStats.js'
export { useDriverCombos } from './hooks/useDriverCombos.js'
export { useDriverRating, useDriverRatings, useDriverRatingsByGame } from './hooks/useDriverRating.js'
export { useUpcomingEvents } from './hooks/useUpcomingEvents.js'

// Hooks — Notifications
export {
  useNotifications,
  useUnreadCount,
  useMarkNotificationRead,
  useMarkAllNotificationsRead,
  useNotificationsEnabled,
} from './hooks/useNotifications.js'

// Components — Dashboard (composite)
export { DriverDashboard } from './components/dashboard/DriverDashboard.jsx'

// Components — Dashboard (individual layers)
export { DriverProfile } from './components/dashboard/DriverProfile.jsx'
export { StatsCards } from './components/dashboard/StatsCards.jsx'
export { RecentCombosCard } from './components/dashboard/RecentCombosCard.jsx'
export { RecordsTable } from './components/dashboard/RecordsTable.jsx'
export { UpcomingEvents } from './components/dashboard/UpcomingEvents.jsx'
export { NotificationsCard } from './components/dashboard/NotificationsCard.jsx'

// Shared — UI primitives
export { ScrollableTabBar } from './components/ScrollableTabBar.jsx'

// Shared — Competition utilities (for composing competition pages)
export {
  TypeBadge,
  InfoPill,
  PODIUM_MEDALS,
  formatSessionLabel,
  CompLoadingState,
  CompEmptyState,
  DEFAULT_COMPLETION_GRACE_DAYS,
  isRoundClosed,
  isCompetitionComplete,
  getCompletionDate,
  getCompetitionStatus,
  filterCompetitionsByStatus,
  getCompetitionPodium,
} from './components/competitions/shared.jsx'

// CDN utilities
export { fetchCdnJson, buildLeaderboardPath, buildLapsPath, buildDriverIndexPath, buildRecentLapsPath } from './lib/cdn.js'

// Utilities
export {
  formatLapTime,
  formatSectorTime,
  formatCarName,
  formatTrackName,
  formatDate,
  formatRelativeTime,
  formatDelta,
  formatTyreCompound,
  formatFuel,
  formatNotificationMessage,
} from './utils/format.js'
