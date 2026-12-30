import Link from 'next/link';
import { dictionaries } from '@/lib/i18n';
import { getPreferences } from '@/lib/preferences';

export default async function NotFound() {
  const t = dictionaries[(await getPreferences()).locale];
  return (
    <p>
      {t.notFound} <Link href="/">{t.back}</Link>
    </p>
  );
}
