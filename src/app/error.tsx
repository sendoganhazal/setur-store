'use client';

import { Button } from '@/components/atoms/Button';
import { usePreferences } from '@/contexts/PreferencesContext';

// API hata verirse kullanıcıya boş ekran yerine tekrar deneme imkânı sunuyorum.
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  const { t } = usePreferences();
  return (
    <div role="alert">
      <p>{t.error}</p>
      <Button type="button" onClick={reset}>
        {t.retry}
      </Button>
    </div>
  );
}
