export * from '@/types/account-confirmations.types';
export * from '@/types/account-deletions.types';
export * from '@/types/files.types';
export * from '@/types/games.types';
export * from '@/types/offers.types';
export * from '@/types/password-resets.types';
export * from '@/types/plans.types';
export * from '@/types/sessions.types';
export * from '@/types/subscriptions.types';
export * from '@/types/users.types';

export enum SortOrder {
  Asc = 'asc',
  Desc = 'desc',
}

export interface ListSort<S extends string = string> {
  sort: S;
  order: SortOrder;
}
