'use server';

import { getLocale } from 'next-intl/server';
import { redirect } from '@/i18n/navigation';

export async function searchAction(formData: FormData) {
  const query = String(formData.get('q') ?? '').trim();
  const locale = await getLocale();

  redirect({
    href: query ? { pathname: '/', query: { q: query } } : { pathname: '/' },
    locale,
  });
}
