import { liveQuery } from 'dexie';

export function useLiveQuery<T>(
  querier: () => T | Promise<T>,
): { readonly value: T | undefined } {
  let value = $state<T | undefined>(undefined);

  $effect(() => {
    const observable = liveQuery(querier);
    const subscription = observable.subscribe({
      next: (result: T) => {
        value = result;
      },
      error: (err: unknown) => {
        console.error('liveQuery error:', err);
      },
    });

    return () => subscription.unsubscribe();
  });

  return {
    get value() {
      return value;
    },
  };
}
