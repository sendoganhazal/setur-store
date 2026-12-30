import { cookies } from 'next/headers';
import { toLocale } from '@/lib/i18n';

export async function getPreferences() {
  const store = await cookies();
  const theme = store.get('theme')?.value === 'dark' ? ('dark' as const) : ('light' as const);
  return { locale: toLocale(store.get('locale')?.value), theme };
}
