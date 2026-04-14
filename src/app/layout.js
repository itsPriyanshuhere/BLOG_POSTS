import React from 'react';
import { cookies } from 'next/headers'
import {
  Work_Sans,
  Spline_Sans_Mono,
} from 'next/font/google';
import clsx from 'clsx';


import { LIGHT_TOKENS, DARK_TOKENS, BLOG_TITLE } from '@/constants';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import './styles.css';
import MotionPreference from '@/components/MotionPreference';

const mainFont = Work_Sans({
  subsets: ['latin'],
  display: 'fallback',
  weight: 'variable',
  variable: '--font-family',
});
const monoFont = Spline_Sans_Mono({
  subsets: ['latin'],
  display: 'fallback',
  weight: 'variable',
  variable: '--font-family-mono',
});

export const metadata = {
  title: BLOG_TITLE,
  description: 'A wonderful blog about JavaScript',
}

async function RootLayout({ children }) {
  // TODO: Dynamic theme depending on user preference
  const cookieStore = await cookies();
  const userTheme = cookieStore.get('theme')?.value || 'light';
  const theme = userTheme === 'light' ? 'light' : 'dark';

  return (
    <MotionPreference>
      <html
        lang="en"
        className={clsx(mainFont.variable, monoFont.variable)}
        data-color-theme={theme}
        style={theme === 'light' ? LIGHT_TOKENS : DARK_TOKENS}
      >
        <body>
          <Header initalTheme={theme} />
          <main>{children}</main>
          <Footer />
        </body>
      </html>
    </MotionPreference>
  );
}

export default RootLayout;
