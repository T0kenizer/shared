import { type ListSort, SortOrder } from '@/types';
import { GameListSortField, GameSessionStatus } from '@/types/games.types';

export const JOIN_CODE_LENGTH = 6;
export const JOIN_CODE_REGEX = new RegExp(`^\\d{${JOIN_CODE_LENGTH}}$`);

export const MIN_SEATS = 2;
export const MAX_SEATS = 32;

export const PLAYER_TOKEN_HEADER = 'X-Player-Token';

export const TERMINAL_GAME_STATUSES = [
  GameSessionStatus.Finished,
  GameSessionStatus.Abandoned,
] as const;

export const ACTIVE_GAME_STATUSES = [
  GameSessionStatus.Lobby,
  GameSessionStatus.Running,
] as const;

export const LIST_GAMES_DEFAULT_LIMIT = 20;
export const LIST_GAMES_MAX_LIMIT = 100;
export const LIST_GAMES_PLAYERS_PREVIEW = 4;
export const LIST_GAMES_SORT_FIELDS = [
  GameListSortField.Name,
  GameListSortField.Status,
  GameListSortField.CreatedAt,
  GameListSortField.LastActivityAt,
  GameListSortField.ClosedAt,
] as const;

export const LIST_GAMES_DEFAULT_SORT: ListSort<GameListSortField> = {
  sort: GameListSortField.LastActivityAt,
  order: SortOrder.Desc,
};
