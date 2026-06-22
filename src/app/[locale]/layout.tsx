import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { setRequestLocale, getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import StoreProvider from '@/store/StoreProvider';
import { ThemeProvider } from '@/components/theme-provider/ThemeProvider';
import Header from '@/components/header/Header';
import Footer from '@/components/footer/Footer';
import styles from './layout.module.scss';
import '../globals.scss';

export const metadata: Metadata = {
  title: 'PokeApp',
  description: 'Search and explore Pokemon from the PokeAPI',
  icons: { icon: '/favicon.svg' },
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

type Props = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body>
        <NextIntlClientProvider messages={messages}>
          <StoreProvider>
            <ThemeProvider>
              <div className={styles.app}>
                <Header />
                <main className={styles.content}>{children}</main>
                <Footer />
              </div>
            </ThemeProvider>
          </StoreProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
